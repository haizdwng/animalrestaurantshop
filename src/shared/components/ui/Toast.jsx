import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { IconAlertTriangle, IconCircleCheck, IconInfoCircle, IconX } from '@tabler/icons-react';

const TYPES = {
  ok: { Icon: IconCircleCheck, icon: 'text-ok', bar: 'bg-ok', duration: 4500 },
  err: { Icon: IconAlertTriangle, icon: 'text-bad', bar: 'bg-bad', duration: 6000 },
  info: { Icon: IconInfoCircle, icon: 'text-lime', bar: 'bg-lime', duration: 6500 }
};

let counter = 0;
let items = [];
const subscribers = new Set();
const subscribe = (listener) => {
  subscribers.add(listener);
  return () => subscribers.delete(listener);
};
const getSnapshot = () => items;

function publish(next) {
  items = next;
  for (const listener of subscribers) listener();
};

export function toast(message, kind = 'ok') {
  if (!message) return;
  const type = Object.hasOwn(TYPES, kind) ? kind : 'info';
  const text = String(message);
  const now = Date.now();
  const current = items.filter((item) => item.expires > now);
  if (current.some((item) => item.message === text && item.kind === type)) return;
  publish([...current.slice(-3), { id: ++counter, message: text, kind: type, expires: now + TYPES[type].duration }]);
};

export function toastError(error) {
  if (!['UNAUTHORIZED', 'STALE_SESSION'].includes(error?.code)) toast(error?.message || 'Đã xảy ra lỗi', 'err');
};

export default function Toaster() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    if (!visible.length) return;
    const next = Math.min(...visible.map((item) => item.expires));
    const timer = setTimeout(() => publish(items.filter((item) => item.expires > Date.now())), Math.max(1, next - Date.now()));
    return () => clearTimeout(timer);
  }, [visible]);

  return createPortal(
    <div className='pointer-events-none fixed inset-x-0 top-0 z-[100] flex flex-col items-center gap-2 p-3 pt-[max(.75rem,env(safe-area-inset-top))] sm:items-end sm:p-5' aria-live='polite' aria-atomic='false'>
      {visible.map((item) => {
        const type = TYPES[item.kind];
        const Icon = type.Icon;
        return (
          <div key={item.id} role={item.kind === 'err' ? 'alert' : 'status'} className='pointer-events-auto relative flex w-full max-w-sm animate-toast-in items-start gap-3 overflow-hidden rounded-xl border border-line bg-panel px-3 py-3.5 shadow-(--ui-shadow)'>
            <Icon size={19} className={`mt-0.5 shrink-0 ${type.icon}`} />
            <p className='min-w-0 flex-1 wrap-break-word text-xs leading-relaxed'>{item.message}</p>
            <button type='button' aria-label='Đóng thông báo' onClick={() => publish(items.filter((entry) => entry.id !== item.id))} className='grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-mute hover:bg-raise hover:text-fg'>
              <IconX size={15} />
            </button>
            <span aria-hidden='true' className={`absolute inset-x-0 bottom-0 h-0.5 origin-left animate-toast-bar ${type.bar}`} style={{ animationDuration: `${Math.max(1, item.expires - Date.now())}ms` }} />
          </div>
        );
      })}
    </div>, document.body
  );
};
