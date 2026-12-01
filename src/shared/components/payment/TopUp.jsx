import { useRef, useState } from 'react';
import { IconQrcode } from '@tabler/icons-react';
import { formatNumber, formatVietnameseDong } from '@/shared/library/format';
import { Button, Coin, Field, toast, toastError } from '@/shared/components/ui';
import PaymentDialog from '@/shared/components/payment/PaymentDialog';
import * as api from '@/shared/library/api';

const PRESETS = [20, 50, 100, 200, 500, 1000];
const STEPS = ['Chọn số xu và tạo mã QR', 'Quét mã bằng ứng dụng ngân hàng', 'Xu được cộng khi thanh toán thành công'];

function BalanceAside({ coins, adding }) {
  const validBalance = Number.isSafeInteger(coins) && coins >= 0;
  return (
    <aside className='ui-card flex min-w-0 flex-col gap-5 p-5 sm:p-6'>
      <div>
        <h2 className='text-xs font-semibold text-mute'>Số dư hiện tại</h2>
        <p className='mt-2 flex items-center gap-2 break-all text-2xl font-extrabold text-coin tabular-nums sm:text-3xl'><Coin size={28} />{formatNumber(coins)}</p>
        {validBalance && adding > 0 && <p className='mt-2 text-xs text-mute tabular-nums'>Sau khi nạp: <strong className='text-fg'>{formatNumber(coins + adding)} xu</strong></p>}
      </div>
      <ol className='space-y-3 border-t border-line pt-4 text-xs text-mute'>
        {STEPS.map((step, index) => (
          <li key={step} className='flex items-start gap-3'>
            <span className='grid size-6 shrink-0 place-items-center rounded-lg bg-raise text-[11px] font-bold text-fg'>{index + 1}</span>
            <span className='pt-0.5 leading-relaxed'>{step}</span>
          </li>
        ))}
      </ol>
      <p className='mt-auto border-t border-line pt-4 text-[11px] text-mute'>Xem và tiếp tục giao dịch chưa thanh toán ở trang Tài khoản.</p>
    </aside>
  );
};

export default function TopUp({ user, onPaid }) {
  const [coin, setCoin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [transaction, setTransaction] = useState(null);
  const running = useRef(false);
  const amount = Number(coin) || 0;
  const valid = Number.isSafeInteger(amount) && amount >= api.MIN_TOPUP && Number.isSafeInteger(amount * 100);

  const pick = (value) => {
    setCoin(String(value));
    setError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (running.current || api.getPendingRequestCount() > 0 || transaction) return;
    if (!valid) return setError(`Nhập số xu nguyên, tối thiểu ${api.MIN_TOPUP} xu`);
    running.current = true;
    setBusy(true);
    try {
      const response = await api.createTransaction(amount);
      if (typeof response.code !== 'string' || !response.code || typeof response.qr !== 'string' || !response.qr) throw new Error('Chưa nhận được thông tin QR hợp lệ. Kiểm tra danh sách giao dịch trước khi tạo lại.');
      setTransaction({ code: response.code, qr: response.qr, coin: amount, amount: amount * 100, status: 'pending', expiredAt: null });
      toast(response.message || 'Đã tạo giao dịch', 'info');
    } catch (failure) {
      toastError(failure);
      setError(failure.message || 'Không tạo được giao dịch');
    } finally {
      running.current = false;
      setBusy(false);
    };
  };

  return (
    <div className='grid animate-fade gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)]'>
      <form onSubmit={submit} noValidate className='ui-card min-w-0 space-y-5 p-4 sm:p-6'>
        <header><h1 className='ui-heading'>Mua xu</h1><p className='ui-description mt-1'>Chọn số xu và thanh toán bằng mã QR ngân hàng.</p></header>
        <div className='grid grid-cols-3 gap-2' role='group' aria-label='Chọn nhanh số xu'>
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type='button'
              disabled={busy}
              onClick={() => pick(preset)}
              aria-pressed={amount === preset}
              className={`flex min-h-14 min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl border text-sm font-bold tabular-nums transition-colors disabled:opacity-50 ${amount === preset ? 'border-coin bg-coin/10 text-coin' : 'border-line bg-bg text-fg hover:border-mute'}`}
            >
              {formatNumber(preset)} <span className='text-[10px] font-medium text-mute'>xu</span>
            </button>
          ))}
        </div>
        <Field
          label='Số xu'
          hint={`Tối thiểu ${api.MIN_TOPUP}`}
          inputMode='numeric'
          placeholder='Nhập số xu'
          disabled={busy}
          value={coin}
          onChange={(event) => pick(event.target.value.replace(/\D/g, '').slice(0, 9))}
          error={error}
        />
        <div className='flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3 text-xs'><span className='text-mute'>Số tiền thanh toán</span><strong className='text-coin'>{valid ? formatVietnameseDong(amount * 100) : '—'}</strong></div>
        <Button type='submit' loading={busy} disabled={!valid || Boolean(transaction)} className='min-h-12 w-full'><IconQrcode size={18} /> Tạo mã QR {valid && `· ${formatNumber(amount)} xu`}</Button>
      </form>
      <BalanceAside coins={user.coins} adding={valid ? amount : 0} />
      <PaymentDialog
        tx={transaction}
        onClose={() => setTransaction(null)}
        onChange={setTransaction}
        onPaid={() => { setCoin(''); onPaid?.({ coin: true }); }}
      />
    </div>
  );
};
