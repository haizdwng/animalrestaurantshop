import { useEffect, useId, useState } from 'react';
import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from '@tabler/icons-react';
import Button from '@/shared/components/ui/Button';
import { pageBounds, parsePage } from '@/shared/library/pagination';

export default function Pager({ page, pages, size, total, onPage, disabled = false }) {
  const bounds = pageBounds(total, size, page);
  const current = bounds.page;
  const lastPage = bounds.pages;
  const [draft, setDraft] = useState(String(current));
  const id = useId();
  useEffect(() => setDraft(String(current)), [current, lastPage]);
  const change = (next) => {
    if (disabled || next == null || next === current) return;
    setDraft(String(next));
    onPage(next);
  };
  const valid = parsePage(draft, lastPage);
  const commit = () => {
    if (valid == null || disabled) setDraft(String(current));
    else change(valid);
  };
  const controls = [
    ['Trang đầu', IconChevronsLeft, 1, current === 1, 'hidden sm:inline-flex'],
    ['Trang trước', IconChevronLeft, current - 1, current === 1, ''],
    ['Trang sau', IconChevronRight, current + 1, current === lastPage, ''],
    ['Trang cuối', IconChevronsRight, lastPage, current === lastPage, 'hidden sm:inline-flex']
  ];
  const renderControl = ([label, Icon, next, inactive, extra]) => (
    <Button key={label} variant='quiet' size='sm' className={`ui-page-button size-9! min-h-9! p-0! ${extra}`} disabled={disabled || inactive} onClick={() => change(next)} aria-label={label} title={label}>
      <Icon size={16} />
    </Button>
  );
  return (
    <nav aria-label='Phân trang' className='ui-pager flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-mute'>
      <span className='shrink-0 tabular-nums' aria-live='polite'>{(bounds.total ? bounds.start + 1 : 0).toLocaleString('vi-VN')}–{bounds.end.toLocaleString('vi-VN')} / {bounds.total.toLocaleString('vi-VN')}</span>
      <div className='flex min-w-0 items-center gap-0.5 rounded-lg border border-line bg-panel p-0.5'>
        {controls.slice(0, 2).map(renderControl)}
        <div className='flex items-center gap-1 px-1 font-semibold tabular-nums text-fg'>
          <label htmlFor={id} className='sr-only'>Số trang từ 1 đến {lastPage}</label>
          <input id={id} type='text' inputMode='numeric' value={draft} disabled={disabled} aria-invalid={valid == null || undefined} className='ui-page-input w-[3.5ch] min-w-0 rounded-md border border-line bg-bg py-1 text-center text-xs outline-none focus:border-lime' onChange={(event) => { if (/^\d*$/.test(event.target.value)) setDraft(event.target.value); }} onBlur={commit} onKeyDown={(event) => {
            if (event.key === 'Enter') { event.preventDefault(); event.stopPropagation(); commit(); }
            else if (event.key === 'Escape') { event.stopPropagation(); setDraft(String(current)); }
          }} />
          <span className='text-mute'>/ {lastPage}</span>
        </div>
        {controls.slice(2).map(renderControl)}
      </div>
    </nav>
  );
};
