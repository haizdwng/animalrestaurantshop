import { useState } from 'react';
import { IconCheck, IconLock, IconShoppingCart, IconTrash, IconX } from '@tabler/icons-react';
import { formatNumber } from '@/shared/library/format';
import { Button, Coin, Dialog } from '@/shared/components/ui';
import {
  cartLineId,
  createCartLine,
  effectiveDisplay,
  leafPaths,
  pathKeys,
  hasOptions,
  inspectPath,
  pathPurchaseStatus,
  ownedLabel,
  putInCart,
  resolveCart,
  cartTotal,
  validAmount,
  clampCartQuantity,
  lineMaximum,
  subtotalFor,
  purchasedQuantity
} from '@/features/shop/cartUtils';
import QuantityPicker from '@/features/shop/QuantityPicker';
import ShopNodeSelector from '@/features/shop/ShopNodeSelector';
import Tile from '@/features/shop/Tile';

export default function BuyDialog({
  item,
  category,
  tabs,
  user,
  entries = [],
  editLine,
  maxQuantity = 100,
  now = Date.now(),
  onAdd,
  onRemove,
  onClose,
  onTopUp
}) {
  const getPath = () => editLine?.path
    ?? pathKeys(leafPaths(item).find(p => !inspectPath(p, maxQuantity, now).error) || leafPaths(item)[0] || []).slice(1);
  const [path, setPath] = useState(getPath);
  const selected = leafPaths(item).find(p => JSON.stringify(pathKeys(p).slice(1)) === JSON.stringify(path)) || [];
  const info = inspectPath(selected, maxQuantity, now);
  const status = pathPurchaseStatus(selected, maxQuantity, now, info);
  const existing = entries.find(e => e.category === category?.id && e.key === item?.key && JSON.stringify(e.path) === JSON.stringify(path));
  const [amount, setAmount] = useState(() => editLine?.amount ?? existing?.amount ?? info.rules?.min ?? 1);
  const baseline = entries.filter(e => e.lineId !== editLine?.lineId).map(e => createCartLine(e.category, e.key, e.amount, e.path));
  const line = createCartLine(category?.id, item?.key, amount, path);
  let next = null, error = info.error || '', total = 0, max = info.rules?.max ?? 0;

  if (!error) {
    try {
      const minimum = createCartLine(category.id, item.key, info.rules.min, path);
      const initial = resolveCart(putInCart(baseline, minimum, tabs, maxQuantity, now), tabs, maxQuantity, now);
      const current = initial.find(e => e.lineId === cartLineId(minimum));
      max = lineMaximum(current, initial);
      if (!validAmount(amount, { ...info.rules, max })) throw new Error('Số lượng không hợp lệ');
      next = putInCart(baseline, line, tabs, maxQuantity, now);
      total = cartTotal(resolveCart(next, tabs, maxQuantity, now));
    } catch (e) {
      error = e.message;
    }
  }

  const display = effectiveDisplay(selected.length ? selected : item ? [item] : []);
  const rules = info.rules;
  const unavailable = status.kind !== 'available';
  const owned = status.kind === 'owned';
  const errorMessage = unavailable ? status.message : error;
  let buttonLabel = existing || editLine ? 'Cập nhật giỏ' : 'Thêm vào giỏ';
  let BuyIcon = IconShoppingCart;
  if (error) BuyIcon = IconLock;
  if (owned) BuyIcon = IconCheck;
  if (unavailable) buttonLabel = status.label;
  const target = rules?.mode === 'target';
  const delta = rules && validAmount(amount, rules) ? purchasedQuantity(rules, amount) : null;
  const subtotal = subtotalFor(info, amount);
  const conditions = selected.flatMap(n => n.conditions || []);
  const shortage = Math.max(0, total - (user?.coins ?? 0));
  const changePath = (nextPath) => {
    const p = leafPaths(item).find(p => JSON.stringify(pathKeys(p).slice(1)) === JSON.stringify(nextPath)) || [];
    const old = entries.find(e => e.category === category.id && e.key === item.key && JSON.stringify(e.path) === JSON.stringify(nextPath));
    setPath(nextPath);
    setAmount(old?.amount ?? inspectPath(p, maxQuantity, now).rules?.min ?? 1);
  };
  const add = () => {
    if (next && !error) onAdd(line, editLine?.lineId ?? null);
  };

  return (
    <Dialog
      open={!!item}
      title={editLine ? 'Sửa vật phẩm trong giỏ' : 'Chi tiết vật phẩm'}
      onClose={onClose}
    >
      {item
        && <div className='space-y-4'>
          <div className='flex items-start gap-3'>
            <Tile p={display.key ? display : item} size='lg' />
            <div className='min-w-0 flex-1'>
              <p className='text-[11px] text-mute'>{category?.name}</p>
              <h3 className='wrap-break-word text-base font-extrabold'>{item.name || item.key}</h3>
              <p className='break-all text-[10px] text-mute'>{item.key}</p>
              {ownedLabel(item)
                && <p className='mt-1 text-xs text-mute'>{ownedLabel(item)}{typeof item.owned === 'number' && item.unit ? ` ${item.unit}` : ''}</p>}
              {display.description && <p className='mt-2 text-xs text-mute'>{display.description}</p>}
            </div>
          </div>
          {hasOptions(item)
            && <ShopNodeSelector
              node={item}
              path={path}
              onChange={changePath}
              accountLimit={maxQuantity}
              now={now}
            />}
          {selected.length > 1
            && <p className='text-xs text-mute'>{selected.slice(1).map(n => n.name || n.key).join(' · ')}</p>}
          {conditions.length > 0
            && <div className='space-y-2 rounded-xl border border-line bg-bg p-3'>
              <p className='text-xs font-bold'>Điều kiện mua</p>
              {conditions.map((c, i) => (
                <p key={i} className='flex items-start gap-2 text-[11px]'>
                  {c.met
                    ? <IconCheck size={15} className='shrink-0 text-ok' />
                    : <IconX size={15} className='shrink-0 text-bad' />}
                  {c.name}
                </p>
              ))}
            </div>}
          {selected.filter(n => n.startTime != null || n.endTime != null).map((n, i) => <div key={i} className='text-[11px] text-mute'>
            {n.name || n.key}
            {n.startTime != null && ` · Từ ${new Date(n.startTime).toLocaleString('vi-VN')}`}
            {n.endTime != null && ` · Đến ${new Date(n.endTime).toLocaleString('vi-VN')}`}
          </div>)}
          {target
            && <div className='rounded-lg border border-line bg-bg p-3 text-xs space-y-1'>
              <p className='font-bold'>Đặt giá trị đích</p>
              <p className='text-mute'>Hiện tại: {formatNumber(rules.current)}{display.unit ? ` ${display.unit}` : ''}</p>
              <p>Giá trị sau mua: {formatNumber(amount)} · Tăng thêm: {delta == null ? '—' : formatNumber(delta)}{display.unit ? ` ${display.unit}` : ''}</p>
            </div>}
          {rules?.quantity && max >= rules.min
            ? <QuantityPicker
              label={target ? 'Giá trị đích' : 'Số lượng cộng thêm'}
              value={amount}
              min={rules.min}
              step={rules.step}
              max={max}
              unit={display.unit}
              onChange={n => setAmount(clampCartQuantity(n, max, rules.min, rules.step))}
              onEnter={add}
            />
            : null}
          {selected.some(n => n.limit != null)
            && <p className='text-[11px] text-mute'>Giới hạn mua: {Math.min(...selected.map(n => n.limit ?? Infinity)).toLocaleString('vi-VN')}</p>}
          {error
            && <p
              role={owned ? 'status' : 'alert'}
              className={`rounded-lg border p-3 text-xs ${owned ? 'border-ok/30 bg-ok/10 text-ok' : 'border-bad/40 bg-bad/10 text-bad'}`}
            >
              {errorMessage}
            </p>}
          <div className='space-y-2 rounded-xl border border-line bg-bg p-3'>
            <div className='flex items-center justify-between text-xs'>
              <span>Đơn giá{rules?.fixed ? ' / lần mua' : target ? ' / đơn vị tăng thêm' : display.unit ? ` / ${display.unit}` : ''}</span>
              <span className='flex items-center gap-1 font-bold text-coin'>
                <Coin size={14} />
                {info.price == null ? '—' : formatNumber(info.price)}
              </span>
            </div>
            <div className='flex items-center justify-between border-t border-line pt-2'>
              <span className='text-xs font-bold'>Thành tiền</span>
              <span className='flex items-center gap-1 text-lg font-extrabold text-coin'>
                <Coin size={18} />
                {subtotal == null ? '—' : formatNumber(subtotal)}
              </span>
            </div>
          </div>
          {shortage > 0
            && <Button
              variant='ghost'
              className='w-full'
              onClick={onTopUp}
            >Thiếu {formatNumber(shortage)} xu · Mua xu</Button>}
          <div className={`grid gap-2 ${existing || editLine ? 'grid-cols-2' : ''}`}>
            {(existing || editLine)
              && <Button
                variant='ghost'
                className='text-bad!'
                onClick={() => {
                  onRemove((editLine || existing).lineId);
                  onClose();
                }}
              ><IconTrash size={15} /> Xóa khỏi giỏ</Button>}
            <Button disabled={!next || !!error} onClick={add}>
              <BuyIcon size={16} />
              {buttonLabel}
            </Button>
          </div>
        </div>}
    </Dialog>
  );
};