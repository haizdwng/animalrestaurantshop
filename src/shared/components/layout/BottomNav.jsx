export default function BottomNav({ nav, current, onNavigate, badgeKeys = [] }) {
  const badges = new Set(badgeKeys);
  return (
    <nav aria-label='Điều hướng trên điện thoại' className='fixed inset-x-0 bottom-0 z-30 grid border-t border-line bg-bg/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden' style={{ gridTemplateColumns: `repeat(${Math.max(1, nav.length)}, minmax(0, 1fr))`, height: 'calc(var(--app-bottom-nav-h) + env(safe-area-inset-bottom))' }}>
      {nav.map(([key, title, Icon]) => (
        <button key={key} type='button' onClick={() => onNavigate(key)} aria-current={current === key ? 'page' : undefined} className={`relative my-1 flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-[10px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-lime ${current === key ? 'bg-lime/10 text-lime' : 'text-mute hover:text-fg'}`}>
          <span className='relative'><Icon size={22} stroke={current === key ? 2.1 : 1.7} />{badges.has(key) && <span aria-label='Có thông báo mới' className='absolute -top-0.5 -right-1 size-2 rounded-full bg-lime ring-2 ring-bg' />}</span>
          <span className='max-w-full truncate'>{title}</span>
        </button>
      ))}
    </nav>
  );
};
