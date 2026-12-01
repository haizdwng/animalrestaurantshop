import { useEffect, useRef, useState } from 'react';
import { IconCopy, IconQrcode, IconRefresh, IconX } from '@tabler/icons-react';
import { copyText } from '@/shared/library/clipboard';
import { formatNumber, formatVietnameseDong } from '@/shared/library/format';
import { Button, Coin, Dialog, Spinner, toast, toastError } from '@/shared/components/ui';
import StatusBadge from '@/shared/components/payment/StatusBadge';
import { formatCountdown, mergeTransaction, remainingMs } from '@/shared/components/payment/paymentState';
import * as api from '@/shared/library/api';

const POLL = 6000;

function Amount({ tx }) {
  return (
    <div className='min-w-0'>
      <p className='text-[11px] text-mute'>{tx.coin ? 'Mua' : 'Số tiền'}</p>
      {tx.coin ? (
        <>
          <p className='mt-1 flex items-center gap-2 text-xl font-extrabold tabular-nums text-coin'><Coin size={22} /> {formatNumber(tx.coin)}</p>
          {tx.amount != null && <p className='mt-1 text-xs tabular-nums text-mute'>{formatVietnameseDong(tx.amount)}</p>}
        </>
      ) : <p className='mt-1 text-xl font-extrabold tabular-nums'>{formatVietnameseDong(tx.amount)}</p>}
    </div>
  );
};

function QrCode({ tx }) {
  const [failed, setFailed] = useState('');
  if (tx.status !== 'pending') return null;
  return (
    <div className='relative mx-auto aspect-square w-full max-w-[min(100%,40dvh,320px)] overflow-hidden rounded-2xl bg-white p-3'>
      {tx.qr && failed !== tx.qr ? (
        <img src={tx.qr} alt={`Mã QR giao dịch ${tx.code}`} className='size-full object-contain' onError={() => setFailed(tx.qr)} />
      ) : (
        <div className='grid size-full place-content-center gap-2 text-center text-xs text-black/70'>
          <IconQrcode size={36} className='mx-auto' />
          Không tải được mã QR
        </div>
      )}
    </div>
  );
};

function PaymentContent({ tx, onClose, onChange, onPaid }) {
  const [busy, setBusy] = useState('');
  const [checking, setChecking] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [error, setError] = useState('');
  const live = useRef({ tx, onClose, onChange, onPaid });
  live.current = { tx, onClose, onChange, onPaid };
  const active = useRef(true);
  const locked = useRef(false);
  const paid = useRef(false);
  const pending = tx.status === 'pending';
  const left = remainingMs(tx.expiredAt, now);

  const apply = (response, manual) => {
    if (!active.current) return;
    const current = live.current;
    const next = mergeTransaction(current.tx, response);
    current.onChange?.(next);
    setError('');
    if (next.status === 'success' && !paid.current) {
      paid.current = true;
      toast('Thanh toán thành công');
      current.onPaid?.({ coin: true });
    } else if (next.status === 'expired') {
      toast('Giao dịch đã hết hạn', 'info');
    } else if (manual && next.status === 'pending') {
      toast('Chưa nhận được thanh toán', 'info');
    };
  };

  const check = async (manual = false) => {
    if (!active.current || locked.current || live.current.tx.status !== 'pending') return;
    if (api.getPendingRequestCount() > 0) return;
    locked.current = true;
    setChecking(true);
    if (manual) setBusy('check');
    try {
      const result = await api.getTransaction(tx.code, { track: manual });
      apply(result, manual);
    } catch (failure) {
      if (!active.current) return;
      setError(failure.message || 'Không thể kiểm tra giao dịch');
      if (manual) toastError(failure);
    } finally {
      locked.current = false;
      if (active.current) {
        setBusy('');
        setChecking(false);
      };
    };
  };

  const checkRef = useRef(check);
  checkRef.current = check;
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);
  useEffect(() => {
    if (!pending) return;
    let cancelled = false;
    let timer;
    const tick = async () => {
      if (cancelled) return;
      if (document.visibilityState !== 'hidden') await checkRef.current();
      if (!cancelled) timer = setTimeout(tick, POLL);
    };
    tick();
    const clock = setInterval(() => setNow(Date.now()), 1000);
    const onVisibility = () => {
      setNow(Date.now());
      if (document.visibilityState === 'visible') checkRef.current();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      clearInterval(clock);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [pending]);

  const cancel = async () => {
    if (locked.current || !pending || api.getPendingRequestCount() > 0) return;
    locked.current = true;
    setBusy('cancel');
    try {
      const latest = await api.getTransaction(tx.code);
      if (!active.current) return;
      if (latest.status !== 'pending') {
        apply(latest, false);
        setConfirmCancel(false);
        return;
      };
      const result = await api.cancelTransaction(tx.code);
      if (!active.current) return;
      live.current.onChange?.({ ...live.current.tx, status: 'cancelled' });
      setConfirmCancel(false);
      toast(result.message || 'Đã hủy giao dịch', 'info');
    } catch (failure) {
      if (active.current) toastError(failure);
    } finally {
      locked.current = false;
      if (active.current) setBusy('');
    };
  };

  return (
    <Dialog open title='Thanh toán mua xu' onClose={onClose} closeDisabled={Boolean(busy)}>
      <div className='flex flex-wrap items-start justify-between gap-3'>
        <Amount tx={tx} />
        <div className='flex flex-col items-end gap-1'>
          <StatusBadge status={tx.status} />
          {pending && left != null && <p className={`text-xs font-bold tabular-nums ${left <= 60_000 ? 'text-bad' : 'text-mute'}`}>{left > 0 ? `Còn ${formatCountdown(left)}` : 'Đang xác nhận hết hạn'}</p>}
        </div>
      </div>
      {left !== 0 && <QrCode tx={tx} />}
      <button type='button' onClick={() => copyText(tx.code, 'Đã sao chép mã giao dịch')} className='flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-line bg-bg px-3 py-3 text-left hover:border-mute'>
        <span className='min-w-0'><span className='block text-[10px] text-mute'>Mã giao dịch</span><span className='block break-all text-sm font-bold'>{tx.code}</span></span>
        <IconCopy size={16} className='shrink-0 text-mute' />
      </button>
      {error && <p role='alert' className='rounded-lg border border-bad/30 bg-bad/10 p-3 text-xs text-bad'>{error}</p>}
      {pending ? (
        <>
          <p className='flex items-start gap-2 text-[11px] leading-relaxed text-mute'>
            {checking ? <Spinner size={14} className='shrink-0 text-lime' /> : <span className='mt-1.5 size-1.5 shrink-0 rounded-full bg-ok' />}
            {left === 0 ? 'Không chuyển khoản thêm. Đang kiểm tra trạng thái chính thức từ máy chủ.' : 'Quét mã bằng ứng dụng ngân hàng và giữ nguyên nội dung chuyển khoản. Trang web tự kiểm tra định kỳ.'}
          </p>
          {confirmCancel ? (
            <div className='space-y-3 rounded-xl border border-bad/40 bg-bad/10 p-3'>
              <p className='text-xs'>Hủy giao dịch này?</p>
              <div className='grid grid-cols-2 gap-2'>
                <Button variant='ghost' disabled={Boolean(busy)} onClick={() => setConfirmCancel(false)}>Không</Button>
                <Button variant='danger' requestAction loading={busy === 'cancel'} disabled={checking} onClick={cancel}>Hủy giao dịch</Button>
              </div>
            </div>
          ) : (
            <div className='grid grid-cols-[auto_1fr] gap-2'>
              <Button variant='ghost' disabled={Boolean(busy)} onClick={() => setConfirmCancel(true)}><IconX size={14} /> Hủy</Button>
              <Button requestAction loading={busy === 'check'} disabled={checking || Boolean(busy)} onClick={() => check(true)}><IconRefresh size={16} /> Kiểm tra</Button>
            </div>
          )}
        </>
      ) : <Button variant='ghost' className='w-full' onClick={onClose}>Đóng</Button>}
    </Dialog>
  );
};

export default function PaymentDialog(props) {
  if (!props.tx?.code) return null;
  return <PaymentContent key={props.tx.code} {...props} />;
};
