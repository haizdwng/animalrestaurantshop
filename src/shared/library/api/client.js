import { API_BASE_URL, REQUEST_TIMEOUT } from '@/shared/configuration/environment';

const TOKEN_KEY = 'token';
const UNAUTHORIZED = 'UNAUTHORIZED';
const listeners = new Set();
const controllers = new Set();
let activeRequests = 0;
let activeCoinRequests = 0;
let requestQueue = Promise.resolve();
let onUnauthorized = () => { };
let generation = 0;

export class ApiError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = 'ApiError';
    this.code = details.code;
    this.status = details.status;
    this.field = details.field;
    this.retryAt = details.retryAt;
    this.details = details;
  }
};

export const getToken = () => localStorage.getItem(TOKEN_KEY) || '';
export const hasToken = () => Boolean(getToken());
export const getSessionGeneration = () => generation;

export function invalidateSession() {
  generation += 1;
  for (const controller of controllers) controller.abort();
};

export function setToken(token) {
  if (typeof token !== 'string' || !token) throw new ApiError('Token không hợp lệ');
  localStorage.setItem(TOKEN_KEY, token);
  invalidateSession();
};

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  invalidateSession();
};

export function subscribeToRequests(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getPendingRequestCount = () => activeRequests;
export const getPendingCoinRequestCount = () => activeCoinRequests;
export const setUnauthorizedHandler = (handler) => { onUnauthorized = handler; };

function notify() {
  for (const listener of listeners) listener();
};

function trackRequest(coin) {
  activeRequests += 1;
  if (coin) activeCoinRequests += 1;
  notify();

  return () => {
    activeRequests -= 1;
    if (coin) activeCoinRequests -= 1;
    notify();
  };
};

function enqueueRequest(task, { track, coin }) {
  const finish = track ? trackRequest(coin) : () => { };
  const operation = requestQueue.then(task);
  requestQueue = operation.catch(() => { });
  return operation.finally(finish);
};

function sessionMatches(snapshot) {
  return snapshot.generation === generation && snapshot.token === getToken();
};

function assertSession(snapshot) {
  if (!sessionMatches(snapshot)) throw new ApiError('Phiên làm việc đã thay đổi', { code: 'STALE_SESSION' });
};

function makeApiError(payload, status, snapshot) {
  const data = payload && typeof payload === 'object' ? payload : {};
  const unauthorized = status === 401 || data.code === UNAUTHORIZED;
  const code = unauthorized ? UNAUTHORIZED : data.code || 'API_ERROR';
  const error = new ApiError(typeof data.message === 'string' ? data.message : `Yêu cầu thất bại (${status})`, {
    ...data,
    code,
    status
  });

  if (snapshot.auth && unauthorized) {
    assertSession(snapshot);
    clearToken();
    onUnauthorized(error);
  };

  return error;
};

async function readJson(response, snapshot) {
  if (response.status === 204) return { success: true };

  let data;
  try {
    data = await response.json();
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw makeApiError({ code: 'INVALID_RESPONSE', message: 'Máy chủ phản hồi không hợp lệ' }, response.status, snapshot);
  };

  assertSession(snapshot);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw makeApiError({ code: 'INVALID_RESPONSE', message: 'Máy chủ phản hồi không hợp lệ' }, response.status, snapshot);
  };
  if (!response.ok || data.success !== true) throw makeApiError(data, response.status, snapshot);
  return data;
};

async function readStream(response, snapshot, onProgress) {
  if (!response.ok) return readJson(response, snapshot);
  if (!response.body) throw new ApiError('Máy chủ không hỗ trợ truyền dữ liệu streaming', { code: 'INVALID_RESPONSE' });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let result = null;
  let completed = false;

  const processLine = (line) => {
    if (!line.trim()) return;
    assertSession(snapshot);
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      throw new ApiError('Máy chủ trả về dữ liệu streaming không hợp lệ', { code: 'INVALID_RESPONSE' });
    };
    if (!event || typeof event !== 'object' || Array.isArray(event)) {
      throw new ApiError('Dữ liệu streaming không hợp lệ', { code: 'INVALID_RESPONSE' });
    };
    if (event.type === 'error') throw makeApiError(event, response.status, snapshot);
    if (result) throw new ApiError('Máy chủ trả thêm dữ liệu sau kết quả cuối', { code: 'INVALID_RESPONSE' });
    if (event.type === 'progress') onProgress?.(event.progress, event.message, event);
    else if (event.type === 'success') result = { ...event, success: true };
    else throw new ApiError('Sự kiện streaming không hợp lệ', { code: 'INVALID_RESPONSE' });
  };

  try {
    while (true) {
      const { done, value } = await reader.read();
      assertSession(snapshot);
      buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) processLine(line);
      if (buffer.length > 1024 * 1024) throw new ApiError('Dữ liệu streaming vượt giới hạn', { code: 'INVALID_RESPONSE' });
      if (done) break;
    };
    if (buffer.trim()) processLine(buffer);
    if (!result) throw new ApiError('Máy chủ kết thúc xử lý mà không trả kết quả', { code: 'INVALID_RESPONSE' });
    completed = true;
    return result;
  } finally {
    if (!completed) reader.cancel().catch(() => { });
    reader.releaseLock();
  };
};

async function executeRequest(method, path, body, parser, options = {}) {
  const { auth = true, track = true, coin = false, contentEncoding, timeout = REQUEST_TIMEOUT, signal } = options;
  const snapshot = { auth, token: getToken(), generation };
  const isForm = body instanceof FormData;
  const isBinary = body instanceof Uint8Array;
  const payload = body === undefined || isForm || isBinary ? body : JSON.stringify(body);

  return enqueueRequest(async () => {
    assertSession(snapshot);
    if (signal?.aborted) throw new ApiError('Đã hủy yêu cầu', { code: 'ABORTED' });
    if (auth && !snapshot.token) throw new ApiError('Bạn chưa đăng nhập', { code: UNAUTHORIZED });

    const controller = new AbortController();
    controllers.add(controller);
    const abort = () => controller.abort();
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) abort();
    const timer = setTimeout(abort, timeout);

    try {
      const response = await fetch(API_BASE_URL + path, {
        method,
        cache: 'no-store',
        headers: {
          ...(!isForm && body !== undefined && { 'Content-Type': 'application/json' }),
          ...(contentEncoding && { 'Content-Encoding': contentEncoding }),
          ...(auth && snapshot.token && { token: snapshot.token })
        },
        body: payload,
        signal: controller.signal
      });
      assertSession(snapshot);
      const result = await parser(response, snapshot);
      assertSession(snapshot);
      return result;
    } catch (error) {
      if (error instanceof ApiError && error.code === UNAUTHORIZED) throw error;
      assertSession(snapshot);
      if (signal?.aborted) throw new ApiError('Đã hủy yêu cầu', { code: 'ABORTED' });
      if (error instanceof ApiError) throw error;
      if (controller.signal.aborted || error?.name === 'AbortError' || error?.name === 'TimeoutError') {
        throw new ApiError('Máy chủ phản hồi quá lâu — hãy kiểm tra kết quả trước khi thử lại', { code: 'TIMEOUT' });
      };
      throw new ApiError('Không kết nối được máy chủ — hãy kiểm tra kết nối mạng', { code: 'NETWORK' });
    } finally {
      clearTimeout(timer);
      controllers.delete(controller);
      signal?.removeEventListener('abort', abort);
    };
  }, { track, coin });
};

export function call(method, path, body, options = {}) {
  return executeRequest(method, path, body, readJson, options);
};

export function callStream(method, path, body, onProgress, options = {}) {
  return executeRequest(method, path, body, (response, snapshot) => readStream(response, snapshot, onProgress), options);
};

export const enc = encodeURIComponent;
