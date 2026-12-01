export function normUser(user) {
  if (!user || typeof user !== 'object') return null;
  return {
    ...user,
    id: user._id,
    username: user.username,
    playerName: user.name,
    openid: user.openid,
    avatar: user.avatar,
    frame: user.frame,
    coins: Number(user.coin),
    star: Number(user.star),
    role: user.role,
    invite: user.invite,
    friendInvite: user.friendInvite,
    createdAt: user.createdAt
  };
};
export const pickUser = (response) => normUser(response.user);
export const isAdmin = (user) => user?.role === 'administrator';

export { normalizeCatalog as normShop } from '@/features/shop/cartUtils';
export const normAdminUser = (user) => ({ ...user, id: user._id });