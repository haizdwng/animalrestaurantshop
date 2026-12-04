import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { IconAt, IconFingerprint, IconId, IconLock } from '@tabler/icons-react';
import { LogoutDialog, OpenidDialog, PasswordDialog, PlayerNameDialog, UsernameDialog } from '@/features/account/ProfileDialogs';
import FieldRow from '@/features/account/FieldRow';
import ProfileCard from '@/features/account/ProfileCard';
import Transactions from '@/features/account/Transactions';
import LoginStreak from '@/features/account/LoginStreak';
import useProfileForm from '@/features/account/useProfileForm';
import GiftCodeDialog from '@/features/account/GiftCodeDialog';
import InviteCodeDialog from '@/features/account/InviteCodeDialog';
import LinkDialog from '@/features/account/LinkDialog';
import { Dialog, Skeleton } from '@/shared/components/ui';
import * as api from '@/shared/library/api';

const AvatarEditorDialog = lazy(() => import('@/features/avatar/Avatar'));
function AvatarLoading({ onClose }) {
  return <Dialog open title='Chỉnh sửa ảnh đại diện' size='full' fullHeight onClose={onClose}>
    <div aria-busy='true' aria-label='Đang tải trình chỉnh sửa ảnh' className='grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]'>
      <div className='space-y-3'><Skeleton className='mx-auto aspect-square w-full max-w-sm rounded-2xl' /><Skeleton className='h-11 w-full' /></div>
      <div className='space-y-3'><Skeleton className='h-11 w-full' /><div className='grid grid-cols-4 gap-2'>{Array.from({ length: 12 }, (_, i) => <Skeleton key={i} className='aspect-square w-full rounded-xl' />)}</div></div>
    </div>
  </Dialog>;
};

export default function Account({ user, onUser, onLogout, onRefresh, checkin }) {
  const form = useProfileForm(onUser);
  const { show } = form;
  const [linkDialog, setLinkDialog] = useState(null);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const openLink = useCallback((kind, title, request) => setLinkDialog({ kind, title, request }), []);

  useEffect(() => { onRefresh(); }, [onRefresh]);

  return (
    <div className='app-screen space-y-5'>
      <header><h1 className='ui-heading'>Tài khoản</h1><p className='ui-description mt-1'>Thông tin cá nhân, điểm danh và lịch sử giao dịch.</p></header>
      <div className='grid min-w-0 gap-4 md:grid-cols-[minmax(240px,300px)_minmax(0,1fr)] md:gap-6'>
        <div className='min-w-0 space-y-4 md:self-start lg:sticky lg:top-20'>
          <ProfileCard user={user} onEditAvatar={() => setAvatarOpen(true)} onLogout={() => show('logout')} onRedeemGiftCode={() => show('giftcode')} onRedeemInvite={() => show('invite')} onFriendLink={() => openLink('friend', 'Liên kết kết bạn', api.getFriendLink)} onBuffetLink={() => openLink('buffet', 'Liên kết làm thêm', api.getBuffetLink)} />
          <LoginStreak checkin={checkin} onClaim={checkin?.claim} onUser={onUser} />
        </div>
        <div className='min-w-0 space-y-4'>
          <section className='ui-card overflow-hidden'>
            <h2 className='border-b border-line px-4 py-3 text-xs font-bold sm:px-5'>Thông tin đăng nhập</h2>
            <div className='divide-y divide-line'>
              <FieldRow Icon={IconAt} label='Tên đăng nhập' onEdit={() => show('username', { value: user.username })}>{user.username}</FieldRow>
              <FieldRow Icon={IconId} label='Tên người chơi' onEdit={() => show('playerName', { value: user.playerName })}>{user.playerName}</FieldRow>
              <FieldRow Icon={IconLock} label='Mật khẩu' onEdit={() => show('password')}><span className='tracking-widest'>••••••••</span></FieldRow>
              <FieldRow Icon={IconFingerprint} label='Mã người chơi' onEdit={() => show('openid')}>{user.openid}</FieldRow>
            </div>
          </section>
          <Transactions onPaid={onRefresh} />
        </div>
      </div>
      {avatarOpen && <Suspense fallback={<AvatarLoading onClose={() => setAvatarOpen(false)} />}><AvatarEditorDialog onUser={onUser} onClose={() => setAvatarOpen(false)} /></Suspense>}
      <UsernameDialog form={form} user={user} />
      <PlayerNameDialog form={form} />
      <PasswordDialog form={form} />
      <OpenidDialog form={form} user={user} />
      <LogoutDialog form={form} user={user} onLogout={onLogout} />
      <GiftCodeDialog open={form.open === 'giftcode'} onClose={form.close} onUser={onUser} />
      <InviteCodeDialog open={form.open === 'invite'} onClose={form.close} user={user} onUser={onUser} />
      <LinkDialog open={!!linkDialog} title={linkDialog?.title} request={linkDialog?.request} onClose={() => setLinkDialog(null)} />
    </div>
  );
};
