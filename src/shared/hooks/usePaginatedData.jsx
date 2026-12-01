import { useState } from 'react';
import Pager from '@/shared/components/ui/Pager';
import { PAGE_SIZE } from '@/shared/configuration/pagination';

export default function usePaginatedData(list, resetKey) {
  const [state, setState] = useState({ key: resetKey, page: 1 });
  const total = list?.length || 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = state.key === resetKey ? Math.min(state.page, pages) : 1;

  // Synchronize immediately so a later increase in results cannot restore a stale page.
  if (state.key !== resetKey || state.page !== page) setState({ key: resetKey, page });
  const rows = list?.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) ?? [];
  const pager = total > 0 && (
    <Pager
      page={page}
      pages={pages}
      size={PAGE_SIZE}
      total={total}
      onPage={(next) => setState({ key: resetKey, page: Math.max(1, Math.min(next, pages)) })}
    />
  );

  return { rows, pager };
};
