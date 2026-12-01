import { IconBuildingStore, IconSettings, IconUserCircle } from '@tabler/icons-react';

export { getRequestedDestination, getLoginDestination } from '@/shared/configuration/authNavigation';

export const NAV = [
  ['shop', 'Cửa hàng', IconBuildingStore],
  ['user', 'Tài khoản', IconUserCircle]
];
export const ADMIN_NAV = [
  ['administrator', 'Quản trị viên', IconSettings]
];
export const DEFAULT_TAB = 'shop';
export const TAB_KEYS = [...NAV, ...ADMIN_NAV].map((item) => item[0]);
export const getNavigationItemsForRole = (admin) => admin ? [NAV[0], ...ADMIN_NAV, NAV[1]] : NAV;
