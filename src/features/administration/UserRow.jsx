import { IconCoins, IconPencil, IconTrash } from '@tabler/icons-react';
import { isAdmin } from '@/shared/library/api';
import { formatDateTime, formatNumber } from '@/shared/library/format';
import { Badge, Coin, Menu } from '@/shared/components/ui';

export default function UserRow({ user, onAction }) {
  const admin = isAdmin(user);
  return (
    <li className='flex min-w-0 items-center gap-3 px-4 py-3 sm:px-5'>
      <span className='grid size-9 shrink-0 place-items-center rounded-lg bg-raise text-sm font-extrabold text-lime uppercase'>{(user.username || '?')[0]}</span>
      <div className='min-w-0 flex-1'>
        <div className='flex flex-wrap items-center gap-1.5'>
          <span className='min-w-0 break-all text-sm font-bold'>{user.username || '—'}</span>
          <Badge tone={admin ? 'accent' : 'neutral'}>{admin ? 'Quản trị viên' : user.role === 'user' ? 'Người dùng' : 'Chưa rõ quyền'}</Badge>
        </div>
        <p className='mt-1 truncate text-[11px] text-mute' title={String(user.openid || '')}>{user.openid || '—'} · {formatDateTime(user.createdAt)}</p>
        <span className='mt-1 flex items-center gap-1 text-xs font-bold tabular-nums text-coin sm:hidden'><Coin size={14} />{formatNumber(user.coin)}</span>
      </div>
      <span className='hidden items-center gap-1.5 text-sm font-bold tabular-nums text-coin sm:flex'><Coin size={15} />{formatNumber(user.coin)}</span>
      <Menu items={[
        { label: 'Sửa', Icon: IconPencil, onClick: () => onAction('edit') },
        { label: 'Thêm xu', Icon: IconCoins, onClick: () => onAction('coin') },
        { label: 'Xoá', Icon: IconTrash, danger: true, onClick: () => onAction('delete') }
      ]} />
    </li>
  );
};
