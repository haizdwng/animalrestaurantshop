import { useMemo, useRef, useState } from 'react';
import { IconReceipt, IconRefresh } from '@tabler/icons-react';
import { formatVietnameseDong } from '@/shared/library/format';
import { Button, Dialog, PagerSkeleton, RowSkeleton, Spinner, toast, toastError } from '@/shared/components/ui';
import PaymentDialog from '@/shared/components/payment/PaymentDialog';
import { STATUS } from '@/shared/components/payment/StatusBadge';
import { TX_SORTS } from '@/features/account/config';
import usePaginatedData from '@/shared/hooks/usePaginatedData';
import useRemoteResource from '@/shared/hooks/useRemoteResource';
import TransactionFilters from '@/features/account/TransactionFilters';
import TransactionRow from '@/features/account/TransactionRow';
import * as api from '@/shared/library/api';

const SKELETON_WIDTHS = ['w-1/3', 'w-1/4', 'w-2/5'];

function ConfirmCancel({ tx, onClose, onConfirm, busy }) {
  return (
    <Dialog open={Boolean(tx)} title='Huỷ giao dịch' onClose={onClose} closeDisabled={busy}>
      <p className='text-sm text-mute'>Huỷ giao dịch <b className='text-fg'>{tx?.code}</b> ({formatVietnameseDong(tx?.amount)})?</p>
      <div className='grid grid-cols-2 gap-2'>
        <Button variant='ghost' disabled={busy} onClick={onClose}>Không</Button>
        <Button variant='danger' loading={busy} onClick={() => onConfirm(tx)} requestAction>Huỷ giao dịch</Button>
      </div>
    </Dialog>
  );
};

export default function Transactions({ onPaid }) {
  const { data: list, setData: setList, loading, error, reload: load } = useRemoteResource(async () => (await api.getTransactions()).transactions);
  const [open, setOpen] = useState(null);
  const [cancelling, setCancelling] = useState('');
  const [confirm, setConfirm] = useState(null);
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState(TX_SORTS[0][0]);
  const busy = useRef(false);

  const statuses = useMemo(() => [...new Set([...Object.keys(STATUS), ...(list || []).map((tx) => tx.status)])].filter(Boolean), [list]);
  const shown = useMemo(() => {
    if (!list) return list;
    const comparator = TX_SORTS.find(([key]) => key === sort)?.[2] || TX_SORTS[0][2];
    return list.filter((tx) => (status === 'all' || tx.status === status) && String(tx.code ?? '').toLowerCase().includes(q.trim().toLowerCase())).sort(comparator);
  }, [list, status, sort, q]);
  const { rows, pager } = usePaginatedData(shown, JSON.stringify([status, sort, q]));

  const update = (tx) => {
    setList((previous) => previous?.map((entry) => entry.code === tx.code ? { ...entry, ...tx } : entry));
    setOpen((previous) => previous?.code === tx.code ? { ...previous, ...tx } : previous);
  };

  const cancel = async (tx) => {
    if (!tx?.code || busy.current || api.getPendingRequestCount() > 0) return;
    busy.current = true;
    setCancelling(tx.code);
    try {
      const latest = await api.getTransaction(tx.code);
      if (latest.status !== 'pending') {
        update(latest.transaction);
        if (latest.status === 'success') await onPaid?.({ coin: true });
        toast('Trạng thái giao dịch đã thay đổi', 'info');
      } else {
        const result = await api.cancelTransaction(tx.code);
        update({ code: tx.code, status: 'cancelled' });
        toast(result.message, 'info');
      };
      setConfirm(null);
    } catch (failure) {
      toastError(failure);
    } finally {
      busy.current = false;
      setCancelling('');
    };
  };

  const closePayment = () => {
    setOpen(null);
    load();
  };
  const emptyText = list?.length ? 'Không tìm thấy giao dịch phù hợp' : 'Chưa có giao dịch mua xu nào';

  return (
    <section className='rounded-2xl border border-line bg-panel'>
      <h3 className='flex items-center gap-2 border-b border-line px-4 py-3 text-xs font-bold sm:px-5'>
        <IconReceipt size={16} className='shrink-0 text-coin' /> Giao dịch mua xu
        {list?.length > 0 && <span className='rounded bg-raise px-1.5 text-[10px] text-mute tabular-nums'>{list.length}</span>}
        <Button variant='quiet' size='sm' onClick={load} requestAction disabled={loading} aria-label='Làm mới' className='ml-auto size-9! px-2!'>
          {loading ? <Spinner size={14} /> : <IconRefresh size={14} />}
        </Button>
      </h3>
      {(list?.length > 0 || (!list && loading)) && <TransactionFilters list={list} statuses={statuses} q={q} onQ={setQ} status={status} onStatus={setStatus} sort={sort} onSort={setSort} />}
      {error && (
        <div role='alert' className='flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-bad'>
          <p className='min-w-0 flex-1'>{error}</p>
          <Button variant='ghost' size='sm' onClick={load} requestAction>Thử lại</Button>
        </div>
      )}
      {!list && loading ? (
        <>
          <ul aria-busy='true' className='divide-y divide-line'>
            {Array.from({ length: 10 }, (_, index) => <RowSkeleton kind='transaction' key={index} w={SKELETON_WIDTHS[index % 3]} />)}
          </ul>
          <div className='border-t border-line px-4 py-2.5 sm:px-5'><PagerSkeleton /></div>
        </>
      ) : shown?.length ? (
        <ul className='divide-y divide-line' aria-busy={loading}>
          {rows.map((tx, index) => <TransactionRow key={`${tx.code || 'transaction'}-${index}`} tx={tx} cancelling={cancelling === tx.code} onPay={() => setOpen(tx)} onCancel={() => setConfirm(tx)} onExpire={load} />)}
        </ul>
      ) : !error && <p className='p-8 text-center text-xs text-mute'>{emptyText}</p>}
      {pager && <div className='border-t border-line px-4 py-2.5 sm:px-5'>{pager}</div>}
      <ConfirmCancel tx={confirm} busy={Boolean(cancelling)} onClose={() => setConfirm(null)} onConfirm={cancel} />
      <PaymentDialog tx={open} onClose={closePayment} onChange={update} onPaid={onPaid} />
    </section>
  );
};
