import { useEffect, useState } from 'react';
import { IconCopy, IconLink } from '@tabler/icons-react';
import { Button, Dialog, ErrorState, Skeleton } from '@/shared/components/ui';
import { copyText } from '@/shared/library/clipboard';

const INITIAL = { loading: true, error: '', message: '', link: '' };

export default function LinkDialog({ request, title, open, onClose }) {
  const [state, setState] = useState(INITIAL);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!open || !request) return;
    const controller = new AbortController();
    setState(INITIAL);
    request({ signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      if (typeof result?.link !== 'string' || !result.link.trim()) throw new Error(result?.message || 'Máy chủ không trả về liên kết');
      setState({ loading: false, error: '', message: result.message || '', link: result.link });
    }).catch((error) => {
      if (!controller.signal.aborted) setState({ loading: false, error: error.message || 'Không tải được liên kết', message: '', link: '' });
    });
    return () => controller.abort();
  }, [open, request, attempt]);

  return (
    <Dialog open={open} title={title} onClose={onClose}>
      <div className='space-y-4'>
        {state.loading ? (
          <div aria-busy='true' aria-label='Đang tạo liên kết' className='space-y-4'>
            <div className='flex items-center gap-3 rounded-xl bg-bg p-3'>
              <Skeleton className='size-5 shrink-0' />
              <div className='flex-1 space-y-2'><Skeleton className='h-3 w-full' /><Skeleton className='h-3 w-2/3' /></div>
            </div>
            <div className='flex items-center gap-2 rounded-lg border border-dashed border-line bg-bg p-2'><Skeleton className='h-3 flex-1' /><Skeleton className='size-9 shrink-0' /></div>
          </div>
        ) : state.error ? (
          <ErrorState message={state.error} onRetry={() => setAttempt((previous) => previous + 1)} />
        ) : (
          <>
            <div className='flex items-start gap-3 rounded-xl bg-bg p-3 text-xs text-mute'>
              <IconLink size={18} className='mt-0.5 shrink-0 text-lime' />
              <p>{state.message || 'Liên kết đã sẵn sàng. Bạn có thể sao chép và chia sẻ.'}</p>
            </div>
            <div className='flex items-center gap-2 rounded-lg border border-dashed border-line bg-bg p-2'>
              <code className='min-w-0 flex-1 break-all text-[11px] text-lime'>{state.link}</code>
              <Button
                variant='quiet'
                size='sm'
                className='size-9! shrink-0 px-0!'
                onClick={() => copyText(state.link, 'Đã sao chép liên kết')}
                aria-label='Sao chép liên kết'
              ><IconCopy size={15} /></Button>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
};
