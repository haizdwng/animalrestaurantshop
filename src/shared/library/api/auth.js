import { ApiError, call, clearToken, getSessionGeneration, setToken } from '@/shared/library/api/client';
import { pickUser } from '@/shared/library/api/normalize';

export async function getMe(options = {}) {
  const response = await call('GET', '/user', undefined, options);
  const user = pickUser(response);
  if (!user?.id) throw new ApiError('Không lấy được thông tin tài khoản');
  return { ...response, user };
};

export async function withUser(response, options = {}) {
  const session = getSessionGeneration();
  try {
    const { user } = await getMe(options);
    return { ...response, user };
  } catch (error) {
    if (session !== getSessionGeneration() || error.code === 'STALE_SESSION' || error.code === 'UNAUTHORIZED') throw error;
    const { user: partial, ...result } = response;
    // Retain only the authoritative fields returned by the operation when refresh fails.
    return { ...result, ...(partial ? { user: partial } : {}), refreshFailed: true };
  };
};

export async function login(username, password) {
  const response = await call('POST', '/login', { username, password }, { auth: false });
  if (!response.token) throw new ApiError('Máy chủ không trả về token đăng nhập');
  setToken(response.token);
  const session = getSessionGeneration();
  try {
    const { user } = await getMe({ coin: true });
    return { ...response, user };
  } catch (error) {
    if (getSessionGeneration() === session) clearToken();
    throw error;
  };
};

export const signupOtp = (data) => call('POST', '/signup/otp', data, { auth: false });
export const signup = (data) => call('POST', '/signup', data, { auth: false });
export const passwordOtp = (data) => call('POST', '/password/otp', data, { auth: false });
export const resetPassword = (data) => call('POST', '/password', data, { auth: false });
export const logout = () => clearToken();
