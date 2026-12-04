import { IconLoader2 } from '@tabler/icons-react';
import useRequestPending from '@/shared/hooks/useRequestPending';
import { getPendingRequestCount } from '@/shared/library/api/client';

const VARIANTS = {
  solid: 'border border-transparent bg-lime text-bg hover:brightness-105',
  danger: 'border border-transparent bg-bad text-bg hover:brightness-105',
  ghost: 'border border-line bg-raise text-fg hover:border-mute hover:bg-panel',
  quiet: 'border border-transparent text-mute hover:bg-raise hover:text-fg'
};
const SIZES = { sm: 'min-h-9 px-3 text-xs', md: 'min-h-11 px-4 text-sm' };

export default function Button({ variant = 'solid', size = 'md', className = '', loading = false,
  requestAction, children, onClick, type = 'button', disabled = false, block = false, ...props }) {
  const requestPending = useRequestPending();
  const sendsRequest = requestAction ?? (type === 'submit');
  const inactive = Boolean(disabled || loading || (sendsRequest && requestPending));
  const handleClick = (event) => {
    if (inactive || (sendsRequest && getPendingRequestCount() > 0)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    };
    onClick?.(event);
  };

  return (
    <button
      {...props}
      type={type}
      onClick={handleClick}
      disabled={inactive}
      aria-busy={loading || undefined}
      data-request-action={sendsRequest ? '' : undefined}
      className={`ui-button relative inline-flex min-w-0 max-w-full cursor-pointer items-center justify-center rounded-lg font-bold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-50 ${block ? 'w-full' : ''} ${SIZES[size] || SIZES.md} ${VARIANTS[variant] || VARIANTS.solid} ${className}`}
    >
      <span className={`inline-flex min-w-0 max-w-full items-center justify-center gap-2 whitespace-normal wrap-break-word [&>svg]:shrink-0 ${loading ? 'opacity-0' : ''}`}>{children}</span>
      {loading && (
        <span aria-live='polite' className='pointer-events-none absolute inset-0 grid place-items-center'>
          <IconLoader2 size={17} className='animate-spin' aria-hidden='true' />
          <span className='sr-only'>Đang xử lý</span>
        </span>
      )}
    </button>
  );
};
