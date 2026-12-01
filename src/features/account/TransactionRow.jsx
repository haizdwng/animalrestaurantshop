import { useEffect, useRef, useState } from 'react';
import { IconCopy, IconQrcode, IconX } from '@tabler/icons-react';
import { copyText } from '@/shared/library/clipboard';
import { formatShortDateTime, formatVietnameseDong } from '@/shared/library/format';
import { Menu, Spinner } from '@/shared/components/ui';
import StatusBadge from '@/shared/components/payment/StatusBadge';
import { remainingMs, formatCountdown } from '@/shared/components/payment/paymentState';

function PendingCountdown({ expiredAt, onExpire }) {
  const [left, setLeft] = useState(() => remainingMs(expiredAt));
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    let notified = false;
    const tick = () => {
      const next = remainingMs(expiredAt);
      setLeft(next);
      if (next === 0 && !notified) {
        notified = true;
        onExpireRef.current?.();
      };
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [expiredAt]);

  if (left == null) return null;
  return (
    <span className={`tabular-nums ${left <= 60_000 ? 'text-bad' : 'text-mute'}`}>
      · {left === 0 ? 'Đang xác nhận hết hạn' : `Còn ${formatCountdown(left)}`}
    </span>
  );
};

export default function TransactionRow({ tx, cancelling, onPay, onCancel, onExpire }) {
  const pending = tx.status === 'pending';
  return (
    <li className='flex min-w-0 items-center gap-3 px-4 py-3 sm:px-5'>
      <div className='min-w-0 flex-1'>
        <div className='flex flex-wrap items-center gap-2 text-sm font-bold tabular-nums'>
          {formatVietnameseDong(tx.amount)}
          <StatusBadge status={tx.status} />
        </div>
        <p className='mt-1 break-words text-[11px] text-mute'>
          {tx.code} · {formatShortDateTime(tx.createdAt)}
          {pending && tx.expiredAt && <PendingCountdown expiredAt={tx.expiredAt} onExpire={onExpire} />}
        </p>
      </div>
      {cancelling && <Spinner size={15} className='text-mute' />}
      <Menu items={[
        { label: 'Thanh toán tiếp', Icon: IconQrcode, onClick: onPay, hidden: !pending },
        { label: 'Sao chép mã', Icon: IconCopy, onClick: () => copyText(tx.code, 'Đã sao chép mã giao dịch') },
        { label: 'Huỷ giao dịch', Icon: IconX, danger: true, onClick: onCancel, hidden: !pending, disabled: cancelling }
      ]} />
    </li>
  );
};
