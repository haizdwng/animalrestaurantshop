import { call } from '@/shared/library/api/client';
import { normShop } from '@/shared/library/api/normalize';

export const MAX_QTY = 100;
export const ADMIN_MAX_QTY = 100000;

export const getShop = async () => {
  const response = await call('GET', '/user/shop');
  return { ...response, tabs: normShop(response.shop) };
};

export const buy = async (items) => {
  if (!Array.isArray(items) || !items.length || items.length > 5000 || items.some(item => !item || Object.keys(item).length !== 2 || typeof item.type !== 'string' || !item.params || typeof item.params !== 'object' || Array.isArray(item.params))) throw new Error('Đơn hàng không hợp lệ');
  return call('POST', '/user/shop', { items }, { coin: true });
};