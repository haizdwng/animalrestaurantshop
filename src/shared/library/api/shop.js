import { call } from '@/shared/library/api/client';
import { normShop } from '@/shared/library/api/normalize';

export const MAX_QTY = 100;
export const ADMIN_MAX_QTY = 100000;
export const MAX_ORDER_BYTES = 1024 * 1024;

export const getShop = async (options = {}) => {
  const response = await call('GET', '/user/shop', undefined, options);
  return { ...response, tabs: normShop(response.shop) };
};

export async function buy(items) {
  if (!Array.isArray(items) || !items.length || items.length > 5000) throw new Error('Đơn hàng không hợp lệ');
  for (const item of items) {
    if (!item || Object.keys(item).length !== 2 || typeof item.type !== 'string' || !item.type.trim()
      || !item.params || typeof item.params !== 'object' || Array.isArray(item.params)) throw new Error('Đơn hàng không hợp lệ');
  };
  const body = { items };
  if (new TextEncoder().encode(JSON.stringify(body)).byteLength > MAX_ORDER_BYTES) throw new Error('Đơn hàng vượt giới hạn 1 MiB');
  return call('POST', '/user/shop', body, { coin: true });
};
