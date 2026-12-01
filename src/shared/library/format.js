const locale = 'vi-VN';
const numberFormat = new Intl.NumberFormat(locale);

export function formatNumber(value) {
  if (value == null || value === '') return '—';
  const number = Number(value);
  return Number.isFinite(number) ? numberFormat.format(number) : '—';
};

export const formatVietnameseDong = (value) => {
  const formatted = formatNumber(value);
  return formatted === '—' ? formatted : `${formatted}₫`;
};

function formatTime(value, options) {
  if (value == null || value === '') return '—';
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toLocaleString(locale, options) : '—';
};

export const formatShortDateTime = (value) => formatTime(value, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
export const formatDateTime = (value) => formatTime(value, { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
export const formatDate = (value) => formatTime(value, { day: '2-digit', month: '2-digit', year: 'numeric' });
export const compareByTime = (key, direction) => (a, b) => direction * ((+new Date(a[key]) || 0) - (+new Date(b[key]) || 0));
