export function remainingMs(expiredAt, now = Date.now()) {
  if (!expiredAt) return null;
  const end = new Date(expiredAt).getTime();
  return Number.isFinite(end) ? Math.max(0, end - now) : null;
};

export function formatCountdown(ms) {
  if (ms == null || !Number.isFinite(ms) || ms < 0) return null;
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};

export function mergeTransaction(previous, response) {
  const transaction = response?.transaction;
  if (!transaction || transaction.code !== previous.code || typeof transaction.status !== 'string') {
    throw new Error('Phản hồi không đúng giao dịch đang mở');
  };
  return { ...previous, ...transaction, status: transaction.status, coin: previous.coin ?? transaction.coin };
};
