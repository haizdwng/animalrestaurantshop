import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconX } from '@tabler/icons-react';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
const stack = [];
let originalOverflow = '';
let originalInert = false;
let root = null;

function syncLayers() {
  stack.forEach((entry, index) => {
    entry.setLevel(index);
    if (entry.layer) entry.layer.inert = index !== stack.length - 1;
  });
};

function focusables(panel) {
  return [...(panel?.querySelectorAll(FOCUSABLE) || [])].filter((element) => (
    element.getClientRects().length > 0 && !element.closest('[inert]') && element.tabIndex >= 0
  ));
};

export default function Dialog({ open, title, onClose, children, size = 'md', closeDisabled = false,
  fullHeight = false, bodyClassName = '', footer = null }) {
  const titleId = useId();
  const layer = useRef(null);
  const panel = useRef(null);
  const down = useRef(false);
  const [level, setLevel] = useState(0);
  const latest = useRef({ onClose, closeDisabled });
  latest.current = { onClose, closeDisabled };
  const sizes = { md: 'sm:max-w-lg', lg: 'sm:max-w-2xl', full: 'sm:max-w-5xl' };

  const close = () => {
    if (!latest.current.closeDisabled) latest.current.onClose?.();
  };

  useLayoutEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const entry = { layer: layer.current, panel: panel.current, setLevel };
    if (!stack.length) {
      originalOverflow = document.body.style.overflow;
      root = document.getElementById('root');
      originalInert = Boolean(root?.inert);
      if (root) root.inert = true;
      document.body.style.overflow = 'hidden';
    };
    stack.push(entry);
    syncLayers();
    if (!panel.current?.contains(document.activeElement)) panel.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.defaultPrevented || stack.at(-1) !== entry) return;
      const floating = entry.layer?.querySelector('[data-floating-menu]');
      if (floating && floating.contains(document.activeElement)) return;
      if (event.key === 'Escape') {
        // Let a nested editor/search control handle Escape before closing the modal.
        if (event.target.closest?.('.monaco-editor, .monaco-editor-overlaymessage')) return;
        event.preventDefault();
        close();
        return;
      };
      if (event.key !== 'Tab') return;
      const elements = focusables(entry.layer);
      if (!elements.length) {
        event.preventDefault();
        panel.current?.focus({ preventScroll: true });
        return;
      };
      const first = elements[0];
      const last = elements.at(-1);
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !elements.includes(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !elements.includes(active))) {
        event.preventDefault();
        first.focus();
      };
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const wasTop = stack.at(-1) === entry;
      const index = stack.indexOf(entry);
      if (index !== -1) stack.splice(index, 1);
      syncLayers();
      if (!stack.length) {
        document.body.style.overflow = originalOverflow;
        if (root) root.inert = originalInert;
        root = null;
      };
      if (!wasTop) return;
      const top = stack.at(-1)?.panel;
      if (previous instanceof HTMLElement && previous.isConnected && !previous.closest('[inert]') && (!top || top.contains(previous))) previous.focus({ preventScroll: true });
      else top?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => { down.current = false; }, [open]);

  if (!open) return null;
  const height = fullHeight ? 'h-dvh max-h-dvh sm:h-[min(94dvh,900px)]' : 'max-h-[calc(100dvh-env(safe-area-inset-top)-.75rem)] sm:max-h-[min(90dvh,52rem)]';
  const body = bodyClassName || 'space-y-4 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-5';
  return createPortal(
    <div
      ref={layer}
      data-dialog-layer=''
      className='ui-dialog-layer fixed inset-0 flex animate-fade items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-5'
      style={{ zIndex: 50 + level }}
      onPointerDown={(event) => { down.current = event.button === 0 && event.target === event.currentTarget; }}
      onPointerUp={(event) => {
        if (event.button === 0 && down.current && event.target === event.currentTarget) close();
        down.current = false;
      }}
      onPointerCancel={() => { down.current = false; }}
    >
      <section
        ref={panel}
        tabIndex={-1}
        role='dialog'
        aria-modal='true'
        aria-labelledby={titleId}
        className={`ui-dialog ui-card relative flex w-full min-w-0 animate-pop flex-col overflow-hidden rounded-b-none shadow-(--ui-shadow) outline-none sm:rounded-2xl ${height} ${sizes[size] || sizes.md}`}
      >
        {!fullHeight && <span aria-hidden='true' className='mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-line sm:hidden' />}
        <header className='flex shrink-0 items-center justify-between gap-3 border-b border-line/70 px-4 py-3 sm:px-5 sm:py-4'>
          <h2 id={titleId} className='min-w-0 flex-1 wrap-break-word text-base font-extrabold leading-tight'>{title || 'Thông tin'}</h2>
          <button
            type='button'
            disabled={closeDisabled}
            aria-label='Đóng cửa sổ'
            onClick={close}
            className='grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-mute hover:bg-raise hover:text-fg focus-visible:outline-2 focus-visible:outline-lime disabled:opacity-50'
          ><IconX size={19} /></button>
        </header>
        <div className={`ui-dialog-body min-h-0 min-w-0 ${fullHeight ? 'flex-1' : footer ? 'flex-auto' : ''} overflow-y-auto overscroll-contain ${body}`}>{children}</div>
        {footer && <footer className='ui-dialog-footer max-h-[50dvh] shrink-0 overflow-y-auto overscroll-contain border-t border-line bg-panel px-4 py-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:px-5'>{footer}</footer>}
      </section>
    </div>, document.body
  );
};
