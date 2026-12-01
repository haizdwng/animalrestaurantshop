import { useRef } from 'react';
import { IconSearch, IconX } from '@tabler/icons-react';

export default function SearchInput({ value, onChange, placeholder = 'Tìm kiếm…', label = 'Tìm kiếm', className = '', disabled = false }) {
  const input = useRef(null);
  const clear = () => {
    onChange('');
    input.current?.focus({ preventScroll: true });
  };
  return (
    <div className={`ui-control flex h-11 min-w-0 items-center gap-2 px-3 ${className}`}>
      <IconSearch size={17} className='shrink-0 text-mute' />
      <input
        ref={input}
        type='search'
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value) {
            event.stopPropagation();
            clear();
          };
        }}
        placeholder={placeholder}
        disabled={disabled}
        className='w-0 min-w-0 flex-1 appearance-none bg-transparent text-sm outline-none placeholder:text-mute/70 [&::-webkit-search-cancel-button]:hidden'
      />
      {value && (
        <button type='button' aria-label='Xóa nội dung tìm kiếm' title='Xóa tìm kiếm' disabled={disabled} onClick={clear} className='grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-mute hover:bg-raise hover:text-fg'>
          <IconX size={16} />
        </button>
      )}
    </div>
  );
};
