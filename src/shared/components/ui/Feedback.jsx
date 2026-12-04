import { IconCloudOff, IconHexagonLetterA, IconLoader2, IconRefresh } from '@tabler/icons-react';
import Button from '@/shared/components/ui/Button';

export function Spinner({ size = 18, className = '' }) {
  return <IconLoader2 size={size} className={`shrink-0 animate-spin ${className}`} role='img' aria-label='Đang tải' />;
};
export function Splash({ label = 'Đang tải dữ liệu' }) {
  return (
    <div className='grid min-h-dvh place-items-center p-6' role='status' aria-busy='true'>
      <div className='flex w-60 max-w-full flex-col items-center gap-5 text-center'>
        <span className='grid size-16 place-items-center rounded-2xl border border-lime/20 bg-lime/10'><IconHexagonLetterA size={44} stroke={1.6} className='text-lime' /></span>
        <div className='h-1.5 w-40 overflow-hidden rounded-full bg-raise'><span className='block h-full w-1/3 animate-indeterminate rounded-full bg-lime' /></div>
        <p className='text-xs text-mute'>{label}</p>
      </div>
    </div>
  );
};
export function ErrorState({ message, onRetry, loading }) {
  return (
    <div role='alert' className='ui-card flex min-h-48 flex-col items-center justify-center gap-4 p-5 text-center sm:p-8'>
      <span className='grid size-12 place-items-center rounded-2xl bg-bad/10 text-bad'><IconCloudOff size={28} /></span>
      <div className='min-w-0 space-y-2'><h2 className='text-sm font-extrabold'>Không tải được dữ liệu</h2><p className='max-w-md wrap-break-word text-xs leading-relaxed text-mute'>{message || 'Vui lòng kiểm tra kết nối và thử lại.'}</p></div>
      {onRetry && <Button variant='ghost' size='sm' loading={loading} requestAction onClick={onRetry}><IconRefresh size={15} /> Thử lại</Button>}
    </div>
  );
};
