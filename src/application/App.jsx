import '@/styles/upgrade.css';
import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Toaster } from '@/shared/components/ui';
import { getPendingCoinRequestCount, getPendingRequestCount, isAdmin, subscribeToRequests } from '@/shared/library/api';
import { getSessionGeneration } from '@/shared/library/api/client';
import { DEFAULT_TAB, getNavigationItemsForRole, getLoginDestination, getRequestedDestination } from '@/shared/configuration/navigation';
import AppHeader from '@/shared/components/layout/AppHeader';
import BottomNav from '@/shared/components/layout/BottomNav';
import BootScreen from '@/shared/components/layout/BootScreen';
import CommandDialog from '@/shared/components/layout/CommandDialog';
import useSession from '@/shared/hooks/useSession';
import useShop from '@/shared/hooks/useShop';
import useCheckin from '@/shared/hooks/useCheckin';
import useSessionCart from '@/shared/hooks/useSessionCart';
import RouteBoundary, { PageLoading } from '@/application/RouteBoundary';

const Auth = lazy(() => import('@/features/authentication/Auth'));
const Shop = lazy(() => import('@/features/shop/Shop'));
const Account = lazy(() => import('@/features/account/Account'));
const AdminPanel = lazy(() => import('@/features/administration/AdminPanel'));
const AdminGiftCodes = lazy(() => import('@/features/administration/GiftCodes'));
const AdminUsers = lazy(() => import('@/features/administration/Users'));
const AdminPlayers = lazy(() => import('@/features/administration/Players'));
const AdminData = lazy(() => import('@/features/administration/Data'));

const AUTHENTICATION_PATHS = ['/login', '/register', '/forgot'];

function StartRoute() {
  const location = useLocation();
  return <Navigate to={getRequestedDestination(location.search)} replace />;
};

function PlayerRouteRedirect() {
  const { openid } = useParams();
  return <Navigate to={`/administrator/players/${encodeURIComponent(openid)}/player`} replace />;
};

function AdminPlayerRoute() {
  const { openid } = useParams();
  return <AdminPlayers key={openid || 'list'} />;
};

function AppContent() {
  const session = useSession();
  const [commandOpen, setCommandOpen] = useState(false);
  const { status, user, setUser, refreshUser } = session;
  const location = useLocation();
  const navigate = useNavigate();
  const pendingRequestCount = useSyncExternalStore(subscribeToRequests, getPendingRequestCount, getPendingRequestCount);
  const pendingCoinRequestCount = useSyncExternalStore(subscribeToRequests, getPendingCoinRequestCount, getPendingCoinRequestCount);
  const pathSegment = location.pathname.split('/').filter(Boolean)[0];
  const current = pathSegment || DEFAULT_TAB;
  const admin = isAdmin(user);
  const identity = status === 'authed' && user ? JSON.stringify([getSessionGeneration(), user.id, user.openid]) : null;
  const cartState = useSessionCart(identity);
  const { shop, load: loadShop, applyPurchase: updateShopAfterPurchase } = useShop(status === 'authed' && pathSegment === 'shop', admin, identity);
  const checkin = useCheckin(status === 'authed', identity);

  useEffect(() => {
    const preventDuplicateSubmit = (event) => {
      if (getPendingRequestCount() === 0 || event.target.closest('[data-local-submit]')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    document.addEventListener('submit', preventDuplicateSubmit, true);
    return () => document.removeEventListener('submit', preventDuplicateSubmit, true);
  }, []);

  useEffect(() => {
    if (status !== 'authed') { setCommandOpen(false); return; }
    const keyDown = (event) => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.key.toLowerCase() !== 'k' || event.repeat || event.target.closest?.('.monaco-editor')) return;
      if (document.querySelector('[data-dialog-layer]')) return;
      event.preventDefault();
      setCommandOpen(true);
    };
    document.addEventListener('keydown', keyDown);
    return () => document.removeEventListener('keydown', keyDown);
  }, [status]);

  useEffect(() => setCommandOpen(false), [location.pathname]);

  if (status === 'checking') {
    return (
      <div>
        <Toaster />
        <BootScreen error={session.bootError} onRetry={session.boot} onSwitchAccount={session.abandonBoot} />
      </div>
    );
  };

  if (status === 'guest') {
    if (!AUTHENTICATION_PATHS.includes(location.pathname)) return <Navigate to={getLoginDestination(location)} replace />;
    return (
      <div>
        <Toaster />
        <RouteBoundary resetKey={location.pathname}>
          <Suspense fallback={<PageLoading />}>
            <Auth onAuthed={(nextUser) => {
              const destination = getRequestedDestination(location.search);
              session.signIn(nextUser);
              navigate(destination, { replace: true });
            }} />
          </Suspense>
        </RouteBoundary>
      </div>
    );
  };

  if (AUTHENTICATION_PATHS.includes(location.pathname)) return <Navigate to={getRequestedDestination(location.search)} replace />;
  const navigationItems = getNavigationItemsForRole(admin);
  const activeTab = navigationItems.some(([key]) => key === current) ? current : DEFAULT_TAB;

  return (
    <div
      className='min-h-dvh pb-[calc(var(--app-bottom-nav-h)+env(safe-area-inset-bottom))] md:pb-0'
      style={{ '--app-header-h': '3.5rem', '--app-bottom-nav-h': '4rem' }}
    >
      <Toaster />
      <AppHeader
        nav={navigationItems}
        current={activeTab}
        onNavigate={(next) => navigate(`/${next}`)}
        onCommand={() => setCommandOpen(true)}
        coins={user.coins}
        syncing={pendingRequestCount > 0}
        coinSyncing={pendingCoinRequestCount > 0}
        onRefresh={() => refreshUser({ coin: true })}
        badgeKeys={checkin.showBadge ? ['user'] : []}
      />
      <a href='#main-content' onClick={(event) => { event.preventDefault(); document.getElementById('main-content')?.focus(); }} className='sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-40 focus:rounded-lg focus:bg-lime focus:p-3 focus:text-bg'>Bỏ qua điều hướng</a>
      <main id='main-content' tabIndex={-1} className='mx-auto w-full max-w-7xl outline-none'>
        <RouteBoundary resetKey={location.pathname}>
          <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route path='/' element={<StartRoute />} />
              <Route path='/shop/:section?' element={
                <Shop
                  key={identity}
                  user={user}
                  onUser={setUser}
                  shop={shop}
                  cartState={cartState}
                  onReload={loadShop}
                  onRefresh={refreshUser}
                  onPurchase={updateShopAfterPurchase}
                />
              } />
              <Route path='/administrator' element={admin ? <AdminPanel key={identity} /> : <Navigate to='/shop' replace />}>
                <Route index element={<Navigate to='giftcodes' replace />} />
                <Route path='giftcodes' element={<AdminGiftCodes />} />
                <Route path='users' element={<AdminUsers />} />
                <Route path='players' element={<AdminPlayerRoute />} />
                <Route path='players/:openid' element={<PlayerRouteRedirect />} />
                <Route path='players/:openid/:section' element={<AdminPlayerRoute />} />
                <Route path='data/:section?' element={<AdminData />} />
                <Route path='*' element={<Navigate to='/administrator/giftcodes' replace />} />
              </Route>
              <Route path='/user' element={
                <Account
                  key={identity}
                  user={user}
                  onUser={setUser}
                  onRefresh={refreshUser}
                  onLogout={session.logout}
                  checkin={checkin}
                />
              } />
              <Route path='*' element={<Navigate to='/shop' replace />} />
            </Routes>
          </Suspense>
        </RouteBoundary>
      </main>
      <CommandDialog open={commandOpen} nav={navigationItems} tabs={shop.tabs || []} current={location.pathname} onClose={() => setCommandOpen(false)} onNavigate={navigate} />
      <BottomNav
        nav={navigationItems}
        current={activeTab}
        onNavigate={(next) => navigate(`/${next}`)}
        badgeKeys={checkin.showBadge ? ['user'] : []}
      />
    </div>
  );
};

export default function App() {
  return <AppContent />;
};
