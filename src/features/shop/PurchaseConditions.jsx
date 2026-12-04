import { IconCheck, IconX } from '@tabler/icons-react';
import { purchaseConditions } from '@/features/shop/cartUtils';

export default function PurchaseConditions({ path, onlyUnmet = false, compact = false }) {
  const conditions = purchaseConditions(path).filter(condition => !onlyUnmet || !condition.met);
  if (!conditions.length) return null;
  return (
    <div className={compact ? 'min-w-0 space-y-1' : 'min-w-0 space-y-2 rounded-xl border border-line bg-bg p-3'}>
      {!compact && <p className='text-xs font-bold'>Điều kiện mua</p>}
      <ul className='space-y-1.5'>
        {conditions.map(condition => (
          <li key={condition.name} className={`flex min-w-0 items-start gap-1.5 text-[11px] leading-relaxed ${condition.met ? 'text-mute' : 'text-bad'}`}>
            {condition.met ? <IconCheck size={14} className='mt-0.5 shrink-0 text-ok' /> : <IconX size={14} className='mt-0.5 shrink-0' />}
            <span className='min-w-0 wrap-break-word'>{condition.name}</span>
            <span className='sr-only'>{condition.met ? ' (Đã đạt)' : ' (Chưa đạt)'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
