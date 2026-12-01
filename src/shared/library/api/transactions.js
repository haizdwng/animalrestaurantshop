import { call, enc } from '@/shared/library/api/client';

export const MIN_TOPUP = 20;
export const createTransaction = (coin) => call('POST', '/user/transactions', { coin });

export async function getTransaction(code, options = {}) {
  const response = await call('GET', `/user/transactions/${enc(code)}`, undefined, options);
  const transaction = response.transaction;
  if (!transaction || typeof transaction !== 'object' || !transaction.status) throw new Error('Thông tin giao dịch không hợp lệ');
  const status = String(transaction.status).toLowerCase();
  return { ...response, status, transaction: { ...transaction, status } };
};

export const cancelTransaction = (code) => call('DELETE', `/user/transactions/${enc(code)}`);

export async function getTransactions() {
  try {
    const response = await call('GET', '/user/transactions');
    if (!Array.isArray(response.transactions)) throw new Error('Danh sách giao dịch không hợp lệ');
    const transactions = response.transactions.map((transaction) => ({
      ...transaction,
      status: String(transaction.status || 'unknown').toLowerCase(),
      expiredAt: transaction.expiredAt || null
    })).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { ...response, transactions };
  } catch (error) {
    // Current API explicitly reports an empty transaction collection with this response.
    if (error.code === 'API_ERROR' && error.status === 200 && error.message === 'Không có giao dịch nào') {
      return { success: true, transactions: [] };
    };
    throw error;
  };
};
