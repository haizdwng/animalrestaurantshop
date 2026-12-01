import { useEffect, useState } from 'react';
import { IconMinus, IconPlus } from '@tabler/icons-react';
import { clampCartQuantity, validAmount } from '@/features/shop/cartUtils';

export default function QuantityPicker({
  value,
  label = 'Số lượng',
  min = 1,
  step = 1,
  max,
  unit,
  disabled = false,
  onChange,
  onEnter,
  compact = false
}) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value, min, step, max]);
  const validRange = Number.isSafeInteger(min) && Number.isSafeInteger(max) && Number.isSafeInteger(step) && step > 0 && max >= min;
  const locked = disabled || !validRange;
  const change = (next) => {
    if (!locked) {
      const n = clampCartQuantity(next, max, min, step);
      setDraft(String(n));
      onChange(n);
    }
  };
  const buttonClass = 'grid shrink-0 cursor-pointer place-items-center text-mute transition hover:bg-raise hover:text-fg disabled:cursor-not-allowed disabled:opacity-30';

  return (
    <div className='min-w-0'>
      {!compact
        && <p className='mb-1.5 text-[11px] font-medium text-mute'>{label}{unit ? ` (${unit})` : ''} · Tối thiểu {min.toLocaleString('vi-VN')} · Bước {step.toLocaleString('vi-VN')} · Tối đa {Number.isFinite(max) ? max.toLocaleString('vi-VN') : '—'}</p>}
      <div
        className={`flex items-stretch overflow-hidden rounded-lg border border-line bg-bg focus-within:border-lime ${compact ? 'h-9' : 'h-12'}`}
      >
        <button
          type='button'
          aria-label='Giảm số lượng'
          disabled={locked || value <= min}
          onClick={() => change(value - step)}
          className={`${buttonClass} ${compact ? 'w-9' : 'w-12'}`}
        >
          <IconMinus size={16} />
        </button>
        <input
          type='number'
          inputMode='numeric'
          min={min}
          max={max}
          step={step}
          aria-label={label}
          aria-invalid={draft !== '' && !validAmount(Number(draft), { min, step, max })}
          value={draft}
          disabled={locked}
          onChange={e => {
            setDraft(e.target.value);
            const n = Number(e.target.value);
            if (validAmount(n, {
              min,
              step,
              max
            })) onChange(n);
          }}
          onBlur={() => change(draft)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              if (validAmount(Number(draft), {
                min,
                step,
                max
              }) && Number(draft) === value) onEnter?.(); else change(draft);
            }
          }}
          className='min-w-0 w-0 flex-1 bg-transparent text-center text-sm font-bold tabular-nums outline-none'
        />
        <button
          type='button'
          aria-label='Tăng số lượng'
          disabled={locked || value >= max}
          onClick={() => change(value + step)}
          className={`${buttonClass} ${compact ? 'w-9' : 'w-12'}`}
        >
          <IconPlus size={16} />
        </button>
      </div>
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
          className='mt-3 w-full cursor-pointer accent-lime'
        />
      )}
      {!compact && validRange && max >= min
        && <div className='mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4'>
          {[...new Set([min, Math.min(max, min + step), Math.min(max, min + 4 * step), max])].map(n => (
            <button
              key={n}
              type='button'
              aria-pressed={value === n}
              disabled={locked}
              onClick={() => change(n)}
              className={`min-h-8 rounded-lg border px-1 text-[11px] font-bold tabular-nums ${value === n ? 'border-lime bg-lime text-bg' : 'border-line bg-raise text-mute'}`}
            >{n.toLocaleString('vi-VN')}</button>
          ))}
        </div>}
    </div>
  );
};
