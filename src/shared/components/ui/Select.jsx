import { Children, isValidElement, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconArrowsSort, IconCheck, IconChevronDown } from '@tabler/icons-react';
import { floatingPosition } from '@/shared/library/floating';

const labelText = (value) => Array.isArray(value) ? value.map(labelText).join('') : isValidElement(value) ? labelText(value.props.children) : String(value ?? '');

function optionsFrom(children, inheritedDisabled = false) {
  return Children.toArray(children).flatMap((element) => {
    if (!isValidElement(element)) return [];
    if (element.type === 'option') return [{
      value: String(element.props.value ?? labelText(element.props.children)),
      label: element.props.label ?? element.props.children,
      disabled: Boolean(inheritedDisabled || element.props.disabled)
    }];
    return optionsFrom(element.props.children, inheritedDisabled || element.props.disabled);
  });
};

export default function Select({ id, value, onChange, Icon, label, className = '', children, disabled = false }) {
  const generatedId = useId();
  const selectId = id || `select-${generatedId}`;
  const listId = `${selectId}-options`;
  const button = useRef(null);
  const list = useRef(null);
  const typeahead = useRef({ value: '', time: 0 });
  const options = optionsFrom(children);
  const selected = options.findIndex((option) => option.value === String(value));
  const [active, setActive] = useState(-1);
  const [position, setPosition] = useState(null);
  const open = Boolean(position);
  const enabled = options.map((option, index) => option.disabled ? -1 : index).filter((index) => index !== -1);
  const close = () => setPosition(null);
  const choose = (index) => {
    if (disabled || !options[index] || options[index].disabled) return;
    close();
    button.current?.focus({ preventScroll: true });
    if (options[index].value !== String(value)) onChange(options[index].value);
  };
  const show = (index = selected) => {
    if (disabled || !enabled.length || !button.current) return;
    const rect = button.current.getBoundingClientRect();
    setActive(enabled.includes(index) ? index : enabled[0]);
    setPosition(floatingPosition(rect, { width: window.innerWidth, height: window.innerHeight }, Math.max(200, rect.width), Math.min(320, options.length * 42 + 12), 'start'));
  };
  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!button.current?.contains(event.target) && !list.current?.contains(event.target)) close();
    };
    const scroll = (event) => { if (!list.current?.contains(event.target)) close(); };
    document.addEventListener('pointerdown', outside, true);
    window.addEventListener('resize', close);
    window.addEventListener('scroll', scroll, true);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', scroll, true);
    };
  }, [open]);
  useEffect(() => { if (disabled || !enabled.length) close(); }, [disabled, enabled.length]);
  useEffect(() => {
    if (!open || !list.current) return;
    const element = list.current.children[active];
    if (!element) return;
    const a = element.getBoundingClientRect(), b = list.current.getBoundingClientRect();
    if (a.top < b.top) list.current.scrollTop -= b.top - a.top;
    else if (a.bottom > b.bottom) list.current.scrollTop += a.bottom - b.bottom;
  }, [active, open]);

  const keyDown = (event) => {
    if (event.key === 'Tab') { close(); return; }
    if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); close(); return; }
    if (!enabled.length) return;
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      if (!open) { show(event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled.at(-1) : selected); return; }
      const index = enabled.indexOf(active);
      setActive(event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled.at(-1) : enabled[(Math.max(index, 0) + (event.key === 'ArrowDown' ? 1 : enabled.length - 1)) % enabled.length]);
      return;
    };
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) choose(active); else show();
      return;
    };
    if (event.key.length !== 1 || event.ctrlKey || event.altKey || event.metaKey) return;
    const now = Date.now();
    const query = (now - typeahead.current.time < 650 ? typeahead.current.value : '') + event.key.toLocaleLowerCase('vi');
    typeahead.current = { value: query, time: now };
    const match = enabled.find((index) => labelText(options[index].label).toLocaleLowerCase('vi').startsWith(query));
    if (match != null) { event.preventDefault(); if (open) setActive(match); else show(match); };
  };

  return (
    <div className={`relative h-11 min-w-0 ${className}`}>
      <button ref={button} type='button' id={selectId} role='combobox' aria-label={label || 'Lựa chọn'} aria-expanded={open} aria-haspopup='listbox' aria-controls={open ? listId : undefined} aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined} disabled={disabled || !enabled.length} onKeyDown={keyDown} onBlur={close} onClick={() => open ? close() : show()} className='ui-control ui-select flex h-full w-full min-w-0 cursor-pointer items-center gap-2 px-3 text-left text-xs font-semibold disabled:cursor-not-allowed'>
        {Icon && <Icon size={16} className='shrink-0 text-mute' />}
        <span className='min-w-0 flex-1 truncate'>{options[selected]?.label ?? 'Chọn giá trị'}</span>
        <IconChevronDown size={15} className={`shrink-0 text-mute transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && createPortal(
        <div ref={list} id={listId} role='listbox' aria-label={label || 'Lựa chọn'} data-floating-menu='' className='ui-floating fixed z-[90] overflow-y-auto overscroll-contain rounded-xl border border-line bg-panel p-1.5 shadow-(--ui-shadow)' style={position}>
          {options.map((option, index) => (
            <div key={`${option.value}-${index}`} id={`${listId}-${index}`} role='option' aria-selected={index === selected} aria-disabled={option.disabled || undefined} onPointerDown={(event) => event.preventDefault()} onMouseEnter={() => { if (!option.disabled) setActive(index); }} onClick={() => choose(index)} className={`flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-xs ${option.disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'} ${active === index ? 'bg-raise text-fg' : 'text-mute'} ${selected === index ? 'font-bold text-lime' : ''}`}>
              <span className='min-w-0 flex-1 wrap-break-word'>{option.label}</span>
              {selected === index && <IconCheck size={15} className='shrink-0' />}
            </div>
          ))}
        </div>, button.current?.closest('[data-dialog-layer]') || document.body
      )}
    </div>
  );
};

export function SortSelect({ sorts, value, onChange, className }) {
  return <Select label='Sắp xếp' Icon={IconArrowsSort} value={value} onChange={onChange} className={className}>{sorts.map(([key, label]) => <option key={key} value={key}>{label}</option>)}</Select>;
};
