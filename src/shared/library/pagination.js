export function pageBounds(total, size, requested = 1) {
  const count = Number.isSafeInteger(total) && total >= 0 ? total : 0;
  const perPage = Number.isSafeInteger(size) && size > 0 ? size : 10;
  const pages = Math.max(1, Math.ceil(count / perPage));
  const page = Number.isSafeInteger(requested) ? Math.max(1, Math.min(requested, pages)) : 1;
  const start = (page - 1) * perPage;
  return { page, pages, start, end: Math.min(start + perPage, count), total: count };
};

export function parsePage(value, pages) {
  if (typeof value !== 'string' || !/^\d+$/.test(value.trim())) return null;
  const next = Number(value);
  if (!Number.isSafeInteger(next) || next < 1 || next > pages) return null;
  return next;
};
