import { IconCheck, IconChevronRight, IconClock, IconLock, IconPlus, IconShoppingCart } from '@tabler/icons-react';
import { formatNumber } from '@/shared/library/format';
import { Badge, Coin } from '@/shared/components/ui';
import { hasOptions, hasValidPrice, nodeType, inspectPath, nodePurchaseStatus, ownedLabel, priceUnitLabel, leafPaths } from '@/features/shop/cartUtils';
import Tile from '@/features/shop/Tile';

export default function ProductItem({ p, poor, cartQuantity = 0, onBuy, maxQuantity = 100, now = Date.now() }) {
  const status = nodePurchaseStatus(p, maxQuantity, now);
  const available = status.kind === 'available';
  const grouped = hasOptions(p);
  const owned = ownedLabel(p);
  const info = available && !grouped ? inspectPath([p], maxQuantity, now) : null;
  const priceUnit = priceUnitLabel(info?.rules, info?.display?.unit);
  let StatusIcon = IconLock;
  if (status.kind === 'owned') StatusIcon = IconCheck;
  else if (['upcoming', 'ended'].includes(status.kind)) StatusIcon = IconClock;
  const ActionIcon = grouped ? IconChevronRight : available ? IconPlus : StatusIcon;
  const name = p.name || p.key;
  const reason = !available && status.kind === 'conditions' ? status.message : '';
  const paths = grouped ? leafPaths(p) : [];
  const availableCount = grouped ? paths.filter(path => !inspectPath(path, maxQuantity, now).error).length : 0;
  const tile = !p.image && grouped ? { ...p, image: paths.find(path => path.at(-1)?.image)?.at(-1)?.image } : p;

  return (
    <li className='min-w-0 h-full'>
      <button
        type='button'
        onClick={onBuy}
        title={name}
        className='ui-panel ui-product group flex h-full min-h-36 w-full min-w-0 cursor-pointer flex-col gap-3 p-3.5 text-left transition-colors hover:border-mute/70 hover:bg-raise focus-visible:outline-2 focus-visible:outline-lime'
      >
        <span className='flex min-w-0 flex-1 items-start gap-3'>
          <Tile p={tile} />
          <span className='min-w-0 flex-1'>
            <span className='line-clamp-2 wrap-break-word text-sm font-bold leading-snug'>{name}</span>
            <span className='mt-1 block truncate font-mono text-[10px] text-mute'>{p.key}</span>
            {typeof p.description === 'string' && p.description.trim() && <span className='mt-1 block line-clamp-1 text-[11px] text-mute'>{p.description}</span>}
            {grouped && <span className='mt-1 block text-[11px] text-mute'>{formatNumber(paths.length)} lựa chọn · {formatNumber(availableCount)} có thể mua</span>}
            {reason && <span className='mt-1 block line-clamp-2 text-[11px] leading-relaxed text-bad'>{reason}</span>}
            {owned && !(status.kind === 'owned' && p.owned === true) && (
              <span className='mt-1 block break-words text-[11px] text-mute'>
                {owned}{typeof p.owned === 'number' && p.unit ? ` ${p.unit}` : ''}
              </span>
            )}
          </span>
        </span>
        <span className='flex w-full min-w-0 items-center justify-between gap-2 border-t border-line/70 pt-2'>
          <span className='flex min-w-0 flex-wrap items-center gap-1.5'>
            {!available ? (
              <span title={status.message} className={`flex items-center gap-1 text-xs font-semibold ${status.kind === 'owned' ? 'text-ok' : 'text-mute'}`}>
                <StatusIcon size={14} className='shrink-0' />{status.label}
              </span>
            ) : grouped ? <span className='text-xs font-semibold text-mute'>{nodeType(p) === 'multiple' ? 'Chọn nhiều loại' : 'Chọn một loại'}</span> : hasValidPrice(p) && (
              <span className={`flex min-w-0 flex-wrap items-center gap-1 text-xs font-bold tabular-nums ${poor ? 'text-mute' : 'text-coin'}`}>
                <span className='flex items-center gap-1'><Coin size={15} />{formatNumber(p.price)}</span>
                {priceUnit && <span className='text-[10px] font-medium text-mute'>/ {priceUnit}</span>}
              </span>
            )}
            {cartQuantity > 0 && <Badge Icon={IconShoppingCart} tone='accent'>{formatNumber(cartQuantity)} trong giỏ</Badge>}
          </span>
          <span aria-hidden='true' className='grid size-9 shrink-0 place-items-center rounded-lg bg-raise text-mute group-hover:bg-line group-hover:text-fg'>
            <ActionIcon size={16} />
          </span>
        </span>
      </button>
    </li>
  );
};
