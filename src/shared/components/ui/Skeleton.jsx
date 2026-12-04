export function Skeleton({ className = '', ...props }) {
  return <span
    {...props}
    aria-hidden='true'
    className={`block animate-shimmer rounded-lg bg-[linear-gradient(90deg,var(--color-raise)_25%,var(--color-line)_50%,var(--color-raise)_75%)] bg-size-[200%_100%] ${className}`}
  />;
};

export function Line({ h = 'h-5', w = 'w-1/2', bar = 'h-3', className = '' }) {
  return <span className={`flex items-center ${h} ${className}`}><Skeleton className={`${bar} ${w}`} /></span>;
};

export function RowSkeleton({ kind = 'list', w = 'w-2/5', lead = true, trail = null }) {
  const friend = kind === 'friend';
  const transaction = kind === 'transaction';
  const user = kind === 'user';
  const giftcode = kind === 'giftcode';
  return (
    <li aria-hidden='true' className={`flex min-w-0 items-center gap-3 ${friend ? 'p-3 sm:px-4' : 'px-4 py-3 sm:px-5'}`}>
      {!transaction && lead && <Skeleton className={`${friend ? 'size-12 rounded-xl' : 'size-9 rounded-lg'} shrink-0`} />}
      <div className='min-w-0 flex-1 space-y-1.5'>
        <div className='flex min-w-0 flex-wrap items-center gap-1.5'>
          <Skeleton className={`h-3.5 ${transaction ? 'w-24' : w} max-w-full`} />
          {(transaction || user) && <Skeleton className='h-5 w-20 max-w-full rounded-md' />}
        </div>
        <Skeleton className={`h-2.5 ${giftcode ? 'w-4/5' : 'w-3/5'}`} />
        {friend && <Skeleton className='h-2.5 w-20' />}
        {(user || giftcode) && <Skeleton className='h-3 w-16 sm:hidden' />}
      </div>
      {(user || giftcode) && <div className='hidden shrink-0 items-center gap-1.5 sm:flex'><Skeleton className='size-3.5 rounded-sm' /><Skeleton className='h-3.5 w-16' /></div>}
      {trail}
      <Skeleton className='size-10 shrink-0 rounded-lg' />
    </li>
  );
};

export function PagerSkeleton() {
  return (
    <nav aria-hidden='true' className='ui-pager flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1'>
      <Skeleton className='h-3 w-20' />
      <div className='flex items-center gap-0.5 rounded-lg border border-line bg-panel p-0.5'>
        <Skeleton className='hidden size-9 sm:block' />
        <Skeleton className='size-9' />
        <Skeleton className='mx-1 h-6 w-16' />
        <Skeleton className='size-9' />
        <Skeleton className='hidden size-9 sm:block' />
      </div>
    </nav>
  );
};
