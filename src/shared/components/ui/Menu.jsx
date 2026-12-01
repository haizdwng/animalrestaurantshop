import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconDotsVertical } from '@tabler/icons-react';
import useRequestPending from '@/shared/hooks/useRequestPending';
import { getPendingRequestCount } from '@/shared/library/api/client';

export default function Menu({ items = [], label = 'Tùy chọn', disabled = false }) {
  const button = useRef(null);
  const menu = useRef(null);
  const menuId = useId();
  const [position, setPosition] = useState(null);
  const requestPending = useRequestPending();
  const shown = items.filter((item) => !item.hidden);
  const open = Boolean(position);

  const close = (restoreFocus = false) => {
    setPosition(null);
    if (restoreFocus) button.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) return;
    const enabled = () => [...(menu.current?.querySelectorAll('button:not([disabled])') || [])];
    enabled()[0]?.focus({ preventScroll: true });

    const outside = (event) => {
      if (!menu.current?.contains(event.target) && !button.current?.contains(event.target)) close();
    };
    const scroll = (event) => {
      if (!menu.current?.contains(event.target)) close();
    };
    const resize = () => close();
    const keyboard = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        close(true);
        return;
      };
      if (event.key === 'Tab') {
        close(true);
        return;
      };
      const actions = enabled();
      if (!actions.length) return;
      const index = actions.indexOf(document.activeElement);
      let next;
      if (event.key === 'ArrowDown') next = (index + 1) % actions.length;
      else if (event.key === 'ArrowUp') next = (index - 1 + actions.length) % actions.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = actions.length - 1;
      else return;
      event.preventDefault();
      actions[next]?.focus({ preventScroll: true });
    };

    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', keyboard, true);
    window.addEventListener('scroll', scroll, true);
    window.addEventListener('resize', resize);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('keydown', keyboard, true);
      window.removeEventListener('scroll', scroll, true);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  useEffect(() => {
    if (disabled || !shown.length) setPosition(null);
  }, [disabled, shown.length]);

  const toggle = () => {
    if (disabled || !shown.length || !button.current) return;
    if (open) return close(true);
    const rect = button.current.getBoundingClientRect();
    const width = Math.min(240, window.innerWidth - 24);
    const height = Math.min(window.innerHeight - 24, shown.length * 44 + 12);
    const top = rect.bottom + height + 8 < window.innerHeight ? rect.bottom + 6 : Math.max(12, rect.top - height - 6);
    const left = Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12));
    setPosition({ top, left, width, maxHeight: Math.min(height, window.innerHeight - top - 12) });
  };

  if (!shown.length) return null;
  return (
    <>
      <button
        ref={button}
        type='button'
        onClick={toggle}
        disabled={disabled}
        aria-label={label}
        aria-haspopup='menu'
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className={`grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-mute hover:bg-raise hover:text-fg focus-visible:outline-2 focus-visible:outline-lime disabled:opacity-50 ${open ? 'bg-raise text-fg' : ''}`}
      >
        <IconDotsVertical size={19} />
      </button>
      {open && createPortal(
        <div id={menuId} ref={menu} role='menu' aria-label={label} data-floating-menu='' style={position} className='fixed z-[90] overflow-auto overscroll-contain rounded-xl border border-line bg-panel p-1.5 shadow-(--ui-shadow) animate-pop'>
          {shown.map(({ id, label: itemLabel, Icon, onClick, danger, disabled: itemDisabled, requestAction = false }, index) => (
            <button
              key={id ?? index}
              type='button'
              role='menuitem'
              disabled={itemDisabled || (requestAction && requestPending)}
              data-request-action={requestAction ? '' : undefined}
              className={`flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 text-left text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-45 ${danger ? 'text-bad hover:bg-bad/10' : 'text-fg hover:bg-raise'}`}
              onClick={() => {
                if (requestAction && getPendingRequestCount() > 0) return;
                close(true);
                onClick?.();
              }}
            >
              {Icon && <Icon size={16} className='shrink-0' />}
              <span className='min-w-0 wrap-break-word'>{itemLabel}</span>
            </button>
          ))}
        </div>, document.body
      )}
    </>
  );
};
