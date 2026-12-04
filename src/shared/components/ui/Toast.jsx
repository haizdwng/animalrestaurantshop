import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { IconAlertTriangle, IconCircleCheck, IconInfoCircle, IconX } from '@tabler/icons-react';

const TYPES = {
  ok: { Icon: IconCircleCheck, icon: 'text-ok', bar: 'bg-ok', duration: 5000 },
  err: { Icon: IconAlertTriangle, icon: 'text-bad', bar: 'bg-bad', duration: 8500 },
  info: { Icon: IconInfoCircle, icon: 'text-lime', bar: 'bg-lime', duration: 6500 }
};
let counter = 0;
let items = [];
const subscribers = new Set();
const subscribe = (listener) => { subscribers.add(listener); return () => subscribers.delete(listener); };
const getSnapshot = () => items;
const alive = (item, now) => item.paused || item.expires > now;
function publish(next) { items = next; for (const listener of subscribers) listener(); };
function remove(id) { publish(items.filter((item) => item.id !== id)); };
function pause(id, reason, active) {
  const now = Date.now();
  const entry = items.find((item) => item.id === id);
  if (!entry) return;
  const reasons = new Set(entry.reasons);
  if (active) reasons.add(reason); else reasons.delete(reason);
  const paused = reasons.size > 0;
  const remaining = entry.paused ? entry.remaining : Math.max(0, entry.expires - now);
  publish(items.map((item) => item.id === id ? { ...item, reasons: [...reasons], paused, remaining, expires: paused ? item.expires : now + remaining } : item));
};
export function toast(message, kind = 'ok') {
  if (!message) return;
  const type = Object.hasOwn(TYPES, kind) ? kind : 'info';
  const text = String(message);
  const now = Date.now();
  const current = items.filter((item) => alive(item, now));
  if (current.some((item) => item.message === text && item.kind === type)) return;
  publish([...current.slice(-3), { id: ++counter, message: text, kind: type, expires: now + TYPES[type].duration, remaining: TYPES[type].duration, paused: false, reasons: [] }]);
};
export function toastError(error) {
  if (!['UNAUTHORIZED', 'STALE_SESSION', 'ABORTED'].includes(error?.code)) toast(error?.message || 'Đã xảy ra lỗi', 'err');
};
export default function Toaster() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    const running = visible.filter((item) => !item.paused);
    if (!running.length) return;
    const next = Math.min(...running.map((item) => item.expires));
    const timer = setTimeout(() => publish(items.filter((item) => alive(item, Date.now()))), Math.max(1, next - Date.now()));
    return () => clearTimeout(timer);
  }, [visible]);
  return createPortal(
    <div className='pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+3.75rem)] z-[110] flex max-h-[calc(100dvh-9rem)] flex-col items-center gap-2 overflow-y-auto px-3 sm:inset-x-auto sm:right-4 sm:w-[23rem] sm:items-end sm:px-0' aria-label='Thông báo'>
      {visible.map((item) => {
        const type = TYPES[item.kind], Icon = type.Icon;
        return (
          <div key={item.id} onMouseEnter={() => pause(item.id, 'hover', true)} onMouseLeave={() => pause(item.id, 'hover', false)} onFocusCapture={() => pause(item.id, 'focus', true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) pause(item.id, 'focus', false); }} className='pointer-events-auto relative flex w-full max-w-sm shrink-0 animate-toast-in items-start gap-3 overflow-hidden rounded-xl border border-line bg-panel px-3 py-3.5 shadow-(--ui-shadow)'>
            <Icon size={20} className={`mt-0.5 shrink-0 ${type.icon}`} aria-hidden='true' />
            <p role={item.kind === 'err' ? 'alert' : 'status'} className='min-w-0 flex-1 wrap-break-word text-xs leading-relaxed'>{item.message}</p>
            <button type='button' aria-label='Đóng thông báo' onClick={() => remove(item.id)} className='grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-mute hover:bg-raise hover:text-fg'><IconX size={16} /></button>
            <span aria-hidden='true' className={`absolute inset-x-0 bottom-0 h-0.5 origin-left animate-toast-bar ${type.bar}`} style={{ animationDuration: `${type.duration}ms`, animationDelay: `-${Math.max(0, type.duration - (item.paused ? item.remaining : item.expires - Date.now()))}ms`, animationPlayState: item.paused ? 'paused' : 'running' }} />
          </div>
        );
      })}
    </div>, document.body
  );
};
