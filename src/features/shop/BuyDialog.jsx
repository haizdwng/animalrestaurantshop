import { useMemo, useState } from 'react';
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
  hasFixedMultipleOptions,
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
  purchasedQuantity,
  priceUnitLabel
} from '@/features/shop/cartUtils';
import QuantityPicker from '@/features/shop/QuantityPicker';
import ShopNodeSelector from '@/features/shop/ShopNodeSelector';
import Tile from '@/features/shop/Tile';
import FixedOptionsDialog from '@/features/shop/FixedOptionsDialog';

const idFor = (path) => JSON.stringify(path);

function SingleOptionDialog({ item, category, tabs, user, entries = [], editLine, maxQuantity = 100,
  now = Date.now(), ready = true, onAdd, onRemove, onClose, onTopUp }) {
  const paths = useMemo(() => leafPaths(item), [item]);
  const getPath = () => editLine?.path ?? pathKeys(paths.find((path) => !inspectPath(path, maxQuantity, now).error) || paths[0] || []).slice(1);
  const [path, setPath] = useState(getPath);
  const selected = paths.find((candidate) => idFor(pathKeys(candidate).slice(1)) === idFor(path)) || [];
  const info = inspectPath(selected, maxQuantity, now);
  const status = pathPurchaseStatus(selected, maxQuantity, now, info);
  const existing = entries.find((entry) => entry.category === category?.id && entry.key === item?.key && idFor(entry.path) === idFor(path));
  const [amount, setAmount] = useState(() => editLine?.amount ?? existing?.amount ?? info.rules?.min ?? 1);
  const baseline = useMemo(() => entries.filter((entry) => entry.lineId !== editLine?.lineId).map((entry) => createCartLine(entry.category, entry.key, entry.amount, entry.path)), [entries, editLine?.lineId]);
  const line = createCartLine(category?.id, item?.key, amount, path);

  const capacity = useMemo(() => {
    if (!item || !category || info.error) return { max: 0, error: info.error || 'Chưa chọn vật phẩm' };
    try {
      const minimum = createCartLine(category.id, item.key, info.rules.min, path);
      const initial = resolveCart(putInCart(baseline, minimum, tabs, maxQuantity, now), tabs, maxQuantity, now);
      const current = initial.find((entry) => entry.lineId === cartLineId(minimum));
      return { max: current ? lineMaximum(current, initial) : 0, error: '' };
    } catch (error) {
      return { max: 0, error: error.message };
    };
  }, [item, category, path, baseline, tabs, maxQuantity, now, info.error, info.rules?.min]);

  let error = capacity.error;
  let next = null;
  let total = 0;
  const max = capacity.max;
  if (!error) {
    try {
      if (!validAmount(amount, { ...info.rules, max })) throw new Error('Số lượng không hợp lệ');
      next = putInCart(baseline, line, tabs, maxQuantity, now);
      total = cartTotal(resolveCart(next, tabs, maxQuantity, now));
    } catch (failure) {
      error = failure.message;
    };
  };

  const display = effectiveDisplay(selected.length ? selected : item ? [item] : []);
  const rules = info.rules;
  const unavailable = status.kind !== 'available';
  const owned = status.kind === 'owned';
  const target = rules?.mode === 'target';
  const delta = rules && validAmount(amount, { ...rules, max }) ? purchasedQuantity(rules, amount) : null;
  const subtotal = delta == null ? null : subtotalFor(info, amount);
  const priceUnit = priceUnitLabel(rules, display.unit);
  const conditions = selected.flatMap((node) => Array.isArray(node.conditions) ? node.conditions.filter((condition) => condition && (condition.met !== true || (typeof condition.name === 'string' ? condition.name.trim() : ''))) : []);
  const validBalance = Number.isSafeInteger(user?.coins) && user.coins >= 0;
  const shortage = validBalance && next ? Math.max(0, total - user.coins) : 0;
  let buttonLabel = existing || editLine ? 'Cập nhật giỏ' : 'Thêm vào giỏ';
  let BuyIcon = IconShoppingCart;
  if (error) BuyIcon = IconLock;
  if (owned) BuyIcon = IconCheck;
  if (unavailable) buttonLabel = status.label;

  const changePath = (nextPath) => {
    const candidate = paths.find((nodes) => idFor(pathKeys(nodes).slice(1)) === idFor(nextPath)) || [];
    const old = entries.find((entry) => entry.category === category.id && entry.key === item.key && idFor(entry.path) === idFor(nextPath));
    setPath(nextPath);
    setAmount(old?.amount ?? inspectPath(candidate, maxQuantity, now).rules?.min ?? 1);
  };

  const add = () => {
    if (ready && next && !error) onAdd(line, editLine?.lineId ?? null);
  };

  return (
    <Dialog open={!!item} title={editLine ? 'Sửa vật phẩm trong giỏ' : 'Chi tiết vật phẩm'} onClose={onClose}>
      {item && (
        <div className='space-y-4'>
          <div className='flex items-start gap-3'>
            <Tile p={display.key ? display : item} size='lg' />
            <div className='min-w-0 flex-1'>
              <p className='text-[11px] text-mute'>{category?.name}</p>
              <h3 className='wrap-break-word text-base font-extrabold'>{item.name || item.key}</h3>
              <p className='break-all text-[10px] text-mute'>{item.key}</p>
              {ownedLabel(item) && <p className='mt-1 text-xs text-mute'>{ownedLabel(item)}{typeof item.owned === 'number' && item.unit ? ` ${item.unit}` : ''}</p>}
              {display.description && <p className='mt-2 break-words text-xs text-mute'>{display.description}</p>}
            </div>
          </div>
          {hasOptions(item) && <ShopNodeSelector node={item} path={path} onChange={changePath} accountLimit={maxQuantity} now={now} />}
          {selected.length > 1 && <p className='break-words text-xs text-mute'>{selected.slice(1).map((node) => node.name || node.key).join(' · ')}</p>}
          {conditions.length > 0 && (
            <div className='space-y-2 rounded-xl border border-line bg-bg p-3'>
              <p className='text-xs font-bold'>Điều kiện mua</p>
              {conditions.map((condition, index) => (
                <p key={index} className='flex items-start gap-2 text-[11px]'>
                  {condition.met === true ? <IconCheck size={15} className='shrink-0 text-ok' /> : <IconX size={15} className='shrink-0 text-bad' />}
                  <span className='min-w-0 break-words'>{(typeof condition.name === 'string' ? condition.name.trim() : '') || 'Chưa đáp ứng điều kiện mua'}</span>
                </p>
              ))}
            </div>
          )}
          {selected.filter((node) => node.startTime != null || node.endTime != null).map((node, index) => (
            <div key={index} className='text-[11px] text-mute'>
              {node.name || node.key}
              {node.startTime != null && ` · Từ ${new Date(node.startTime).toLocaleString('vi-VN')}`}
              {node.endTime != null && ` · Đến ${new Date(node.endTime).toLocaleString('vi-VN')}`}
            </div>
          ))}
          {target && (
            <div className='space-y-1 rounded-lg border border-line bg-bg p-3 text-xs'>
              <p className='font-bold'>Đặt giá trị đích</p>
              <p className='text-mute'>Hiện tại: {formatNumber(rules.current)}{display.unit ? ` ${display.unit}` : ''}</p>
              <p>Giá trị sau mua: {formatNumber(amount)} · Tăng thêm: {delta == null ? '—' : formatNumber(delta)}{display.unit ? ` ${display.unit}` : ''}</p>
            </div>
          )}
          {rules?.quantity && max >= rules.min && (
            <QuantityPicker
              label={target ? 'Giá trị đích' : 'Số lượng cộng thêm'}
              value={amount}
              min={rules.min}
              step={rules.step}
              max={max}
              unit={display.unit}
              onChange={(value) => setAmount(clampCartQuantity(value, max, rules.min, rules.step))}
              onEnter={add}
            />
          )}
          {selected.some((node) => node.limit != null) && <p className='text-[11px] text-mute'>Giới hạn mua: {formatNumber(Math.min(...selected.map((node) => node.limit ?? Infinity)))}</p>}
          {error && <p role={owned ? 'status' : 'alert'} className={`rounded-lg border p-3 text-xs ${owned ? 'border-ok/30 bg-ok/10 text-ok' : 'border-bad/40 bg-bad/10 text-bad'}`}>{unavailable ? status.message : error}</p>}
          {!ready && <p role='status' className='text-xs text-mute'>Chờ dữ liệu cửa hàng cập nhật trước khi thêm.</p>}
          <div className='space-y-2 rounded-xl border border-line bg-bg p-3'>
            <div className='flex items-center justify-between gap-2 text-xs'>
              <span className='min-w-0 break-words'>Đơn giá{priceUnit ? ` / ${priceUnit}` : ''}</span>
              <span className='flex items-center gap-1 font-bold text-coin'><Coin size={14} />{info.price == null ? '—' : formatNumber(info.price)}</span>
            </div>
            <div className='flex items-center justify-between gap-2 border-t border-line pt-2'>
              <span className='text-xs font-bold'>Thành tiền</span>
              <span className='flex items-center gap-1 text-lg font-extrabold text-coin'><Coin size={18} />{subtotal == null ? '—' : formatNumber(subtotal)}</span>
            </div>
          </div>
          {shortage > 0 && <Button variant='ghost' className='w-full' onClick={onTopUp}>Thiếu {formatNumber(shortage)} xu · Mua xu</Button>}
          <div className={`grid gap-2 ${existing || editLine ? 'sm:grid-cols-2' : ''}`}>
            {(existing || editLine) && <Button variant='ghost' className='text-bad!' onClick={() => { onRemove((editLine || existing).lineId); onClose(); }}><IconTrash size={15} /> Xóa khỏi giỏ</Button>}
            <Button disabled={!ready || !next || !!error} onClick={add}><BuyIcon size={16} />{buttonLabel}</Button>
          </div>
        </div>
      )}
    </Dialog>
  );
};

export default function BuyDialog(props) {
  if (!props.editLine && hasFixedMultipleOptions(props.item)) {
    return <FixedOptionsDialog {...props} />;
  };

  return <SingleOptionDialog {...props} />;
};
