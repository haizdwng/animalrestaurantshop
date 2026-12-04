import { Skeleton } from '@/shared/components/ui';
import { ShopToolbarSkeleton } from '@/features/shop/ShopToolbar';
import { PAGE_SIZE } from '@/shared/configuration/pagination';

export default function ShopSkeleton() {
  return (
    <section aria-busy='true' aria-label='Đang tải cửa hàng'>
      <ShopToolbarSkeleton />
      <div className='mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5'>
        <div className='min-w-0 flex-1 space-y-2'><Skeleton className='h-3 w-52 max-w-full' /><Skeleton className='h-3 w-64 max-w-full' /></div>
        <Skeleton className='h-9 w-40' />
      </div>
      <ul className='grid gap-3 grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))]'>
        {Array.from({ length: PAGE_SIZE }, (_, index) => (
          <li key={index} className='ui-panel ui-product flex h-full min-h-36 flex-col gap-3 p-3.5'>
            <div className='flex min-w-0 flex-1 items-start gap-3'>
              <Skeleton className='size-12 shrink-0 rounded-xl' />
              <div className='min-w-0 flex-1 space-y-2'>
                <Skeleton className='h-4 w-4/5' />
                <Skeleton className='h-3 w-1/2' />
                <Skeleton className='h-3 w-2/3' />
              </div>
            </div>
            <div className='flex items-center justify-between border-t border-line/70 pt-2'>
              <Skeleton className='h-4 w-24' />
              <Skeleton className='size-9' />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
