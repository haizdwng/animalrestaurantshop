import { IconAlertTriangle, IconCheck, IconPencil, IconShoppingCart, IconTrash, IconX } from '@tabler/icons-react';
import { formatNumber } from '@/shared/library/format';
import { Button, Coin, Dialog } from '@/shared/components/ui';
import usePaginatedData from '@/shared/hooks/usePaginatedData';
import Tile from '@/features/shop/Tile';
import QuantityPicker from '@/features/shop/QuantityPicker';
import { cartCount, cartTotal, lineMaximum, priceUnitLabel, cartPayload } from '@/features/shop/cartUtils';

export default function CartDialog({
  open, entries, coins, ready, buying, uncertain = false, onReconcile,
  requestPending = false, accountLimit = 100, tabs = [], onClose, onQuantity, onEdit,
  onRemove, onClear, onBuy, onTopUp
}) {
  const { rows, pager } = usePaginatedData(entries, open);
  const total = cartTotal(entries);
  const validBalance = Number.isSafeInteger(coins) && coins >= 0;
  const shortage = validBalance ? Math.max(0, total - coins) : null;
  const invalid = entries.filter((entry) => entry.invalid);
  const payload = cartPayload(entries);
  const overLimit = payload.length > 5000 || new TextEncoder().encode(JSON.stringify({ items: payload })).byteLength > 1024 * 1024;
  const canBuy = entries.length > 0 && ready && !buying && !requestPending && !uncertain
    && invalid.length === 0 && validBalance && shortage === 0
    && Number.isSafeInteger(total) && entries.length <= 5000 && !overLimit;

  const footer = entries.length > 0 ? (
    <div className='space-y-2'>
      <dl className='space-y-2 rounded-lg bg-bg p-2.5 text-xs'>
        <div className='flex items-center justify-between gap-2 text-mute'><dt>Số dư hiện tại</dt><dd>{formatNumber(coins)}</dd></div>
        <div className='flex items-center justify-between gap-2 text-mute'><dt>Sau khi mua</dt><dd className={shortage > 0 ? 'text-bad' : ''}>{!validBalance || invalid.length || !ready ? '—' : shortage ? `Thiếu ${formatNumber(shortage)}` : formatNumber(coins - total)}</dd></div>
        <div className='flex items-center justify-between gap-2 border-t border-line pt-2.5'>
          <dt className='font-extrabold'>Tổng thanh toán</dt>
          <dd className='flex items-center gap-1 text-lg font-extrabold text-coin'><Coin size={18} />{invalid.length || !ready ? '—' : formatNumber(total)}</dd>
        </div>
      </dl>
      {invalid.length > 0 && <p className='flex items-start gap-2 text-[11px] text-bad'><IconAlertTriangle size={16} className='shrink-0' />{invalid.length} dòng không hợp lệ. Hãy chỉnh sửa hoặc xóa trước khi mua.</p>}
      {overLimit && <p role='alert' className='text-[11px] text-bad'>Đơn hàng vượt 5.000 action hoặc 1 MiB. Hãy chia nhỏ giỏ hàng.</p>}
      {!ready && !buying && <p role='status' className='text-[11px] text-mute'>Chưa thể thanh toán. Chờ dữ liệu cửa hàng được xác nhận.</p>}
      {!validBalance && <p className='text-xs text-mute'>Chưa xác nhận được số dư tài khoản.</p>}
      {shortage > 0 && ready && !invalid.length && <Button variant='ghost' disabled={buying} onClick={onTopUp} className='w-full text-coin!'>Thiếu {formatNumber(shortage)} xu · Mua thêm</Button>}
      <Button requestAction className='w-full' loading={buying} disabled={!canBuy} onClick={onBuy}><IconShoppingCart size={17} /> Mua tất cả · {formatNumber(entries.length)} dòng</Button>
    </div>
  ) : null;

  return (
    <Dialog open={open} title='Giỏ hàng' onClose={onClose} size='lg' footer={footer}>
      <div className='space-y-3'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <p className='text-[11px] text-mute'>{formatNumber(entries.length)} dòng · {formatNumber(cartCount(entries))} vật phẩm</p>
          {entries.length > 0 && <Button variant='quiet' size='sm' disabled={buying} onClick={onClear} className='text-bad!'><IconTrash size={14} /> Xóa tất cả</Button>}
        </div>
        {buying && <p role='status' className='rounded-lg bg-bg p-3 text-xs text-mute'>Đang xử lý đơn hàng. Bạn có thể đóng cửa sổ và xem trang khác.</p>}
        {uncertain && (
          <div role='alert' className='space-y-2 rounded-xl border border-coin/30 bg-coin/10 p-3 text-xs'>
            <p className='font-bold text-coin'>Chưa xác nhận được kết quả mua</p>
            <p>Không gửi lại đơn trước khi kiểm tra vật phẩm trong game và số dư. Tải dữ liệu mới để đối chiếu.</p>
            <Button requestAction variant='ghost' size='sm' disabled={buying} onClick={onReconcile}>Đã đối chiếu · Tải lại</Button>
          </div>
        )}
        {!entries.length ? (
          <div className='flex flex-col items-center gap-2 rounded-xl border border-dashed border-line py-8 text-center text-xs text-mute'><IconShoppingCart size={30} stroke={1.5} /> Chưa có vật phẩm nào trong giỏ.</div>
        ) : (
          <ul className='space-y-2'>
            {rows.map((entry) => {
              const max = lineMaximum(entry, entries, accountLimit);
              const owned = entry.purchaseStatus?.kind === 'owned';
              const InvalidIcon = owned ? IconCheck : IconAlertTriangle;
              return (
                <li key={entry.lineId} className={`rounded-xl border bg-bg p-3 ${owned ? 'border-ok/30' : entry.invalid ? 'border-bad/40' : 'border-line'}`}>
                  <div className='flex items-start gap-3'>
                    <Tile p={entry.display || entry.node} />
                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-[10px] text-mute'>{tabs?.find(tab => tab.id === entry.category)?.name || entry.category}</p>
                      <p className='break-words text-xs font-bold'>{entry.node?.name || entry.key}</p>
                      {entry.rules?.mode === 'target' && <p className='mt-1 text-[11px] text-mute'>Hiện tại {formatNumber(entry.rules.current)} → {formatNumber(entry.amount)} · +{formatNumber(entry.purchased)}{entry.display?.unit ? ` ${entry.display.unit}` : ''}</p>}
                      {entry.labels.length > 0 && <p className='mt-1 break-words text-[11px] text-mute'>{entry.labels.join(' · ')}</p>}
                      <p className='mt-1 flex flex-wrap items-center gap-1 text-[11px] text-coin'>
                        <Coin size={13} />
                        {entry.rules ? formatNumber(entry.unitPrice) : '—'} xu
                        {entry.rules && <span className='text-mute'>/ {priceUnitLabel(entry.rules, entry.display?.unit)}</span>}
                      </p>
                    </div>
                    <button
                      type='button'
                      aria-label={`Xóa ${entry.node?.name || entry.key} khỏi giỏ`}
                      disabled={buying}
                      onClick={() => onRemove(entry.lineId)}
                      className='grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-mute hover:bg-bad/10 hover:text-bad disabled:opacity-50'
                    >
                      <IconX size={16} />
                    </button>
                  </div>
                  <div className='mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3'>
                    <div className='flex min-w-0 flex-wrap items-center gap-2'>
                      <Button variant='ghost' size='sm' disabled={buying || !entry.node} onClick={() => onEdit(entry)}><IconPencil size={15} /> Sửa</Button>
                      {entry.rules?.quantity && (
                        <div className='w-44 max-w-full'>
                          <QuantityPicker
                            compact
                            label={entry.rules.mode === 'target' ? 'Giá trị đích' : 'Số lượng cộng thêm'}
                            value={entry.amount}
                            min={entry.rules.min}
                            step={entry.rules.step}
                            max={max}
                            disabled={buying || !ready || max < entry.rules.min}
                            onChange={(amount) => onQuantity(entry.lineId, amount)}
                          />
                        </div>
                      )}
                    </div>
                    <span className='flex items-center gap-1 text-xs font-bold text-coin tabular-nums'><Coin size={14} />{entry.invalid ? '—' : formatNumber(entry.subtotal)}</span>
                  </div>
                  {entry.invalid && (
                    <p role={owned ? 'status' : 'alert'} className={`mt-2 flex items-start gap-1.5 text-[11px] ${owned ? 'text-ok' : 'text-bad'}`}>
                      <InvalidIcon size={14} className='shrink-0' />{entry.purchaseStatus?.message ?? entry.invalid}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {pager}
      </div>
    </Dialog>
  );
};
