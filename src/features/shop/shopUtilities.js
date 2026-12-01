import { hasValidPrice, nodeOptions } from '@/features/shop/cartUtils';

export const hasPrice = hasValidPrice;

export const initials = (name) => String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((word) => Array.from(word)[0]).join('').toUpperCase();

export function searchText(value) {
  return String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').replace(/[đĐ]/g, 'd').toLowerCase().trim();
};

export function matches(node, needle) {
  const query = searchText(needle);
  if (!query) return true;
  if ([node?.name, node?.key, node?.description].some((value) => searchText(value).includes(query))) return true;
  return nodeOptions(node).some((option) => matches(option, query));
};
