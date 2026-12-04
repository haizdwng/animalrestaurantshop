import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { IconArrowRight, IconBuildingStore, IconCoins, IconSearch } from '@tabler/icons-react';
import Dialog from '@/shared/components/ui/Dialog';
import { searchText } from '@/features/shop/shopUtilities';

export default function CommandDialog({ open, nav, tabs = [], current, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const listId = useId();
  const input = useRef(null);
  const list = useRef(null);
  const commands = useMemo(() => [
    ...nav.map(([key, name, Icon]) => ({ path: `/${key}`, name, Icon, group: 'Điều hướng' })),
    ...tabs.map((tab) => ({ path: `/shop/${encodeURIComponent(tab.id)}`, name: tab.name, Icon: IconBuildingStore, group: 'Cửa hàng' })),
    { path: '/shop/topup', name: 'Mua xu', Icon: IconCoins, group: 'Cửa hàng' },
    ...(nav.some(([key]) => key === 'administrator') ? [
      { path: '/administrator/giftcodes', name: 'Mã đổi thưởng', group: 'Quản trị' },
      { path: '/administrator/users', name: 'Người dùng', group: 'Quản trị' },
      { path: '/administrator/players', name: 'Người chơi', group: 'Quản trị' },
      { path: '/administrator/data', name: 'Dữ liệu', group: 'Quản trị' }
    ] : [])
  ], [nav, tabs]);
  const results = commands.filter((command) => searchText(`${command.name} ${command.group} ${command.path}`).includes(searchText(query)));
  const active = Math.max(0, Math.min(index, results.length - 1));
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setIndex(0);
    input.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!open || !list.current) return;
    const element = list.current.children[active];
    if (!element) return;
    const a = element.getBoundingClientRect(), b = list.current.getBoundingClientRect();
    if (a.top < b.top) list.current.scrollTop -= b.top - a.top;
    else if (a.bottom > b.bottom) list.current.scrollTop += a.bottom - b.bottom;
  }, [active, open]);
  const select = (command) => { if (!command) return; onClose(); onNavigate(command.path); };
  return (
    <Dialog open={open} onClose={onClose} title='Điều hướng nhanh' bodyClassName='p-3 sm:p-4'>
      <div className='ui-control flex items-center gap-2 px-3'>
        <IconSearch size={18} className='shrink-0 text-mute' />
        <input ref={input} type='search' role='combobox' aria-label='Tìm trang hoặc danh mục' aria-expanded='true' aria-controls={listId} aria-activedescendant={results.length ? `${listId}-${active}` : undefined} autoComplete='off' value={query} placeholder='Tìm trang, danh mục…' onChange={(event) => { setQuery(event.target.value); setIndex(0); }} className='min-h-12 w-0 min-w-0 flex-1 bg-transparent outline-none' onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); if (results.length) setIndex((active + (event.key === 'ArrowDown' ? 1 : results.length - 1)) % results.length); }
          else if (event.key === 'Enter') { event.preventDefault(); select(results[active]); }
          else if (event.key === 'Escape' && query) { event.stopPropagation(); setQuery(''); setIndex(0); }
        }} />
      </div>
      <div ref={list} id={listId} role='listbox' aria-label='Kết quả điều hướng' className='mt-2 max-h-[min(50dvh,24rem)] space-y-1 overflow-y-auto overscroll-contain'>
        {results.map(({ path, name, Icon = IconArrowRight, group }, i) => (
          <div key={path} id={`${listId}-${i}`} role='option' aria-selected={i === active} onMouseEnter={() => setIndex(i)} onClick={() => select(results[i])} onPointerDown={(event) => event.preventDefault()} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 ${i === active ? 'border-lime/35 bg-lime/10' : 'border-transparent hover:bg-raise'}`}>
            <Icon size={18} className='shrink-0 text-lime' />
            <span className='min-w-0 flex-1'><span className='block truncate text-sm font-semibold'>{name}</span><span className='block text-[11px] text-mute'>{group}</span></span>
            <span className='text-[10px] text-mute'>{path === current ? 'Đang mở' : ''}</span>
            <IconArrowRight size={15} className='shrink-0 text-mute' />
          </div>
        ))}
        {!results.length && <p role='status' className='p-6 text-center text-sm text-mute'>Không tìm thấy trang phù hợp.</p>}
      </div>
      <p className='mt-3 text-[11px] text-mute'>↑ ↓ di chuyển · Enter mở · Esc đóng</p>
    </Dialog>
  );
};
