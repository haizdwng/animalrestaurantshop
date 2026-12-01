import { useEffect, useRef } from 'react';

export default function Tabs({ tabs, value, onChange, label = 'Điều hướng danh mục', equal = false }) {
  const containerRef = useRef(null);
  const selectedIndex = Math.max(0, tabs.findIndex(([key]) => key === value));

  useEffect(() => {
    if (equal) return;
    const container = containerRef.current;
    const selected = container?.children[selectedIndex];
    if (!container || !selected) return;
    const target = container.scrollLeft + selected.getBoundingClientRect().left - container.getBoundingClientRect().left - (container.clientWidth - selected.clientWidth) / 2;
    container.scrollTo({ left: Math.max(0, target), behavior: 'auto' });
  }, [value, equal, selectedIndex, tabs.length]);

  const onKeyDown = (event) => {
    const index = [...(containerRef.current?.children || [])].indexOf(document.activeElement);
    if (index < 0 || !tabs.length) return;
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    containerRef.current.children[next]?.focus({ preventScroll: true });
    onChange(tabs[next][0]);
  };

  return (
    <div
      ref={containerRef}
      role='tablist'
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`no-scrollbar w-full min-w-0 max-w-full gap-1 rounded-xl border border-line bg-panel p-1 ${equal ? 'grid grid-cols-2' : 'flex overflow-x-auto overscroll-x-contain'}`}
    >
      {tabs.map(([key, title, Icon], index) => (
        <button
          key={key}
          role='tab'
          type='button'
          tabIndex={selectedIndex === index ? 0 : -1}
          aria-selected={value === key}
          onClick={() => onChange(key)}
          className={`ui-nav-item min-h-11 whitespace-nowrap ${equal ? 'min-w-0 w-full shrink justify-center' : 'shrink-0'} ${value === key ? 'bg-raise text-fg' : ''}`}
        >
          {Icon && <Icon size={16} className='shrink-0' />}
          <span className={equal ? 'min-w-0 truncate' : ''}>{title}</span>
        </button>
      ))}
    </div>
  );
};
