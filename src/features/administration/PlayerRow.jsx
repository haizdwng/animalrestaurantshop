import { IconPencil, IconStar, IconInfoCircle, IconThumbUp, IconStarFilled } from '@tabler/icons-react';
import { Menu, Skeleton } from '@/shared/components/ui';
import { formatNumber } from '@/shared/library/format';
import Tile from '@/features/shop/Tile';

export default function PlayerRow({ player, onAction }) {
  return (
    <li className='flex min-w-0 items-center gap-3 px-4 py-3 sm:px-5'>
      <Tile p={{ name: player.nickName, image: player.avatarUrl }} />
      <div className='min-w-0 flex-1'>
        <p className='break-words text-sm font-bold'>{player.nickName || 'Chưa đặt tên'}</p>
        <p className='mt-0.5 truncate text-[11px] text-mute' title={player.openid}>{player.openid || 'Không có mã người chơi'}</p>
        <span className='mt-1 flex items-center gap-1 text-xs font-bold text-lime sm:hidden'><IconStarFilled size={14} />{formatNumber(player.starSum)}</span>
      </div>
      <span className='hidden min-w-0 shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-lime sm:flex'>
        <IconStarFilled size={14} className='shrink-0' />{formatNumber(player.starSum)}
      </span>
      <Menu items={[
        { label: 'Sửa', Icon: IconPencil, onClick: () => onAction('edit') },
        { label: 'Thêm sao', Icon: IconStar, onClick: () => onAction('star') },
        { label: 'Thêm lượt thích', Icon: IconThumbUp, onClick: () => onAction('like') },
        { label: 'Xem thông tin', Icon: IconInfoCircle, onClick: () => onAction('info') }
      ]} />
    </li>
  );
};

export function PlayerRowSkeleton() {
  return (
    <li aria-hidden='true' className='flex min-w-0 items-center gap-3 px-4 py-3 sm:px-5'>
      <Skeleton className='size-12 shrink-0 rounded-xl' />
      <div className='min-w-0 flex-1 space-y-1.5'>
        <Skeleton className='h-3.5 w-2/5' />
        <Skeleton className='h-2.5 w-3/5' />
        <Skeleton className='h-3 w-16 sm:hidden' />
      </div>
      <div className='hidden items-center gap-1.5 sm:flex'>
        <Skeleton className='size-3.5 shrink-0 rounded-sm' />
        <Skeleton className='h-3.5 w-14' />
      </div>
      <Skeleton className='size-9 shrink-0 rounded-lg' />
    </li>
  );
};
