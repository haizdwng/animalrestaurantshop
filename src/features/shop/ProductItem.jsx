import { IconCheck, IconChevronRight, IconClock, IconLock, IconPlus, IconShoppingCart } from '@tabler/icons-react';
import { formatNumber } from '@/shared/library/format';
import { Badge, Coin } from '@/shared/components/ui';
import { hasOptions, hasValidPrice, nodePurchaseStatus, ownedLabel } from '@/features/shop/cartUtils';
import Tile from '@/features/shop/Tile';

export default function ProductItem({ p, poor, cartQuantity = 0, onBuy, maxQuantity = 100, now = Date.now() }) {
  const status = nodePurchaseStatus(p, maxQuantity, now);
  const available = status.kind === 'available';
  const grouped = hasOptions(p);
  const owned = ownedLabel(p);
  let StatusIcon = IconLock;
  if (status.kind === 'owned') StatusIcon = IconCheck;
  else if (['upcoming', 'ended'].includes(status.kind)) StatusIcon = IconClock;

  let ActionIcon = StatusIcon;
  if (grouped) ActionIcon = IconChevronRight;
  else if (available) ActionIcon = IconPlus;

  let summary = null;
  if (!available) {
    summary = (
      <span
        title={status.message}
        className={`flex max-w-28 items-center gap-1 text-right text-[10px] font-semibold ${status.kind === 'owned' ? 'text-ok' : 'text-mute'}`}
      >
        <StatusIcon size={14} className='shrink-0' />
        <span className='wrap-break-word'>{status.label}</span>
      </span>
    );
  } else if (cartQuantity > 0) {
    summary = <Badge Icon={IconShoppingCart} tone='accent'>{formatNumber(cartQuantity)} trong giỏ</Badge>;
  } else if (grouped) {
    summary = <span className='text-[11px] font-semibold text-mute'>Chọn loại</span>;
  } else if (hasValidPrice(p)) {
    summary = (
      <span className={`flex items-center gap-1 text-xs font-extrabold tabular-nums ${poor ? 'text-mute' : 'text-coin'}`}>
        <Coin size={15} /> {formatNumber(p.price)}
      </span>
    );
  };

  return (
    <li>
      <button
        type='button'
        onClick={onBuy}
        className='ui-panel group flex min-h-20 w-full cursor-pointer items-center gap-3 p-3 text-left transition-colors hover:border-mute/70 hover:bg-raise focus-visible:outline-2 focus-visible:outline-lime'
      >
        <Tile p={p} />
        <span className='min-w-0 flex-1'>
          <span className='line-clamp-2 text-[13px] leading-snug font-bold'>{p.name || p.key}</span>
          <span className='mt-0.5 block truncate font-mono text-[10px] text-mute'>{p.key}</span>
          {p.description?.trim()
            && <span className='mt-1 block line-clamp-2 text-[11px] text-mute'>{p.description}</span>}
          {owned && !(status.kind === 'owned' && p.owned === true)
            && <span className='mt-1 block truncate text-[11px] text-mute'>
              {owned}
              {typeof p.owned === 'number' && p.unit ? ` ${p.unit}` : ''}
            </span>}
        </span>
        <span className='flex shrink-0 flex-col items-end gap-1.5'>
          {summary}
          <span
            aria-hidden
            className='grid size-7 place-items-center rounded-lg bg-raise text-mute transition-colors group-hover:bg-line group-hover:text-fg'
          >
            <ActionIcon size={16} />
          </span>
        </span>
      </button>
    </li>
  );
};