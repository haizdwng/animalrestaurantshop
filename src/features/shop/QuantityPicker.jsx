import { useEffect, useState } from 'react';
import { IconMinus, IconPlus } from '@tabler/icons-react';
import { clampCartQuantity, validAmount } from '@/features/shop/cartUtils';

export default function QuantityPicker({ value, label = 'Số lượng', min = 1, step = 1, max, unit, disabled = false, onChange, onEnter, compact = false }) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value, min, step, max]);
  const validRange = Number.isSafeInteger(min) && min > 0 && Number.isSafeInteger(max) && Number.isSafeInteger(step) && step > 0 && max >= min;
  const locked = disabled || !validRange;
  const rules = { min, step, max };
  const invalid = !locked && (draft.trim() === '' || !validAmount(Number(draft), rules));
  const change = (next) => {
    if (locked) return;
    const amount = clampCartQuantity(next, max, min, step);
    setDraft(String(amount));
    if (amount !== value) onChange(amount);
  };
  const restore = () => setDraft(String(value));
  const buttonClass = 'grid shrink-0 cursor-pointer place-items-center text-mute transition hover:bg-raise hover:text-fg disabled:cursor-not-allowed disabled:opacity-30';
  const format = (number) => Number.isFinite(number) ? number.toLocaleString('vi-VN') : '—';

  return (
    <div className='min-w-0'>
      {!compact && <p className='mb-1.5 text-[11px] font-medium text-mute'>{label}{unit ? ` (${unit})` : ''} · Tối thiểu {format(min)} · Bước {format(step)} · Tối đa {format(max)}</p>}
      <div className={`ui-quantity flex items-stretch overflow-hidden rounded-lg border bg-bg focus-within:border-lime ${invalid ? 'border-bad' : 'border-line'} ${compact ? 'h-10' : 'h-12'}`}>
        <button
          type='button'
          aria-label='Giảm số lượng'
          disabled={locked || value <= min}
          onClick={() => change(value - step)}
          className={`${buttonClass} ${compact ? 'w-10' : 'w-12'}`}
        ><IconMinus size={16} /></button>
        <input
          type='text'
          inputMode='numeric'
          aria-label={label}
          aria-invalid={invalid || undefined}
          value={draft}
          disabled={locked}
          onChange={(event) => {
            const text = event.target.value;
            if (!/^\d*$/.test(text)) return;
            setDraft(text);
            const amount = Number(text);
            if (text && validAmount(amount, rules)) onChange(amount);
          }}
          onBlur={() => {
            if (invalid) restore();
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation();
              restore();
            } else if (event.key === 'Enter') {
              event.preventDefault();
              if (!invalid && Number(draft) === value) onEnter?.();
              else restore();
            };
          }}
          className='min-w-0 w-0 flex-1 bg-transparent text-center text-sm font-bold tabular-nums outline-none'
        />
        <button
          type='button'
          aria-label='Tăng số lượng'
          disabled={locked || value >= max}
          onClick={() => change(value + step)}
          className={`${buttonClass} ${compact ? 'w-10' : 'w-12'}`}
        ><IconPlus size={16} /></button>
      </div>
      {compact && validRange && max > min && <div className='mt-1 flex items-center justify-between gap-2 text-[10px] text-mute'><span className='min-w-0 wrap-break-word'>Tối đa {format(max)}{unit ? ` ${unit}` : ''}</span><button type='button' disabled={locked || value === max} onClick={() => change(max)} className='min-h-7 shrink-0 rounded-md border border-line bg-raise px-2 font-bold text-fg hover:border-lime disabled:opacity-40'>Tối đa</button></div>}
      {invalid && <p role='status' className='mt-1 text-[10px] text-bad'>Nhập đúng mốc số lượng hợp lệ.</p>}
      {!compact && validRange && max > min && (max - min) / step <= 1000 && (
        <input
          type='range'
          aria-label={`${label} — thanh trượt`}
          min={min}
          max={max}
          step={step}
          value={clampCartQuantity(value, max, min, step)}
          disabled={locked}
          onChange={(event) => change(event.target.value)}
          aria-valuetext={`${value}${unit ? ` ${unit}` : ''}`}
          className='mt-3 w-full cursor-pointer accent-lime'
        />
      )}
      {!compact && validRange && max > min && (
        <div className='mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4'>
          {[...new Set([min, Math.min(max, min + step), Math.min(max, min + 4 * step), max])].map((number) => (
            <button
              key={number}
              type='button'
              aria-pressed={value === number}
              disabled={locked}
              onClick={() => change(number)}
              className={`min-h-9 rounded-lg border px-1 text-[11px] font-bold tabular-nums ${value === number ? 'border-lime bg-lime text-bg' : 'border-line bg-raise text-mute'}`}
            >
              {format(number)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
