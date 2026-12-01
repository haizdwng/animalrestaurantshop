import { call, enc } from '@/shared/library/api/client';

export const MIN_TOPUP = 20;

export function createTransaction(coin) {
  if (!Number.isSafeInteger(coin) || coin < MIN_TOPUP || !Number.isSafeInteger(coin * 100)) throw new Error(`Số xu phải là số nguyên từ ${MIN_TOPUP} trở lên`);
  return call('POST', '/user/transactions', { coin });
};

export async function getTransaction(code, options = {}) {
  if (typeof code !== 'string' || !code.trim()) throw new Error('Mã giao dịch không hợp lệ');
  const response = await call('GET', `/user/transactions/${enc(code)}`, undefined, { ...(options.track === false ? { timeout: 15000 } : {}), ...options });
  const transaction = response.transaction;
  if (!transaction || transaction.code !== code || typeof transaction.status !== 'string' || !transaction.status.trim()) throw new Error('Thông tin giao dịch không hợp lệ');
  const status = transaction.status.toLowerCase();
  return { ...response, status, transaction: { ...transaction, status } };
};

export const cancelTransaction = (code) => call('DELETE', `/user/transactions/${enc(code)}`);

export async function getTransactions() {
  try {
    const response = await call('GET', '/user/transactions');
    if (!Array.isArray(response.transactions)) throw new Error('Danh sách giao dịch không hợp lệ');
    const transactions = response.transactions.map((transaction) => {
      if (!transaction || typeof transaction.code !== 'string') throw new Error('Dữ liệu giao dịch không hợp lệ');
      return { ...transaction, status: String(transaction.status || 'unknown').toLowerCase(), expiredAt: transaction.expiredAt || null };
    }).sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
    return { ...response, transactions };
  } catch (error) {
    if (error.code === 'API_ERROR' && error.status === 200 && error.message === 'Không có giao dịch nào') return { success: true, transactions: [] };
    throw error;
  };
};
