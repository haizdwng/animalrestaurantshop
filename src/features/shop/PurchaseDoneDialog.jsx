import { useEffect, useState } from 'react';
import { IconCircleCheck } from '@tabler/icons-react';
import { Button, Dialog } from '@/shared/components/ui';

const LOCK_SECONDS = 20;
const VIDEO_URL = `${import.meta.env.BASE_URL}videos/done.mp4`;

function PurchaseContent({ onClose }) {
  const [deadline] = useState(() => Date.now() + LOCK_SECONDS * 1000);
  const [left, setLeft] = useState(LOCK_SECONDS);
  const [videoFailed, setVideoFailed] = useState(false);
  useEffect(() => {
    const update = () => setLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    const timer = setInterval(update, 250);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [deadline]);
  const locked = left > 0;
  return (
    <Dialog open title='Mua thành công' closeDisabled={locked} onClose={onClose}>
      <div className='flex items-start gap-3 rounded-xl bg-bg p-3 text-xs text-mute'>
        <IconCircleCheck size={18} className='mt-0.5 shrink-0 text-ok' />
        <div><p className='font-bold text-fg'>Đã mua vật phẩm thành công</p><p className='mt-1'>Vui lòng tải lại dữ liệu trò chơi để vật phẩm được khả dụng.</p></div>
      </div>
      {!videoFailed && <video
        src={VIDEO_URL}
        controls
        autoPlay
        playsInline
        onError={() => setVideoFailed(true)}
        className='max-h-[60dvh] w-full rounded-xl bg-black object-contain'
      />}
      {videoFailed && <p className='text-xs text-mute'>Không tải được video. Bạn vẫn có thể đóng cửa sổ sau thời gian chờ.</p>}
      <Button block disabled={locked} onClick={onClose}>{locked ? `Đóng (${left}s)` : 'Đóng'}</Button>
    </Dialog>
  );
};

export default function PurchaseDoneDialog({ open, onClose }) {
  return open ? <PurchaseContent onClose={onClose} /> : null;
};
