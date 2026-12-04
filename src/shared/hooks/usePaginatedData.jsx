import { useState } from 'react';
import Pager from '@/shared/components/ui/Pager';
import { PAGE_SIZE } from '@/shared/configuration/pagination';
import { pageBounds } from '@/shared/library/pagination';

export default function usePaginatedData(list, resetKey) {
  const [state, setState] = useState({ key: resetKey, page: 1 });
  const data = Array.isArray(list) ? list : [];
  const { page, pages, start, end, total } = pageBounds(data.length, PAGE_SIZE, Object.is(state.key, resetKey) ? state.page : 1);
  if (!Object.is(state.key, resetKey) || state.page !== page) setState({ key: resetKey, page });
  const rows = data.slice(start, end);
  const pager = total > 0 && <Pager page={page} pages={pages} size={PAGE_SIZE} total={total} onPage={(next) => setState({ key: resetKey, page: pageBounds(total, PAGE_SIZE, next).page })} />;
  return { rows, pager, page, pages, total };
};
