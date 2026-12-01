const DEFAULT_DESTINATION = '/shop';
const ALLOWED = new Set(['shop', 'user', 'administrator']);

export function getSafeDestination(destination) {
  if (typeof destination !== 'string' || !destination.startsWith('/') || destination.startsWith('//')) return DEFAULT_DESTINATION;
  if (destination.includes('\\') || /[\u0000-\u001f\u007f]/.test(destination)) return DEFAULT_DESTINATION;
  const pathname = destination.split(/[?#]/, 1)[0];
  let segments;
  try {
    segments = pathname.split('/').slice(1).map(decodeURIComponent);
  } catch {
    return DEFAULT_DESTINATION;
  };
  if (!ALLOWED.has(segments[0]) || segments.some((part) => part === '.' || part === '..' || /[\/\\\u0000-\u001f\u007f]/.test(part))) return DEFAULT_DESTINATION;
  return destination;
};

export function getRequestedDestination(search) {
  const parameters = new URLSearchParams(search);
  return getSafeDestination(parameters.get('next') || parameters.get('redirect'));
};

export function getLoginDestination(location) {
  const destination = location.pathname === '/' ? getRequestedDestination(location.search) : getSafeDestination(`${location.pathname}${location.search}${location.hash}`);
  return `/login?next=${encodeURIComponent(destination)}`;
};
