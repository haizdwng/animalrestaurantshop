import { useId, useState } from 'react';
import { IconEye, IconEyeOff } from '@tabler/icons-react';

export default function Field({ label, right, error, hint, className = '', type = 'text', inputClassName = '', ...props }) {
  const generatedId = useId();
  const id = props.id || `input-${generatedId}`;
  const [visible, setVisible] = useState(false);
  const password = type === 'password';
  const description = [props['aria-describedby'], hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`min-w-0 ${className}`}>
      {(label || hint) && (
        <div className='mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1'>
          {label && <label htmlFor={id} className='text-xs font-semibold text-fg'>{label}{props.required && <span aria-hidden='true' className='ml-1 text-lime'>*</span>}</label>}
          {hint && <span id={`${id}-hint`} className='min-w-0 wrap-break-word text-[11px] text-mute'>{hint}</span>}
        </div>
      )}
      <div className={`ui-control flex min-w-0 items-center ${error ? 'border-bad! focus-within:shadow-none' : ''}`} data-field-disabled={props.disabled || undefined} data-invalid={Boolean(error) || undefined}>
        <input
          {...props}
          id={id}
          name={props.name || id}
          type={password && visible ? 'text' : type}
          aria-invalid={Boolean(error) || props['aria-invalid'] || undefined}
          aria-describedby={description}
          className={`min-h-11 w-0 min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2.5 text-sm leading-snug outline-none placeholder:text-mute/60 ${inputClassName}`}
        />
        {password && (
          <button
            type='button'
            disabled={props.disabled}
            onClick={() => setVisible((previous) => !previous)}
            aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            aria-pressed={visible}
            className='grid size-11 shrink-0 cursor-pointer place-items-center rounded-r-lg text-mute hover:bg-raise hover:text-fg disabled:opacity-50'
          >
            {visible ? <IconEyeOff size={17} /> : <IconEye size={17} />}
          </button>
        )}
        {right && <div className='flex max-w-[55%] min-w-0 shrink-0 items-center'>{right}</div>}
      </div>
      {error && <p role='alert' id={`${id}-error`} className='mt-1.5 wrap-break-word text-xs text-bad'>{error}</p>}
    </div>
  );
};
