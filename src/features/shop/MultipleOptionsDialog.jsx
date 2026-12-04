import { useMemo, useState } from 'react';
import { IconShoppingCart } from '@tabler/icons-react';
import { Button, Coin, Dialog, SearchInput } from '@/shared/components/ui';
import { formatNumber } from '@/shared/library/format';
import { searchText } from '@/features/shop/shopUtilities';
import {
  cartLineId,
  cartTotal,
  createCartLine,
  inspectPath,
  effectiveDisplay,
  planCategoryCart,
  lineMaximum,
  nodeOptions,
  ownedLabel,
  pathPurchaseStatus,
  putManyInCart,
  resolveCart,
  subtotalFor,
  validAmount,
  priceUnitLabel,
  purchasedQuantity
} from '@/features/shop/cartUtils';
import PurchaseConditions from '@/features/shop/PurchaseConditions';
import Tile from '@/features/shop/Tile';
import QuantityPicker from '@/features/shop/QuantityPicker';
import usePaginatedData from '@/shared/hooks/usePaginatedData';

export default function MultipleOptionsDialog({ item, category, tabs, user, entries = [], maxQuantity = 100,
  now = Date.now(), ready = true, onAdd, onClose, onTopUp }) {
  const [selected, setSelected] = useState(() => new Map());
  const [query, setQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [bulkError, setBulkError] = useState('');
  const baseline = useMemo(() => entries.map((entry) => createCartLine(entry.category, entry.key, entry.amount, entry.path)), [entries]);
  const existing = useMemo(() => new Map(entries.map(entry => [entry.lineId, entry])), [entries]);

  const options = useMemo(() => nodeOptions(item).map((child) => {
    const path = [item, child];
    const info = inspectPath(path, maxQuantity, now);
    const status = pathPurchaseStatus(path, maxQuantity, now, info);
    const line = createCartLine(category?.id, item.key, info.rules?.min ?? 1, [child.key]);
    const current = existing.get(cartLineId(line));
    const inCart = Boolean(current);

    return {
      child,
      info,
      line,
      status,
      inCart,
      current,
      display: effectiveDisplay(path),
      available: status.kind === 'available',
      price: info.error ? null : subtotalFor(info, line.amount)
    };
  }), [item, category?.id, existing, maxQuantity, now]);

  const needle = searchText(query);
  const visible = options.filter(({ child, available }) => (!onlyAvailable || available)
    && searchText(`${child.name || ''} ${child.key}`).includes(needle));
  const { rows: optionRows, pager: optionPager } = usePaginatedData(visible, JSON.stringify([item.key, needle, onlyAvailable]));
  const selectable = visible.filter((option) => option.available);
  const chosen = options.filter((option) => option.available && selected.has(option.child.key));
  const lines = chosen.map(({ child, line }) => ({ ...line, amount: selected.get(child.key) }));
  const selectedTotal = chosen.reduce((sum, { child, info }) => {
    const subtotal = subtotalFor(info, selected.get(child.key));
    return subtotal == null ? NaN : sum + subtotal;
  }, 0);

  const preview = useMemo(() => {
    if (!lines.length) return { total: entries.some(entry => entry.invalid) ? null : cartTotal(entries), error: '' };

    try {
      const next = putManyInCart(baseline, lines, tabs, maxQuantity, now);
      const resolved = resolveCart(next, tabs, maxQuantity, now);
      const total = cartTotal(resolved);
      if (!Number.isSafeInteger(total)) throw new Error('Tổng tiền không hợp lệ');
      return { total: resolved.some(entry => entry.invalid) ? null : total, entries: resolved, error: '', hasInvalid: resolved.some(entry => entry.invalid) };
    } catch (error) {
      return { total: null, error: error.message };
    };
  }, [baseline, selected, options, tabs, maxQuantity, now, entries]);

  const toggle = (option) => {
    setBulkError('');
    setSelected((previous) => {
      const next = new Map(previous);
      const key = option.child.key;
      if (next.has(key)) next.delete(key);
      else if (option.available) next.set(key, option.current?.amount ?? option.line.amount);
      return next;
    });
  };

  const selectMaximum = () => {
    setBulkError('');
    try {
      const outside = lines.filter(line => !selectable.some(option => cartLineId(option.line) === cartLineId(line)));
      const base = outside.length ? putManyInCart(baseline, outside, tabs, maxQuantity, now) : baseline;
      const scoped = { ...item, options: selectable.map(option => option.child) };
      const plan = planCategoryCart(base, category.id, [scoped], tabs, maxQuantity, now);
      const amounts = new Map(plan.cart.map(line => [cartLineId(line), line.amount]));
      setSelected(previous => {
        const next = new Map(previous);
        for (const option of selectable) {
          const amount = amounts.get(cartLineId(option.line));
          if (amount != null) next.set(option.child.key, amount);
        };
        return next;
      });
      if (plan.skipped) setBulkError(`Bỏ qua ${plan.skipped} lựa chọn do giới hạn hoặc trùng action.`);
    } catch (error) {
      setBulkError(error.message);
    };
  };

  const changeAmount = (key, value, rules) => {
    setBulkError('');
    if (!validAmount(value, rules)) return;
    setSelected((previous) => {
      if (!previous.has(key)) return previous;
      const next = new Map(previous);
      next.set(key, value);
      return next;
    });
  };

  const validBalance = Number.isSafeInteger(user?.coins) && user.coins >= 0;
  const shortage = validBalance && preview.total != null ? Math.max(0, preview.total - user.coins) : 0;
  const canAdd = ready && chosen.length > 0 && !preview.error && Number.isSafeInteger(selectedTotal);
  const blockedSelections = selected.size - chosen.length;

  const footer = (
    <div className='space-y-2'>
      <div className='flex flex-wrap items-center justify-between gap-2 text-xs'>
        <span>Đã chọn <strong>{formatNumber(chosen.length)}</strong> lựa chọn</span>
        <Button variant='quiet' size='sm' disabled={!selected.size} onClick={() => { setSelected(new Map()); setBulkError(''); }}>Bỏ chọn tất cả</Button>
      </div>
      <div className='flex items-center justify-between gap-2 text-xs'>
        <span className='text-mute'>Giá các dòng đã chọn</span>
        <span className='flex items-center gap-1 font-bold text-coin'><Coin size={16} />{Number.isSafeInteger(selectedTotal) ? formatNumber(selectedTotal) : '—'} xu</span>
      </div>
      {preview.total != null && <p className='text-[11px] text-mute'>Tổng giỏ sau cập nhật: {formatNumber(preview.total)} xu</p>}
      {blockedSelections > 0 && <p role='status' className='text-[11px] text-bad'>{blockedSelections} lựa chọn không còn khả dụng; chỉ lưu các lựa chọn hợp lệ.</p>}
      {preview.hasInvalid && <p role='status' className='text-[11px] text-mute'>Giỏ còn dòng không hợp lệ; tổng thanh toán sẽ được xác nhận sau khi sửa.</p>}
      {preview.error && <p role='alert' className='text-[11px] text-bad wrap-break-word'>{preview.error}</p>}
      {!ready && <p role='status' className='text-[11px] text-mute'>Chờ cửa hàng cập nhật.</p>}
      {shortage > 0 && <Button variant='quiet' size='sm' className='w-full text-coin!' onClick={onTopUp}>Thiếu {formatNumber(shortage)} xu · Mua xu</Button>}
      <Button className='w-full' disabled={!canAdd} onClick={() => onAdd(lines)}><IconShoppingCart size={16} /> {chosen.some(option => option.inCart) ? 'Cập nhật' : 'Thêm'} {formatNumber(chosen.length)} lựa chọn vào giỏ</Button>
    </div>
  );

  return (
    <Dialog open={Boolean(item)} title={`Chọn · ${item.name || item.key}`} onClose={onClose} size='lg' footer={footer}>
      <div className='space-y-4'>
        <div className='flex min-w-0 items-start gap-3'>
          <Tile p={item} size='lg' />
          <div className='min-w-0 flex-1'>
            <p className='text-[11px] text-mute'>{category?.name}</p>
            <h3 className='wrap-break-word text-base font-extrabold'>{item.name || item.key}</h3>
            <p className='mt-1 text-xs text-mute'>{options.length} lựa chọn · {options.filter((option) => option.available).length} có thể thêm</p>
          </div>
        </div>
        <div className='space-y-2'>
          <SearchInput
            label='Tìm lựa chọn'
            placeholder='Tìm theo tên hoặc mã…'
            value={query}
            onChange={setQuery}
          />
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <label className='flex cursor-pointer items-center gap-2 text-xs text-mute'>
              <input type='checkbox' checked={onlyAvailable} onChange={(event) => setOnlyAvailable(event.target.checked)} className='size-4 accent-lime' />
              Chỉ hiện lựa chọn có thể thêm
            </label>
            <Button variant='ghost' size='sm' disabled={!selectable.length} onClick={selectMaximum}>Chọn tất cả kết quả (tối đa)</Button>
          </div>
        </div>
        {bulkError && <p role='status' className='text-xs text-coin'>{bulkError}</p>}
        <div className='grid gap-2 rounded-lg md:grid-cols-2'>
          {optionRows.map((option) => {
            const { child, status, inCart, available, price, info, current, display } = option;
            const checked = available && selected.has(child.key);
            const owned = ownedLabel(child);
            const rules = info.rules;
            const amount = checked ? selected.get(child.key) : current?.amount ?? option.line.amount;
            const subtotal = checked ? subtotalFor(info, amount) : price;
            const unit = priceUnitLabel(rules, display.unit);
            const draftEntry = preview.entries?.find(entry => entry.lineId === cartLineId(option.line));
            const max = draftEntry ? lineMaximum(draftEntry, preview.entries) : rules?.max;
            return (
              <div
                key={child.key}
                className={`min-w-0 space-y-2 rounded-lg border p-3 ${checked ? 'border-lime bg-lime/10' : 'border-line bg-bg'}`}
              >
                <label title={status.message} className={`flex min-w-0 items-start gap-2 ${available ? 'cursor-pointer' : ''}`}>
                  <input
                    type='checkbox'
                    checked={checked}
                    disabled={!available}
                    onChange={() => toggle(option)}
                    className='mt-1 size-4 shrink-0 accent-lime'
                  />
                  <Tile p={display} />
                  <span className='min-w-0 flex-1'>
                    <span className='block wrap-break-word text-xs font-bold'>{child.name || child.key}</span>
                    {owned && !(status.kind === 'owned' && child.owned === true) && (
                      <span className='mt-1 block wrap-break-word text-[11px] text-mute'>{owned}{typeof child.owned === 'number' && child.unit ? ` ${child.unit}` : ''}</span>
                    )}
                    {inCart && <span className='mt-1 block text-[11px] text-lime'>Trong giỏ: {formatNumber(current.amount)}</span>}
                    {status.kind !== 'available' && (
                      <span className={`mt-1 block text-[11px] ${status.kind === 'owned' ? 'text-ok' : 'text-mute'}`}>
                        {status.label}
                      </span>
                    )}
                    {display.price != null && <span className='mt-1 flex flex-wrap items-center gap-1 text-[11px] text-coin'><Coin size={13} />{formatNumber(display.price)} xu{unit ? ` / ${unit}` : ''}</span>}
                  </span>
                </label>
                <PurchaseConditions path={[item, child]} onlyUnmet compact />
                {(item.conditions?.some(c => c.met === true && c.name) || child.conditions?.some(c => c.met === true && c.name)) && <details className='text-[11px] text-mute'><summary className='cursor-pointer'>Xem toàn bộ điều kiện</summary><div className='mt-2'><PurchaseConditions path={[item, child]} compact /></div></details>}
                {status.kind !== 'available' && status.kind !== 'conditions' && status.kind !== 'owned' && <p className='text-[11px] text-mute wrap-break-word'>{status.message}</p>}
                {checked && rules?.quantity && (
                  <div className='space-y-1.5'>
                    <p className='text-[11px] text-mute'>{rules.mode === 'target' ? 'Giá trị đích' : 'Số lượng cộng thêm'} · {formatNumber(rules.min)}–{formatNumber(max)} · Bước {formatNumber(rules.step)}</p>
                    <QuantityPicker
                      compact
                      label={`${child.name || child.key} — ${rules.mode === 'target' ? 'giá trị đích' : 'số lượng'}`}
                      value={amount}
                      min={rules.min}
                      max={max}
                      step={rules.step}
                      unit={info.display?.unit}
                      onChange={(value) => changeAmount(child.key, value, { ...rules, max })}
                    />
                    {rules.mode === 'target' && <p className='text-[11px] text-mute'>Tăng thêm: {formatNumber(purchasedQuantity(rules, amount))}</p>}
                  </div>
                )}
                {checked && <p className='text-right text-xs font-bold text-coin'>Thành tiền: {subtotal == null ? '—' : formatNumber(subtotal)} xu</p>}
              </div>
            );
          })}
          {!visible.length && <p className='p-4 text-center text-xs text-mute sm:col-span-2'>Không có lựa chọn phù hợp.</p>}
        </div>
        {visible.length > 10 && optionPager}
      </div>
    </Dialog>
  );
};
