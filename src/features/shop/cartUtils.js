export const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const own = (v, k) => Object.hasOwn(v, k);
const integer = (v) => Number.isSafeInteger(v);
const nonnegative = (v) => integer(v) && v >= 0;
const positive = (v) => integer(v) && v > 0;
const fail = (message) => {
  throw new Error(message);
};

const VALID_ACTION_MODES = new Set(['fixed', 'target', 'increment']);

export function operationFor(action) {
  const mode = action?.mode;
  if (!object(action) || typeof action.type !== 'string' || !action.type.trim()
    || !VALID_ACTION_MODES.has(mode) || !object(action.params)) fail('Action hoặc mode không hợp lệ');

  if (action.type === 'building' && (!own(action.params, 'value')
    || !nonnegative(action.params.value)
    || typeof action.params.key !== 'string'
    || !action.params.key.trim())) fail('Định danh action không hợp lệ');

  if (own(action.params, 'value') && action.params.value === undefined) fail('Giá trị action không hợp lệ');

  return own(action.params, 'value') ? 'fixed' : mode;
};

function bundleMode(actions) {
  if (!Array.isArray(actions) || !actions.length || actions.length > 5000) fail('Vật phẩm phải có mảng actions hợp lệ');
  const modes = new Set(actions.map(operationFor).filter(mode => mode !== 'fixed'));
  if (modes.size > 1) fail('Các action thay đổi số lượng phải cùng mode');

  return modes.values().next().value ?? 'fixed';
};

export const purchasedQuantity = (rules, amount) => rules?.mode === 'target' ? amount - rules.current : amount;

export function subtotalFor(info, amount) {
  const { rules, price } = info;
  if (!rules || !validAmount(amount, rules) || !nonnegative(price)) return null;

  // A fixed action or a null catalog step is charged once per order line.
  if (rules.fixed || rules.priceStep === null) return price;
  if (!positive(rules.priceStep)) return null;

  const quantity = purchasedQuantity(rules, amount);
  if (!positive(quantity)) return null;

  // Integer arithmetic keeps the amount of coins exact, even at large values.
  const step = BigInt(rules.priceStep);
  const value = BigInt(quantity);
  const unitPrice = BigInt(price);
  let subtotal;

  if (rules.mode === 'target') {
    const count = (value + step - 1n) / step;
    subtotal = unitPrice * count;
  } else {
    const numerator = unitPrice * value;
    if (numerator % step !== 0n) return null;
    subtotal = numerator / step;
  };

  return subtotal <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(subtotal) : null;
};

export function priceUnitLabel(rules, unit) {
  if (!rules) return '';
  if (rules.fixed || rules.priceStep === null) return 'lần mua';
  if (!positive(rules.priceStep)) return '';

  const name = unit || 'đơn vị';
  if (rules.priceStep === 1) return name;

  return `${rules.priceStep.toLocaleString('vi-VN')} ${name}`;
};

export function minimumSubtotal(node, accountLimit = 100, now = Date.now()) {
  if (!node || hasOptions(node)) return null;
  const info = inspectPath([node], accountLimit, now);
  return info.error ? null : subtotalFor(info, info.rules.min);
};

export const canonical = (v) => Array.isArray(v)
  ? v.map(canonical)
  : object(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, canonical(v[k])])) : v;

export const signature = (v) => JSON.stringify(canonical(v));
export const nodeType = (v) => {
  if (v?.type === 'select') return ['single', 'multiple'].includes(v.mode) ? v.mode : null;
  if ((v?.type === 'default' || v?.type == null) && v?.mode == null && !v?.options?.length) return 'default';

  return null;
};
export const nodeOptions = (v) => Array.isArray(v?.options) ? v.options : [];
export const hasOptions = (v) => nodeOptions(v).length > 0;
export const hasValidPrice = (v) => nonnegative(v?.price);

export const ownedValue = (v) => typeof v === 'boolean'
  ? v
  : typeof v === 'number' && Number.isFinite(v) ? v > 0 : typeof v === 'string' ? !!v.trim() : null;

export const ownedLabel = (v) => typeof v?.owned === 'boolean'
  ? v.owned ? 'Đã sở hữu' : 'Chưa sở hữu'
  : typeof v?.owned === 'number' && Number.isFinite(v.owned)
    ? `Đang có: ${v.owned.toLocaleString('vi-VN')}`
    : typeof v?.owned === 'string' && v.owned.trim() ? `Đang sở hữu: ${v.owned}` : '';

function normalizeNode(source, depth = 0) {
  if (!object(source) || typeof source.key !== 'string' || !source.key.trim() || depth > 62) fail('Cấu hình vật phẩm không hợp lệ');
  if (own(source, 'action')) fail('Schema chỉ hỗ trợ actions');
  if (source.options != null && !Array.isArray(source.options)) fail('Options phải là mảng');
  const kind = nodeType(source);
  if (!kind || (depth === 0 && source.type == null)) fail('Type hoặc mode lựa chọn không hợp lệ');
  if (kind === 'default') {
    if (source.options?.length) fail('Vật phẩm trực tiếp không được chứa options');
    bundleMode(source.actions);
  } else if (!source.options?.length || source.actions != null) {
    fail('Nhóm lựa chọn phải có options và không có actions trực tiếp');
  };
  const node = { ...source, options: (source.options ?? []).map(v => normalizeNode(v, depth + 1)) };
  const unique = new Map();

  for (const child of node.options) {
    if (unique.has(child.key) && signature(unique.get(child.key)) !== signature(child)) fail('Option trùng mã khác cấu hình');
    unique.set(child.key, child);
  };
  node.options = [...unique.values()];

  return node;
};

export function normalizeCatalog(raw) {
  if (!Array.isArray(raw)) fail('Dữ liệu cửa hàng không hợp lệ');
  const tabs = [];
  const categories = new Set();

  for (const category of raw) {
    if (!object(category) || typeof category.key !== 'string' || !category.key.trim()
      || !Array.isArray(category.items)
      || categories.has(category.key)) fail('Danh mục cửa hàng không hợp lệ');
    categories.add(category.key);
    const unique = new Map();

    for (const source of category.items) {
      const node = normalizeNode(source);
      if (unique.has(node.key) && signature(unique.get(node.key)) !== signature(node)) fail('Vật phẩm trùng mã khác cấu hình');
      unique.set(node.key, node);
    };
    tabs.push({
      id: category.key,
      name: category.name ?? category.key,
      icon: category.icon,
      products: [...unique.values()]
    });
  };

  return tabs;
};

const errorForNode = (node, now, leaf = false) => {
  if (node.available === false || (leaf && node.available !== true)) return 'Vật phẩm chưa thể mua';
  if (node.available != null && typeof node.available !== 'boolean') return 'Trạng thái mua không hợp lệ';
  if (node.conditions != null
    && (!Array.isArray(node.conditions) || node.conditions.some(c => c?.met !== true))) return 'Chưa đủ điều kiện mua';
  if (node.startTime != null && (!nonnegative(node.startTime) || now < node.startTime)) return 'Chưa đến thời gian mở bán';
  if (node.endTime != null && (!nonnegative(node.endTime) || now >= node.endTime)) return 'Đã hết thời gian bán';
  if (node.startTime != null && node.endTime != null && node.startTime >= node.endTime) return 'Thời gian mở bán không hợp lệ';

  return '';
};

export function effectiveDisplay(path) {
  const result = {};

  for (const node of path) for (const field of ['image', 'description', 'unit', 'price']) if (node[field] != null) result[field] = node[field];

  return { ...path.at(-1), ...result };
};

const gcd = (a, b) => b === 0n ? a : gcd(b, a % b);

function egcd(a, b) {
  if (b === 0n) return [1n, 0n];
  const [x, y] = egcd(b, a % b);

  return [y, x - (a / b) * y];
}

const mod = (a, m) => ((a % m) + m) % m;

function intersect(a, m, b, n) {
  const g = gcd(m, n), delta = b - a;
  if (delta % g !== 0n) return null;
  const [inverse] = egcd(m / g, n / g);
  const period = m / g * n;

  return [mod(a + m * mod(delta / g * inverse, n / g), period), period];
};

export function quantityRules(path, fallbackMax = 100) {
  const leaf = path.at(-1);
  if (!leaf) fail('Không có vật phẩm');

  for (const n of path) {
    for (const f of ['min', 'step']) if (n[f] != null && !positive(n[f])) fail(`${f} không hợp lệ`);

    for (const f of ['max', 'limit']) if (n[f] != null && !nonnegative(n[f])) fail(`${f} không hợp lệ`);
  };
  const mode = bundleMode(leaf.actions);
  const fixed = mode === 'fixed';
  const priceStep = leaf.step ?? null;
  if (fixed) {
    const allowed = path.every(node => node.max !== 0 && node.limit !== 0);
    return {
      min: 1,
      max: allowed ? 1 : 0,
      step: 1,
      priceStep,
      quantity: false,
      fixed: true,
      mode,
      current: 0
    };
  };
  const current = mode === 'target' ? leaf.owned : 0;
  if (!nonnegative(current) || (mode === 'target' && current === Number.MAX_SAFE_INTEGER)) fail('Giá trị hiện tại không hợp lệ');
  const declaredMin = Math.max(1, ...path.map(n => n.min ?? 1));
  const minFloor = Math.max(declaredMin, mode === 'target' ? current + 1 : 1);
  const explicitMax = Math.min(...path.map(n => n.max ?? Infinity));
  const cap = Math.min(...path.map(n => n.limit ?? Infinity));
  const quantity = !fixed;
  if (!positive(fallbackMax)) fail('Giới hạn tài khoản không hợp lệ');
  const addCap = (value) => Math.min(Number.MAX_SAFE_INTEGER, current + value);
  const upper = Math.min(
    quantity ? (Number.isFinite(explicitMax) ? explicitMax : addCap(fallbackMax)) : 1,
    explicitMax,
    addCap(cap)
  );
  let residue = 0n, period = 1n;

  for (const n of path) if (n.step != null) {
    const grid = intersect(residue, period, BigInt(n.min ?? declaredMin), BigInt(n.step));
    if (!grid) return {
      min: minFloor,
      max: 0,
      step: 1,
      priceStep,
      quantity,
      fixed,
      mode,
      current
    };
    [residue, period] = grid;
  };
  if (!nonnegative(upper) || upper < minFloor) return {
    min: minFloor,
    max: 0,
    step: 1,
    priceStep,
    quantity,
    fixed,
    mode,
    current
  };
  const first = BigInt(minFloor) + mod(residue - BigInt(minFloor), period);
  if (first > BigInt(upper)) return {
    min: minFloor,
    max: 0,
    step: 1,
    priceStep,
    quantity,
    fixed,
    mode,
    current
  };
  const last = first + (BigInt(upper) - first) / period * period;

  return {
    min: Number(first),
    max: Number(last),
    step: period > BigInt(Number.MAX_SAFE_INTEGER) ? 1 : Number(period),
    priceStep,
    quantity,
    fixed,
    mode,
    current
  };
};

export const validAmount = (amount, r) => positive(amount) && amount >= r.min && amount <= r.max && (amount - r.min) % r.step === 0;

export function clampCartQuantity(value, max, min = 1, step = 1) {
  if (max < min) return min;
  const n = Number(value);

  return min + Math.floor((Math.min(max, Math.max(min, Number.isFinite(n) ? n : min)) - min) / step) * step;
};

function pathsFor(node, prefix = []) {
  const path = [...prefix, node];
  if (nodeType(node) === 'default' && !hasOptions(node)) return [path];
  if (!['single', 'multiple'].includes(nodeType(node)) || !hasOptions(node)) return [];

  return nodeOptions(node).flatMap(child => pathsFor(child, path));
};

export const leafPaths = (node) => node ? pathsFor(node) : [];
export const pathKeys = (path) => path.map(n => n.key);

export function inspectPath(path, accountLimit = 100, now = Date.now()) {
  try {
    if (!path.length) fail('Chưa chọn vật phẩm');

    for (let i = 0; i < path.length; i++) {
      const message = errorForNode(path[i], now, i === path.length - 1);
      if (message) fail(message);
    };
    const rules = quantityRules(path, accountLimit);
    if (rules.max < rules.min) fail('Không còn số lượng hợp lệ');
    const display = effectiveDisplay(path);
    if (!hasValidPrice(display)) fail('Giá vật phẩm không hợp lệ');

    const info = {
      rules,
      display,
      price: display.price,
      actions: path.at(-1).actions
    };
    if (subtotalFor(info, rules.min) === null) fail('Thành tiền không hợp lệ');

    return info;
  } catch (error) {
    return { error: error.message };
  }
};

export const isAvailable = (node, accountLimit = 100, now = Date.now()) => leafPaths(node).some(p => !inspectPath(p, accountLimit, now).error);

const displayStatus = (kind, label, message = label) => ({ kind, label, message });

const explicitlyOwned = (node) => node?.owned === true
  || (typeof node?.owned === 'string' && node.owned.trim().length > 0);

const ownedStatus = () => displayStatus('owned', 'Đã sở hữu', 'Đã sở hữu vật phẩm này, hiện không thể mua thêm.');

export function purchaseConditions(path) {
  const unique = new Map();
  for (const node of path) for (const condition of Array.isArray(node?.conditions) ? node.conditions : []) {
    const met = condition?.met === true;
    const name = typeof condition?.name === 'string' ? condition.name.trim() : '';
    if (!name && met) continue;
    const label = name || 'Máy chủ chưa cung cấp tên điều kiện';
    const previous = unique.get(label);
    unique.set(label, { name: label, met: met && (previous?.met ?? true) });
  };
  return [...unique.values()];
};

export function pathPurchaseStatus(path, accountLimit = 100, now = Date.now(), result = inspectPath(path, accountLimit, now)) {
  if (!result.error) return displayStatus('available', 'Có thể mua');
  if (!path.length) return displayStatus('invalid', 'Chưa chọn vật phẩm', result.error);

  const leaf = path.at(-1);

  if (leaf.available === false && explicitlyOwned(leaf)) return ownedStatus();

  const ownedParent = path.slice(0, -1).find(node => node.available === false && explicitlyOwned(node));
  if (ownedParent) {
    return displayStatus('owned', 'Nhóm đã sở hữu', `Đã sở hữu ${ownedParent.name || ownedParent.key}, hiện không thể mua thêm lựa chọn trong nhóm.`);
  };

  for (const node of path) {
    if (nonnegative(node.startTime) && now < node.startTime) {
      return displayStatus('upcoming', 'Chưa mở bán', 'Chưa đến thời gian mở bán.');
    };
    if (nonnegative(node.endTime) && now >= node.endTime) {
      return displayStatus('ended', 'Hết thời gian bán', 'Đã hết thời gian bán.');
    };
  };

  if (path.some(node => Array.isArray(node.conditions) && node.conditions.some(condition => condition?.met === false))) {
    return displayStatus('conditions', 'Chưa đủ điều kiện', purchaseConditions(path).filter(c => !c.met).map(c => c.name).join(' · '));
  };

  if (path.some(node => node.max === 0 || node.limit === 0)) {
    return displayStatus('limit', 'Đã đạt giới hạn', 'Không còn số lượng được phép mua.');
  };

  try {
    const mode = bundleMode(leaf.actions);
    const ceiling = Math.min(...path.map(node => node.max ?? Infinity));
    if (mode === 'target' && nonnegative(leaf.owned) && nonnegative(ceiling) && leaf.owned >= ceiling) {
      return displayStatus('limit', 'Đã đạt mức tối đa', 'Giá trị hiện tại đã đạt mức tối đa.');
    };

    const rules = quantityRules(path, accountLimit);
    if (rules.max < rules.min) {
      return displayStatus('limit', 'Không còn số lượng hợp lệ', 'Không có số lượng đáp ứng min, step, max và limit.');
    };
  } catch {};

  if (path.some(node => node.available === false) || leaf.available !== true) {
    return displayStatus('locked', 'Chưa thể mua', 'Vật phẩm hiện chưa được phép mua.');
  };

  return displayStatus('invalid', 'Chưa thể mua', result.error);
};

export function nodePurchaseStatus(node, accountLimit = 100, now = Date.now(), ancestors = []) {
  const paths = leafPaths(node).map(path => [...ancestors, ...path]);
  if (!paths.length) return displayStatus('invalid', 'Chưa thể mua', 'Cấu hình lựa chọn không hợp lệ hoặc không có lựa chọn.');

  const statuses = paths.map(path => pathPurchaseStatus(path, accountLimit, now));
  if (statuses.some(status => status.kind === 'available')) return displayStatus('available', 'Có thể mua');
  if (node.available === false && explicitlyOwned(node)) return ownedStatus();

  const first = statuses[0];
  if (statuses.every(status => status.kind === first.kind && status.message === first.message)) return first;

  return displayStatus('locked', 'Chưa thể mua', 'Hiện không có lựa chọn nào có thể mua. Hãy xem chi tiết từng lựa chọn.');
};

export const isDirectlyAvailable = (node, now = Date.now(), accountLimit = 100) => !hasOptions(node) && isAvailable(node, accountLimit, now);

export const cartLineId = (line) => signature([line.category, line.key, line.path ?? []]);

export const createCartLine = (category, key, amount, path = []) => ({
  category,
  key,
  amount,
  path: [...path]
});

export function payloadFor(action, rules, amount) {
  const params = { ...action.params };
  if (!own(params, 'value') && operationFor(action) !== 'fixed') {
    if (!rules.quantity) fail('Số lượng action không hợp lệ');
    params.value = amount;
  };

  return { type: action.type, params };
};

export const cartCount = (entries) => entries.reduce((s, e) => s + (e.purchased ?? 0), 0);
export const cartTotal = (entries) => entries.reduce((s, e) => s + (e.subtotal ?? 0), 0);
export const cartPayload = (entries) => entries.flatMap(e => e.payloads ?? []);

function locate(tabs, line) {
  const node = tabs?.find(tab => tab.id === line.category)?.products.find(product => product.key === line.key);
  if (!node) return [];
  const path = [node];
  for (const key of line.path ?? []) {
    const child = nodeOptions(path.at(-1)).find(option => option.key === key);
    if (!child) return [];
    path.push(child);
  };
  return nodeType(path.at(-1)) === 'default' && !hasOptions(path.at(-1)) ? path : [];
};

function usageKeys(category, path) {
  return path.map((n, i) => [signature([category, ...pathKeys(path).slice(0, i + 1)]), n]);
};

export function resolveCart(cart, tabs, accountLimit = 100, now = Date.now()) {
  const entries = cart.map(line => {
    const path = locate(tabs, line), node = path[0];
    const result = inspectPath(path, accountLimit, now);
    let invalid = result.error || '';
    if (!invalid && !validAmount(line.amount, result.rules)) invalid = 'Số lượng không đúng min, step, max hoặc limit';
    const purchased = !invalid ? purchasedQuantity(result.rules, line.amount) : 0;
    const subtotal = !invalid ? subtotalFor(result, line.amount) : null;
    if (!invalid && (!positive(purchased) || !nonnegative(subtotal))) invalid = 'Thành tiền không hợp lệ';

    return {
      ...line,
      lineId: cartLineId(line),
      node,
      pathNodes: path,
      labels: path.slice(1).map(n => n.name ?? n.key),
      unitPrice: result.price ?? 0,
      purchased,
      subtotal: nonnegative(subtotal) ? subtotal : 0,
      rules: result.rules,
      display: result.display,
      invalid,
      purchaseStatus: result.error ? pathPurchaseStatus(path, accountLimit, now, result) : null,
      payloads: !invalid ? result.actions.map(action => payloadFor(action, result.rules, line.amount)) : []
    };
  });
  const counts = new Map();
  const singles = new Map();
  const identities = new Map();
  const actions = new Map();
  const payloads = new Map();

  for (const e of entries) {
    const add = (map, k) => {
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(e);
    };
    add(identities, e.lineId);

    for (const [i, payload] of e.payloads.entries()) {
      const base = { ...payload.params };
      if (operationFor(e.pathNodes.at(-1).actions[i]) !== 'fixed') delete base.value;
      add(actions, signature([payload.type, base]));
      add(payloads, signature([payload.type, payload.params]));
    };

    for (const [i, [id, n]] of usageKeys(e.category, e.pathNodes).entries()) {
      if (n.limit != null) add(counts, id);

      if (nodeType(n) === 'single') {
        if (!singles.has(id)) singles.set(id, new Map());
        const m = singles.get(id), choice = e.pathNodes[i + 1]?.key;
        if (!m.has(choice)) m.set(choice, []);
        m.get(choice).push(e);
      };
    };
  };

  for (const list of [...identities.values(), ...actions.values(), ...payloads.values()]) if (list.length > 1) list.forEach(e => e.invalid ||= 'Action hoặc dòng đơn hàng bị trùng');

  for (const [id, list] of counts) {
    const cap = usageKeys(list[0].category, list[0].pathNodes).find(([k]) => k === id)[1].limit;
    const sum = list.reduce((s, e) => s + e.purchased, 0);
    if (!nonnegative(sum) || sum > cap) list.forEach(e => e.invalid ||= 'Vượt limit của vật phẩm hoặc nhóm');
  };

  for (const m of singles.values()) if (m.size > 1) for (const list of m.values()) list.forEach(e => e.invalid ||= 'Nhóm single chỉ được chọn một loại');

  return entries;
};

export function lineMaximum(entry, entries) {
  if (!entry.rules) return 0;
  let max = entry.rules.max;

  for (const [id, n] of usageKeys(entry.category, entry.pathNodes ?? [])) if (n.limit != null) {
    const used = entries.filter(e => e.lineId !== entry.lineId && usageKeys(e.category, e.pathNodes ?? []).some(([k]) => k === id)).reduce((s, e) => s + e.purchased, 0);
    max = Math.min(max, entry.rules.current + n.limit - used);
  };

  return max < entry.rules.min
    ? 0
    : entry.rules.min + Math.floor((max - entry.rules.min) / entry.rules.step) * entry.rules.step;
};

function mergeCartLine(cart, line, tabs) {
  const selected = locate(tabs, line);
  const id = cartLineId(line);
  const next = [];
  let index = -1;
  for (const entry of cart) {
    let replace = cartLineId(entry) === id;
    if (!replace && entry.category === line.category && entry.key === line.key) {
      const path = locate(tabs, entry);
      replace = selected.some((node, i) => nodeType(node) === 'single'
        && signature(pathKeys(path).slice(0, i + 1)) === signature(pathKeys(selected).slice(0, i + 1))
        && path[i + 1]?.key !== selected[i + 1]?.key);
    };
    if (replace) {
      if (index === -1) index = next.length;
    } else next.push(entry);
  };
  next.splice(index === -1 ? next.length : index, 0, line);
  return next;
};

export function putManyInCart(cart, lines, tabs, accountLimit = 100, now = Date.now()) {
  const next = lines.reduce((current, line) => mergeCartLine(current, line, tabs), cart);
  if (next.length > 5000) fail('Đơn hàng vượt 5.000 dòng');
  const checked = resolveCart(next, tabs, accountLimit, now);
  if (cartPayload(checked).length > 5000) fail('Đơn hàng vượt 5.000 action');
  const changed = new Set(lines.map(cartLineId));
  const old = checked.some(entry => entry.invalid) ? new Map(resolveCart(cart, tabs, accountLimit, now).map(entry => [entry.lineId, entry])) : new Map();
  const bad = checked.find(entry => entry.invalid && (changed.has(entry.lineId)
    || old.get(entry.lineId)?.invalid !== entry.invalid || old.get(entry.lineId)?.amount !== entry.amount));
  if (bad) fail(bad.invalid);
  if (!nonnegative(cartTotal(checked))) fail('Tổng tiền không hợp lệ');
  if (new TextEncoder().encode(JSON.stringify({ items: cartPayload(checked) })).byteLength > 1024 * 1024) fail('Đơn hàng vượt giới hạn 1 MiB');

  return next;
};

export function putInCart(cart, line, tabs, accountLimit = 100, now = Date.now()) {
  return putManyInCart(cart, [line], tabs, accountLimit, now);
};

export function hasMultipleOptions(node) {
  return nodeType(node) === 'multiple' && hasOptions(node)
    && nodeOptions(node).every(child => nodeType(child) === 'default' && !hasOptions(child));
};

export const removeCategoryFromCart = (cart, category) => cart.filter(e => e.category !== category);

// Maximise each eligible leaf without replacing a selected single choice.
// A shared limit is allocated in catalogue order; existing valid lines take priority.
export function planCategoryCart(cart, category, products, tabs, accountLimit = 100, now = Date.now()) {
  const initial = resolveCart(cart, tabs, accountLimit, now);
  const invalid = initial.find(entry => entry.invalid);
  if (invalid) fail('Hãy sửa hoặc xóa dòng không hợp lệ trong giỏ trước khi thêm tất cả');

  const lines = new Map(cart.map(line => [cartLineId(line), line]));
  const usage = new Map();
  const singles = new Map();
  const actionIds = new Map();
  const existing = new Map(initial.map(entry => [entry.lineId, entry]));
  let actionCount = 0;
  let total = cartTotal(initial);
  let added = 0, updated = 0, skipped = 0;
  const keysFor = (path, cat) => usageKeys(cat, path);
  const actionsFor = (actions, rules, amount) => actions.flatMap(action => {
    const payload = payloadFor(action, rules, amount);
    return [...new Set([
      signature([payload.type, operationFor(action) === 'fixed' ? payload.params : action.params]),
      signature([payload.type, payload.params])
    ])];
  });
  for (const entry of initial) {
    for (const [i, [key, node]] of keysFor(entry.pathNodes, entry.category).entries()) {
      usage.set(key, (usage.get(key) || 0) + entry.purchased);
      if (nodeType(node) === 'single') singles.set(key, entry.pathNodes[i + 1]?.key);
    };
    for (const key of actionsFor(entry.pathNodes.at(-1).actions, entry.rules, entry.amount)) actionIds.set(key, entry.lineId);
    actionCount += entry.payloads.length;
  };

  const paths = products.flatMap(leafPaths);
  // Existing choices first, so increasing quantities never steals their capacity.
  const candidates = paths.map(path => {
    const line = createCartLine(category, path[0].key, 1, pathKeys(path).slice(1));
    return { path, line, id: cartLineId(line) };
  });
  candidates.sort((a, b) => Number(existing.has(b.id)) - Number(existing.has(a.id)));
  for (const { path, line, id } of candidates) {
    const info = inspectPath(path, accountLimit, now);
    if (info.error) continue;
    const previous = existing.get(id);
    const keys = keysFor(path, category);
    if (keys.some(([key, node], i) => nodeType(node) === 'single' && singles.has(key) && singles.get(key) !== path[i + 1]?.key)) continue;
    let max = info.rules.max;
    for (const [key, node] of keys) if (node.limit != null) {
      max = Math.min(max, info.rules.current + node.limit - (usage.get(key) || 0) + (previous?.purchased || 0));
    };
    if (max < info.rules.min) { skipped++; continue; };
    const amount = clampCartQuantity(max, max, info.rules.min, info.rules.step);
    if (previous && amount <= previous.amount) continue;
    const subtotal = subtotalFor(info, amount);
    const nextTotal = total - (previous?.subtotal || 0) + subtotal;
    if (subtotal == null || !nonnegative(nextTotal) || (!previous && (lines.size >= 5000 || actionCount + info.actions.length > 5000))) { skipped++; continue; };
    const nextIds = actionsFor(info.actions, info.rules, amount);
    if (new Set(nextIds).size !== nextIds.length || nextIds.some(key => actionIds.has(key) && actionIds.get(key) !== id)) { skipped++; continue; };
    if (previous) for (const key of actionsFor(info.actions, info.rules, previous.amount)) actionIds.delete(key);
    for (const key of nextIds) actionIds.set(key, id);
    const delta = purchasedQuantity(info.rules, amount) - (previous?.purchased || 0);
    for (const [i, [key, node]] of keys.entries()) {
      usage.set(key, (usage.get(key) || 0) + delta);
      if (nodeType(node) === 'single') singles.set(key, path[i + 1]?.key);
    };
    if (previous) updated++;
    else { added++; actionCount += info.actions.length; };
    total = nextTotal;
    lines.set(id, { ...line, amount });
  };
  const next = [...lines.values()];
  const checked = resolveCart(next, tabs, accountLimit, now);
  const bad = checked.find(entry => entry.invalid);
  if (bad) fail(bad.invalid);
  if (new TextEncoder().encode(JSON.stringify({ items: cartPayload(checked) })).byteLength > 1024 * 1024) fail('Đơn hàng vượt giới hạn 1 MiB');
  return { cart: next, added, updated, skipped, total: cartTotal(checked) };
};

export function addCategoryToCart(cart, category, products, tabs, accountLimit = 100, now = Date.now()) {
  return planCategoryCart(cart, category, products, tabs, accountLimit, now).cart;
};

const TIMESTAMP_MAX_AGE = 15 * 60 * 1000;

function isGeneratedHedwigAction(action) {
  return action.type === 'set_data'
    && action.params.key === 'pigeon_endTime'
    && own(action.params, 'value')
    && nonnegative(action.params.value);
};

function actionIndexKey(action, stripValue = false) {
  const params = { ...action.params };
  if (stripValue) delete params.value;
  return signature([action.type, params]);
};

function matchBundle(match, items, offset, now) {
  const { actions, rules } = match;
  if (offset + actions.length > items.length) return null;
  let amount = rules.quantity ? null : 1;

  for (const [i, action] of actions.entries()) {
    const item = items[offset + i];
    if (item.type !== action.type) return null;
    const dynamic = operationFor(action) !== 'fixed';
    if (dynamic) {
      if (!own(item.params, 'value') || !validAmount(item.params.value, rules)
        || actionIndexKey(item, true) !== actionIndexKey(action, true)) return null;
      if (amount !== null && amount !== item.params.value) return null;
      amount = item.params.value;
    } else if (actionIndexKey(item) !== actionIndexKey(action)) {
      const value = item.params.value;
      if (!isGeneratedHedwigAction(action) || !nonnegative(value)
        || value > action.params.value || value > now || now - value > TIMESTAMP_MAX_AGE
        || actionIndexKey(item, true) !== actionIndexKey(action, true)) return null;
    };
  };

  return validAmount(amount, rules) ? amount : null;
};

export function validateActionOrder(tabs, items, accountLimit = 100, now = Date.now()) {
  if (!Array.isArray(items) || !items.length || items.length > 5000) fail('Đơn hàng không hợp lệ');
  for (const item of items) {
    if (!object(item) || Object.keys(item).length !== 2 || typeof item.type !== 'string'
      || !item.type.trim() || !object(item.params)) fail('Đơn hàng không hợp lệ');
  };
  const index = new Map();
  const add = (key, match) => {
    if (!index.has(key)) index.set(key, []);
    index.get(key).push(match);
  };

  for (const tab of tabs) for (const node of tab.products) for (const path of leafPaths(node)) {
    const result = inspectPath(path, accountLimit, now);
    if (result.error) continue;
    const { actions, rules } = result;
    const first = actions[0];
    const dynamic = operationFor(first) !== 'fixed';
    const match = { tab, node, path, rules, actions };
    add(actionIndexKey(first, dynamic), match);
    if (!dynamic && isGeneratedHedwigAction(first)) add(actionIndexKey(first, true), match);
  };
  const lines = [];

  for (let offset = 0; offset < items.length;) {
    const item = items[offset];
    const matches = new Set(index.get(actionIndexKey(item)) ?? []);
    if (own(item.params, 'value')) {
      for (const match of index.get(actionIndexKey(item, true)) ?? []) matches.add(match);
    };
    const candidates = [];
    for (const match of matches) {
      const amount = matchBundle(match, items, offset, now);
      if (amount !== null) candidates.push({ ...match, amount });
    };
    if (candidates.length !== 1) fail('Vật phẩm hoặc chuỗi actions không hợp lệ / không duy nhất');
    const { tab, node, path, amount, actions } = candidates[0];
    lines.push(createCartLine(tab.id, node.key, amount, pathKeys(path).slice(1)));
    offset += actions.length;
  };
  const entries = resolveCart(lines, tabs, accountLimit, now);
  const bad = entries.find(e => e.invalid);
  if (bad) fail(bad.invalid);
  const total = cartTotal(entries);
  if (!nonnegative(total)) fail('Tổng tiền không hợp lệ');

  return {
    total,
    items: items.map(item => ({ type: item.type, params: { ...item.params } })),
    entries
  };
};

