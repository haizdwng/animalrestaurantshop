export function normUser(user) {
  if (!user || typeof user !== 'object' || !user._id) return null;
  const coin = user.coin == null ? NaN : Number(user.coin);
  const star = user.star == null ? NaN : Number(user.star);

  return {
    ...user,
    id: user._id,
    username: user.username,
    playerName: user.name,
    openid: user.openid,
    avatar: user.avatar,
    frame: user.frame,
    coins: Number.isSafeInteger(coin) && coin >= 0 ? coin : null,
    star: Number.isFinite(star) ? star : null,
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
