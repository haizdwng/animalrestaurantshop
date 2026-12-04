import { IconSearch } from '@tabler/icons-react';
import { Coin, Logo, Spinner } from '@/shared/components/ui';
import { formatNumber } from '@/shared/library/format';

export default function AppHeader({ nav, current, onNavigate, coins, syncing, coinSyncing, onRefresh, onCommand, badgeKeys = [] }) {
  const badges = new Set(badgeKeys);
  return (
    <header className='sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur-xl'>
      <div className='mx-auto flex h-(--app-header-h) max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-4 md:gap-5 md:px-6'>
        <div className='min-w-0 flex-1 md:flex-none'><Logo /></div>
        <nav aria-label='Điều hướng chính' className='no-scrollbar hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto rounded-xl border border-line bg-panel p-1 md:flex'>
          {nav.map(([key, title, Icon]) => (
            <button key={key} type='button' onClick={() => onNavigate(key)} aria-current={current === key ? 'page' : undefined} className='ui-nav-item relative shrink-0'>
              <Icon size={17} className='shrink-0' /> {title}
              {badges.has(key) && <span aria-label='Có thông báo mới' className='absolute top-1 right-1 size-1.5 rounded-full bg-lime' />}
            </button>
          ))}
        </nav>
        <button type='button' onClick={onCommand} aria-label='Điều hướng nhanh' title='Điều hướng nhanh (Ctrl+K)' className='ui-control flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 px-2.5 text-mute hover:text-fg'>
          <IconSearch size={18} />
          <span className='hidden text-xs xl:inline'>Tìm trang</span><kbd className='hidden rounded border border-line px-1 text-[10px] xl:inline'>Ctrl K</kbd>
        </button>
        <button type='button' onClick={onRefresh} disabled={syncing} data-request-action='' aria-label={`Hiện có ${formatNumber(coins)} xu. Bấm để cập nhật`} title='Số xu hiện có · Bấm để cập nhật' aria-busy={coinSyncing || undefined} className='flex h-10 min-w-0 max-w-[45%] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-coin/30 bg-coin/10 px-2.5 text-sm font-bold text-coin tabular-nums transition-colors hover:bg-coin/15 disabled:cursor-not-allowed disabled:opacity-60'>
          <span className='shrink-0'>{coinSyncing ? <Spinner size={18} /> : <Coin size={19} />}</span><span className='min-w-0 truncate text-right'>{formatNumber(coins)}</span>
        </button>
      </div>
      {syncing && <div role='progressbar' aria-label='Đang đồng bộ dữ liệu' className='absolute inset-x-0 -bottom-px h-0.5 overflow-hidden'><span className='block h-full w-1/3 animate-indeterminate bg-lime' /></div>}
    </header>
  );
};
