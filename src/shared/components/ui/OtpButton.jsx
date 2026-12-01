import { useEffect, useRef, useState } from 'react';
import { IconLoader2, IconSend } from '@tabler/icons-react';
import { toast, toastError } from '@/shared/components/ui/Toast';
import useRequestPending from '@/shared/hooks/useRequestPending';
import { getPendingRequestCount } from '@/shared/library/api/client';

const COOLDOWN_MS = 60_000;
const cooldowns = new Map();

export default function OtpButton({ send, target, onSent, check, requestKey = target }) {
  const [now, setNow] = useState(Date.now);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const mounted = useRef(true);
  const latest = useRef({ target, requestKey, onSent });
  latest.current = { target, requestKey, onSent };
  const requestPending = useRequestPending();
  const key = String(target || '').trim();
  const left = Math.max(0, Math.ceil(((cooldowns.get(key) || 0) - now) / 1000));

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  useEffect(() => { setNow(Date.now()); }, [key]);
  useEffect(() => {
    if (!left) return;
    const timer = setTimeout(() => setNow(Date.now()), 1000);
    return () => clearTimeout(timer);
  }, [left, now]);

  const sendCode = async () => {
    if (!key || busyRef.current || getPendingRequestCount() > 0 || (cooldowns.get(key) || 0) > Date.now()) return;
    if (check && !check()) return;
    busyRef.current = true;
    setBusy(true);

    try {
      const response = await send();
      const serverTime = new Date(response.resendAt).getTime();
      cooldowns.set(key, Number.isFinite(serverTime) && serverTime > Date.now() ? serverTime : Date.now() + COOLDOWN_MS);
      if (!mounted.current) return;
      setNow(Date.now());
      if (latest.current.requestKey === requestKey && latest.current.target === target) {
        toast(response.message || 'Đã gửi mã xác thực', 'info');
        latest.current.onSent?.();
      } else {
        toast('Mã đã gửi cho thông tin trước khi chỉnh sửa. Hãy kiểm tra lại thông tin.', 'info');
      };
    } catch (error) {
      const retryTime = new Date(error.retryAt).getTime();
      if (Number.isFinite(retryTime) && retryTime > Date.now()) cooldowns.set(key, retryTime);
      if (mounted.current) {
        setNow(Date.now());
        toastError(error);
      };
    } finally {
      busyRef.current = false;
      if (mounted.current) setBusy(false);
      for (const [id, until] of cooldowns) if (until <= Date.now()) cooldowns.delete(id);
    };
  };

  return (
    <button
      type='button'
      onClick={sendCode}
      disabled={!key || requestPending || busy || left > 0}
      data-request-action=''
      aria-label={left > 0 ? `Gửi lại mã sau ${left} giây` : 'Gửi mã xác thực'}
      aria-busy={busy || undefined}
      title={left > 0 ? `Có thể gửi lại sau ${left} giây` : 'Gửi mã xác thực'}
      className='m-1 inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md bg-lime px-2.5 text-[11px] leading-none font-bold whitespace-nowrap text-bg hover:brightness-110 disabled:cursor-not-allowed disabled:bg-raise disabled:text-mute sm:px-3'
    >
      {busy ? <IconLoader2 size={14} className='animate-spin' aria-hidden='true' /> : <IconSend size={14} className='shrink-0' aria-hidden='true' />}
      <span>
        {busy ? 'Đang gửi…' : left ? `${left}s` : <><span className='sm:hidden'>Gửi mã</span><span className='hidden sm:inline'>Gửi mã xác thực</span></>}
      </span>
    </button>
  );
};
