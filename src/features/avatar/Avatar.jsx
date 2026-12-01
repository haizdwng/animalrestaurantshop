import { useMemo, useRef, useState } from 'react';
import { IconDownload, IconUserCheck } from '@tabler/icons-react';
import { Button, Dialog, toast, toastError } from '@/shared/components/ui';
import { EXPORT_SIZE } from '@/features/avatar/config';
import { prepareAvatarPhoto } from '@/features/avatar/avatarPhoto';
import { renderAvatarToBlob } from '@/features/avatar/avatarRendering';
import AssetPicker from '@/features/avatar/AssetPicker';
import AvatarStage from '@/features/avatar/AvatarStage';
import AvatarToolbar from '@/features/avatar/AvatarToolbar';
import useAvatarEditorState from '@/features/avatar/useAvatarEditorState';
import { getSessionGeneration } from '@/shared/library/api/client';
import * as api from '@/shared/library/api';

export default function Avatar({ onUser, onClose }) {
  const { doc, selected, selectedId, canUndo, canRedo, dispatch } = useAvatarEditorState();
  const [tab, setTab] = useState(() => doc.photo ? 'itemA' : 'role');
  const [tool, setTool] = useState('select');
  const [brush, setBrush] = useState({ size: 16, opacity: 100, color: '#d4ff3a' });
  const [eraserSize, setEraserSize] = useState(32);
  const [busy, setBusy] = useState('');
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const running = useRef(false);
  const locked = Boolean(busy);
  const itemKey = useMemo(() => doc.items.map((item) => item.src).join('|'), [doc.items]);

  const guardedDispatch = (action) => {
    if (!running.current) dispatch(action);
  };

  const uploadPhoto = async (file) => {
    if (running.current) return;
    running.current = true;
    setBusy('photo');
    try {
      const photo = await prepareAvatarPhoto(file);
      dispatch({ type: 'photo', photo });
      setTab('itemA');
      setTool('select');
      toast('Đã chọn ảnh · bạn có thể tiếp tục thêm phụ kiện');
    } catch (error) {
      toastError(error);
    } finally {
      running.current = false;
      setBusy('');
    };
  };

  const run = async (mode, task) => {
    if (running.current || (mode === 'upload' && api.getPendingRequestCount() > 0)) return;
    const session = getSessionGeneration();
    running.current = true;
    setBusy(mode);
    setProgress(0);
    setProgressMessage('Đang chuẩn bị ảnh');
    try {
      const blob = await renderAvatarToBlob(doc, EXPORT_SIZE);
      if (session !== getSessionGeneration()) return;
      await task(blob);
    } catch (error) {
      toastError(error);
    } finally {
      running.current = false;
      setBusy('');
      setProgress(0);
      setProgressMessage('');
    };
  };

  const useAsAvatar = () => run('upload', async (blob) => {
    const response = await api.updateAvatar(blob, (value, message) => {
      if (Number.isFinite(value)) setProgress((previous) => Math.max(previous, Math.min(100, value)));
      if (typeof message === 'string') setProgressMessage(message);
    });
    if (response.user) onUser(response.user);
    toast(response.message || 'Đã đổi ảnh đại diện');
    if (response.refreshFailed) toast('Ảnh đã lưu nhưng chưa tải được hồ sơ mới. Hãy cập nhật lại tài khoản.', 'info');
    onClose();
  });

  const download = () => run('download', (blob) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `avatar.${Date.now()}.png`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  const selectTool = (nextTool) => {
    setTool(nextTool);
    if (nextTool !== 'select') guardedDispatch({ type: 'select', id: null });
  };

  const footer = (
    <>
      {busy === 'upload' && (
        <div className='mb-3 space-y-1.5' aria-live='polite'>
          <div className='flex items-center justify-between gap-3 text-xs'><span className='min-w-0 wrap-break-word text-mute'>{progressMessage}</span><span className='shrink-0 font-semibold tabular-nums'>{progress}%</span></div>
          <div
            className='h-1.5 overflow-hidden rounded-full bg-bg'
            role='progressbar'
            aria-label='Tiến trình cập nhật ảnh'
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          ><div className='h-full rounded-full bg-lime transition-[width] duration-300 ease-out' style={{ width: `${progress}%` }} /></div>
        </div>
      )}
      <div className='flex flex-wrap items-center justify-end gap-2'>
        <Button variant='ghost' size='sm' disabled={locked} onClick={onClose}>Hủy</Button>
        <Button
          variant='ghost'
          size='sm'
          loading={busy === 'download'}
          disabled={locked}
          onClick={download}
          title='Tải ảnh PNG về máy'
        ><IconDownload size={17} /> Tải về</Button>
        <Button size='sm' requestAction loading={busy === 'upload'} disabled={locked} onClick={useAsAvatar}><IconUserCheck size={17} /> Đặt làm ảnh đại diện</Button>
      </div>
    </>
  );

  return (
    <Dialog
      open
      title='Chỉnh sửa ảnh đại diện'
      size='full'
      fullHeight
      closeDisabled={locked}
      onClose={onClose}
      bodyClassName='lg:overflow-hidden'
      footer={footer}
    >
      <div
        data-avatar-editor=''
        inert={locked || undefined}
        className={`flex min-h-full flex-col gap-4 p-3 sm:p-4 lg:grid lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,355px)_minmax(0,1fr)] ${locked ? 'opacity-65' : ''}`}
      >
        <aside className='min-w-0 space-y-3 rounded-xl border border-line bg-bg p-3 sm:p-4 lg:min-h-0 lg:overflow-y-auto'>
          <div className='mx-auto w-full max-w-[min(52dvh,15rem)] sm:max-w-[min(52dvh,20rem)] lg:max-w-full'>
            <AvatarStage
              doc={doc}
              selectedId={selectedId}
              dispatch={guardedDispatch}
              tool={tool}
              brush={brush}
              eraserSize={eraserSize}
            />
          </div>
          <AvatarToolbar
            disabled={locked}
            doc={doc}
            selected={selected}
            canUndo={canUndo}
            canRedo={canRedo}
            dispatch={guardedDispatch}
            tool={tool}
            onTool={selectTool}
            brush={brush}
            onBrush={setBrush}
            eraserSize={eraserSize}
            onEraserSize={setEraserSize}
          />
        </aside>
        <section className='flex min-h-76 min-w-0 flex-1 flex-col rounded-xl border border-line bg-panel p-3 lg:min-h-0 lg:overflow-hidden'>
          <AssetPicker
            tab={tab}
            onTab={setTab}
            role={doc.role}
            emoji={doc.emoji}
            background={doc.background}
            photo={doc.photo}
            itemKey={itemKey}
            dispatch={guardedDispatch}
            onPhoto={uploadPhoto}
            uploading={busy === 'photo'}
            disabled={locked}
          />
        </section>
      </div>
    </Dialog>
  );
};
