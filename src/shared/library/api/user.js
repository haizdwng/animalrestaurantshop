import { ApiError, call, callStream, getSessionGeneration } from '@/shared/library/api/client';
import { withUser } from '@/shared/library/api/auth';

export const updateUser = async (patch) => withUser(await call('PATCH', '/user', patch));
export const openidOtp = (openid) => call('POST', '/user/openid/otp', { openid });
export const changeOpenid = async (openid, otp) => withUser(await call('PATCH', '/user/openid', { openid, otp }));
export const redeemGiftCode = async (code) => withUser(await call('POST', '/user/giftcode', { code }, { coin: true }));
export const submitInvite = async (invite) => withUser(await call('POST', '/user/invite', { invite }, { coin: true }));
export const getFriendLink = (options = {}) => call('GET', '/user/links/friend', undefined, options);
export const getBuffetLink = (options = {}) => call('GET', '/user/links/buffet', undefined, options);
export const checkShopReady = (options = {}) => call('GET', '/user/shop/ready', undefined, options);

export async function updateAvatar(image, onProgress) {
  const session = getSessionGeneration();
  let blob = image;
  if (typeof image === 'string') {
    const response = await fetch(image, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('Không đọc được ảnh đại diện');
    blob = await response.blob();
  };
  if (session !== getSessionGeneration()) throw new ApiError('Phiên làm việc đã thay đổi', { code: 'STALE_SESSION' });
  if (!(blob instanceof Blob) || !blob.size) throw new Error('Ảnh đại diện không hợp lệ');
  if (blob.size > 8 * 1024 * 1024) throw new Error('Ảnh đại diện không được vượt quá 8MB');
  if (!['image/jpeg', 'image/png'].includes(blob.type)) throw new Error('Ảnh đại diện chỉ được chấp nhận định dạng JPG, JPEG hoặc PNG');
  const form = new FormData();
  form.append('avatar', blob, `avatar.${blob.type.split('/')[1]}`);
  const response = await callStream('PATCH', '/user/avatar', form, onProgress, { timeout: 120000 });
  return withUser(response);
};
