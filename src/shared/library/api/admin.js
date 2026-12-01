import { ApiError, call, enc, getSessionGeneration } from '@/shared/library/api/client';
import { normAdminUser } from '@/shared/library/api/normalize';
import { validateDataDocuments } from '@/features/administration/dataUtils';
import { compressJsonGZip } from '@/shared/library/compression/gzip';

function listOf(response, key) {
  const list = response[key];
  if (!Array.isArray(list)) throw new ApiError('Danh sách dữ liệu không hợp lệ', { code: 'INVALID_RESPONSE' });
  return list;
};

export async function adminUsers() {
  const response = await call('GET', '/administrator/users');
  return { ...response, users: listOf(response, 'users').map(normAdminUser) };
};

export const adminCreateUser = (data) => call('POST', '/administrator/users', data);
export const adminDeleteUser = (id) => call('DELETE', `/administrator/users/${enc(id)}`);
export const adminEditUser = (id, patch) => call('PATCH', `/administrator/users/${enc(id)}`, patch);
export const adminAddCoin = (id, coin) => call('POST', `/administrator/users/${enc(id)}/coin`, { coin });

export async function adminPlayers() {
  const response = await call('GET', '/administrator/players');
  return { ...response, players: listOf(response, 'players') };
};

export const adminEditPlayer = (openid, patch) => call('PATCH', `/administrator/players/${enc(openid)}`, patch);
export const adminUpdatePlayerAvatar = (openid, avatar) => {
  if (!(avatar instanceof Blob) || !avatar.size) throw new Error('Ảnh không hợp lệ');
  const form = new FormData();
  form.append('avatar', avatar, avatar.name || 'avatar');
  return call('PATCH', `/administrator/players/${enc(openid)}/avatar`, form);
};

export async function adminGiftCodes() {
  const response = await call('GET', '/administrator/giftcodes');
  const ids = (value) => (Array.isArray(value) ? value : []).filter((entry) => typeof entry === 'string' && entry.length > 0);
  return {
    ...response,
    giftcodes: listOf(response, 'giftcodes').map((item) => ({ ...item, users: ids(item.users), used: ids(item.used) }))
  };
};

export const adminCreateGiftCode = (data) => call('POST', '/administrator/giftcodes', data);
export const adminEditGiftCode = (code, patch) => call('PATCH', `/administrator/giftcodes/${enc(code)}`, patch);
export const adminDeleteGiftCode = (code) => call('DELETE', `/administrator/giftcodes/${enc(code)}`);
export const adminPlayer = (openid) => call('GET', `/administrator/players/${enc(openid)}`);
export const adminPlayerFriends = (openid) => call('GET', `/administrator/players/${enc(openid)}/friends`);
export const adminAddPlayerFriend = (openid, friendId) => call('POST', `/administrator/players/${enc(openid)}/friends/${enc(friendId)}`);
export const adminDeletePlayerFriend = (openid, friendId) => call('DELETE', `/administrator/players/${enc(openid)}/friends/${enc(friendId)}`);
export const adminRecord = (openid) => call('GET', `/administrator/players/${enc(openid)}/record`);
export const adminSaveRecord = (openid, record) => call('PATCH', `/administrator/players/${enc(openid)}/record`, { record });
export const adminEncryptRecordValue = (openid, type, value, key) => call('POST', `/administrator/players/${enc(openid)}/record/encrypt`, { type, ...(type === 'v1' ? { key } : {}), value });
export const adminDecryptRecordValue = (openid, type, value) => call('POST', `/administrator/players/${enc(openid)}/record/decrypt`, { type, value });

export async function adminData() {
  const result = await call('GET', '/administrator/data');
  return { ...result, data: validateDataDocuments(result.data) };
};

export async function adminSaveData(documents) {
  const session = getSessionGeneration();
  const data = validateDataDocuments(documents, { upload: true });
  const body = await compressJsonGZip({ data });
  if (session !== getSessionGeneration()) throw new ApiError('Phiên làm việc đã thay đổi', { code: 'STALE_SESSION' });
  return call('PATCH', '/administrator/data', body, { contentEncoding: 'gzip' });
};

export const adminAddPlayerStar = (openid, star) => call('POST', `/administrator/players/${enc(openid)}/star`, { star });
export const adminAddPlayerLike = (openid, like) => call('POST', `/administrator/players/${enc(openid)}/like`, { like });
