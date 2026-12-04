import { IconRefresh } from '@tabler/icons-react';
import { formatNumber } from '@/shared/library/format';
import { Button, PagerSkeleton, SearchInput, Select, Skeleton, Spinner } from '@/shared/components/ui';
import { SHOP_FILTER_OPTIONS } from '@/features/shop/shopFilters';

export function ShopToolbarLayout({ title, description, search, filter, pager, reload }) {
  return (
    <header className='mb-4 space-y-4'>
      <div className='min-w-0'>{title}{description}</div>
      <div role='group' aria-label='Công cụ cửa hàng' className='ui-toolbar ui-panel grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 p-2.5 lg:flex lg:flex-wrap'>
        <div className='min-w-0 lg:flex-[1_1_10rem]'>{search}</div>
        <div className='col-span-2 row-start-2 min-w-0 lg:flex-[0_1_10rem]'>{filter}</div>
        {pager && <div className='col-span-2 min-w-0 lg:flex-[0_0_auto]'>{pager}</div>}
        <div className='col-start-2 row-start-1 justify-self-end lg:shrink-0'>{reload}</div>
      </div>
    </header>
  );
};

export function ShopToolbarSkeleton() {
  return <ShopToolbarLayout title={<Skeleton className='h-7 w-40 max-w-full' />} description={<div className='mt-1 flex h-4 items-center'><Skeleton className='h-2.5 w-48 max-w-full' /></div>} search={<Skeleton className='h-11 w-full rounded-lg' />} filter={<Skeleton className='h-11 w-full rounded-lg' />} pager={<PagerSkeleton />} reload={<Skeleton className='size-11 rounded-lg' />} />;
};

export default function ShopToolbar({ title, count, totalCount = count, ownedCount, query, onQuery, filter, onFilter, pager, loading, onReload }) {
  return (
    <ShopToolbarLayout
      title={<h1 className='ui-heading'>{title || 'Cửa hàng'}</h1>}
      description={<p className='ui-description mt-1 tabular-nums'>{query.trim() || filter !== 'all' ? `${formatNumber(count)} / ${formatNumber(totalCount)} kết quả` : `${formatNumber(totalCount)} vật phẩm / nhóm`}{' · '}{formatNumber(ownedCount)} có sở hữu</p>}
      search={<SearchInput label='Tìm vật phẩm' placeholder='Tìm theo tên hoặc mã…' value={query} onChange={onQuery} className='w-full' />}
      filter={<Select label='Lọc vật phẩm' value={filter} onChange={onFilter} className='w-full'>{SHOP_FILTER_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}</Select>}
      pager={pager}
      reload={<Button variant='ghost' className='size-11! min-h-11! p-0!' onClick={onReload} requestAction disabled={loading} aria-label='Tải lại cửa hàng' title='Tải lại dữ liệu cửa hàng'>{loading ? <Spinner size={17} /> : <IconRefresh size={17} />}</Button>}
    />
  );
};
