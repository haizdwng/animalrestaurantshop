const MAX_ENTRIES = 96;
const TIMEOUT = 15000;
const RETRY_DELAY = 60000;
const cache = new Map();

function load(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const finish = (error) => {
      clearTimeout(timer);
      image.onload = null;
      image.onerror = null;
      if (error) reject(error);
      else resolve(image);
    };
    const timer = setTimeout(() => finish(new Error('Tải ảnh quá thời gian')), TIMEOUT);
    // Exporting a canvas requires origin-clean images. A non-CORS retry would taint it.
    image.crossOrigin = 'anonymous';
    image.onload = () => image.naturalWidth ? finish() : finish(new Error('Ảnh không hợp lệ'));
    image.onerror = () => finish(new Error('Không tải được ảnh'));
    image.src = url;
  });
};

export function loadImage(url) {
  const existing = cache.get(url);
  if (existing && (!existing.failedAt || Date.now() - existing.failedAt < RETRY_DELAY)) {
    cache.delete(url);
    cache.set(url, existing);
    return existing.promise;
  };
  const entry = { failedAt: 0, promise: null };
  entry.promise = load(url).catch((error) => {
    entry.failedAt = Date.now();
    throw error;
  });
  cache.set(url, entry);
  while (cache.size > MAX_ENTRIES) cache.delete(cache.keys().next().value);
  return entry.promise;
};

export async function preloadImages(urls) {
  const results = await Promise.allSettled([...new Set(urls)].map(async (url) => [url, await loadImage(url)]));
  return new Map(results.filter((result) => result.status === 'fulfilled').map((result) => result.value));
};

export const areAllImagesLoaded = (urls, images) => urls.every((url) => images?.has(url));
