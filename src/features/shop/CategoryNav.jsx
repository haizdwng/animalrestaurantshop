import { useEffect, useRef } from 'react';
import { formatNumber } from '@/shared/library/format';
import { Coin, Skeleton } from '@/shared/components/ui';
import CatalogIcon from '@/shared/components/ui/CatalogIcon';
import { TOPUP } from '@/features/shop/config';

function CategoryButton({ id, name, svg, count, active, featured, onSelect }) {
  return (
    <button
      type='button'
      aria-current={active ? 'page' : undefined}
      onClick={() => {
        onSelect(id);
        if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'auto' });
      }}
      className={`ui-nav-item min-h-10 relative w-auto max-w-full shrink-0 justify-start text-left md:w-full ${active && featured ? 'border-coin/30! bg-coin/10! text-coin!' : ''}`}
    >
      {featured ? <Coin size={17} /> : <CatalogIcon
        svg={svg}
        size={17}
        className={active ? 'text-lime' : ''}
      />}
      <span className='whitespace-nowrap md:min-w-0 md:flex-1 md:truncate'>{name}</span>
      {count !== undefined
        && <span
          className={`rounded-md px-1.5 text-[10px] tabular-nums ${active ? 'bg-bg/60' : 'bg-raise'} ${count === 0 ? 'opacity-50' : ''}`}
        >{formatNumber(count)}</span>}
    </button>
  );
};

export default function CategoryNav({ tabs, tabId, hits, onSelect }) {
  const nav = useRef(null);
  useEffect(() => {
    const element = nav.current;
    const selected = element?.querySelector('[aria-current="page"]');
    if (!element || !selected || !window.matchMedia('(max-width: 767px)').matches) return;
    element.scrollLeft += selected.getBoundingClientRect().left - element.getBoundingClientRect().left - (element.clientWidth - selected.clientWidth) / 2;
  }, [tabId, tabs]);
  return (
    <aside
      className='sticky top-(--app-header-h) z-20 min-w-0 border-b border-line bg-bg/95 backdrop-blur-xl md:top-[calc(var(--app-header-h)+1rem)] md:max-h-[calc(100dvh-var(--app-header-h)-2rem)] md:self-start md:overflow-y-auto md:border-0 md:bg-transparent md:backdrop-blur-none'
    >
      <p className='hidden px-3 pb-2 text-[11px] font-bold tracking-wider text-mute uppercase md:block'>Danh mục</p>
      <nav
        ref={nav}
        aria-label='Danh mục cửa hàng'
        className='ui-category-nav no-scrollbar flex w-full min-w-0 max-w-full gap-1 overflow-x-auto overscroll-x-contain px-3 py-2 md:flex-col md:overflow-visible md:p-0'
      >
        {tabs
          ? tabs.map(({ id, name, icon }) => (
            <CategoryButton
              key={id}
              id={id}
              name={name}
              svg={icon}
              count={hits[id]}
              active={tabId === id}
              onSelect={onSelect}
            />
          ))
          : Array.from({ length: 19 }, (_, i) => (
            <div
              key={i}
              aria-hidden='true'
              className='ui-nav-item flex h-10 w-27 max-w-full shrink-0 items-center gap-2 md:w-full'
            >
              <Skeleton className='size-4.25 shrink-0 rounded-sm' />
              <Skeleton className='h-3 min-w-0 flex-1' />
              <Skeleton className='h-4 w-6 shrink-0 rounded-md' />
            </div>
          ))}
        <div aria-hidden className='mx-1 w-px shrink-0 bg-line md:mx-0 md:my-2 md:h-px md:w-auto' />
        <CategoryButton
          id={TOPUP}
          name='Mua xu'
          active={tabId === TOPUP}
          featured
          onSelect={onSelect}
        />
      </nav>
    </aside>
  );
};
