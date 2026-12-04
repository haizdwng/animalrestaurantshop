import { Logo } from '@/shared/components/ui';

export default function AuthLayout({ children }) {
  return (
    <main className='relative grid min-h-dvh place-items-center px-4 py-[max(2rem,env(safe-area-inset-top))] sm:py-10'>
      <div aria-hidden='true' className='pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--color-lime)_12%,transparent),transparent_70%)]' />
      <div className='relative w-full max-w-md animate-rise'>
        <header className='mb-6 flex flex-col items-center gap-3 text-center'>
          <Logo />
          <p className='ui-description'>Quản lý tài khoản · Mua vật phẩm · Nạp xu</p>
        </header>
        <section className='ui-card space-y-4 p-4 shadow-(--ui-shadow) sm:p-7'>{children}</section>
        <footer className='mt-5 text-center text-[11px] text-mute'>Animal Restaurant Shop</footer>
      </div>
    </main>
  );
};
