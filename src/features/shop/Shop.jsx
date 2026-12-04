import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { IconPlayerPlay, IconRefresh, IconShoppingCart, IconTrash } from '@tabler/icons-react';
import { formatNumber } from '@/shared/library/format';
import { Button, Coin, ErrorState, toast, toastError } from '@/shared/components/ui';
import usePaginatedData from '@/shared/hooks/usePaginatedData';
import useRequestPending from '@/shared/hooks/useRequestPending';
import { matchesShopFilter, ownershipStatus } from '@/features/shop/shopFilters';
import * as api from '@/shared/library/api';
import TopUp from '@/shared/components/payment/TopUp';
import { TOPUP } from '@/features/shop/config';
import { matches, searchText } from '@/features/shop/shopUtilities';
import {
  planCategoryCart,
  cartLineId,
  cartPayload,
  cartTotal,
  createCartLine,
  isAvailable,
  minimumSubtotal,
  putManyInCart,
  removeCategoryFromCart,
  resolveCart
} from '@/features/shop/cartUtils';
import BuyDialog from '@/features/shop/BuyDialog';
import CartDialog from '@/features/shop/CartDialog';
import CategoryNav from '@/features/shop/CategoryNav';
import EmptyProducts from '@/features/shop/EmptyProducts';
import ProductItem from '@/features/shop/ProductItem';
import ShopSkeleton from '@/features/shop/ShopSkeleton';
import ShopToolbar from '@/features/shop/ShopToolbar';
import GuideVideoDialog from '@/features/shop/GuideVideoDialog';
import PurchaseDoneDialog from '@/features/shop/PurchaseDoneDialog';

const START_VIDEO = `${import.meta.env.BASE_URL}videos/start.mp4`;
const EMPTY = [];
const quantityId = (category, key) => JSON.stringify([category, key]);

export default function Shop({ user, onUser, shop, cartState, onReload, onRefresh, onPurchase }) {
  const navigate = useNavigate();
  const requestPending = useRequestPending();
  const { section } = useParams();
  const { cart, setCart, buying, setBuying, uncertain, setUncertain } = cartState;
  const tabs = shop.tabs || EMPTY;
  const tabId = section || tabs[0]?.id || null;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [now, setNow] = useState(Date.now);
  const [editing, setEditing] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [guide, setGuide] = useState(false);
  const [done, setDone] = useState(false);
  const mounted = useRef(false);
  const maxQuantity = api.isAdmin(user) ? api.ADMIN_MAX_QTY : api.MAX_QTY;
  const selectTab = (next) => navigate(`/shop/${encodeURIComponent(next)}`);

  useEffect(() => {
    mounted.current = true;
    const refreshClock = () => setNow(Date.now());
    const interval = window.setInterval(refreshClock, 30000);
    window.addEventListener('focus', refreshClock);
    document.addEventListener('visibilitychange', refreshClock);
    return () => {
      mounted.current = false;
      window.clearInterval(interval);
      window.removeEventListener('focus', refreshClock);
      document.removeEventListener('visibilitychange', refreshClock);
    };
  }, []);

  useEffect(() => {
    if (!tabs.length || section === TOPUP) return;
    if (!section || !tabs.some((tab) => tab.id === section)) navigate(`/shop/${encodeURIComponent(tabs[0].id)}`, { replace: true });
  }, [tabs, section, navigate]);

  const topup = tabId === TOPUP;
  const current = tabs.find((tab) => tab.id === tabId);
  const editingCategory = tabs.find((tab) => tab.id === editing?.category?.id);
  const editingItem = editingCategory?.products.find((product) => product.key === editing?.item?.key);

  useEffect(() => {
    if (editing && shop.tabs && !editingItem) setEditing(null);
  }, [editing, editingItem, shop.tabs]);

  const needle = searchText(query);
  const entries = useMemo(() => resolveCart(cart, shop.tabs, maxQuantity, now), [cart, shop.tabs, maxQuantity, now]);
  const total = cartTotal(entries);
  const quantities = useMemo(() => {
    const map = new Map();
    for (const entry of entries) {
      const id = quantityId(entry.category, entry.key);
      map.set(id, (map.get(id) || 0) + entry.purchased);
    };
    return map;
  }, [entries]);

  const filtered = useMemo(() => new Map(tabs.map((tab) => [tab.id, tab.products.filter((product) => (
    matches(product, needle) && matchesShopFilter(product, filter, { cart, category: tab.id, accountLimit: maxQuantity, now })
  ))])), [tabs, needle, filter, cart, maxQuantity, now]);
  const products = filtered.get(tabId) || EMPTY;
  const hits = useMemo(() => Object.fromEntries([...filtered].map(([id, nodes]) => [id, nodes.length])), [filtered]);
  const { rows: productRows, pager: productPager } = usePaginatedData(products, JSON.stringify([tabId, needle, filter]));
  const categoryProducts = current?.products || EMPTY;
  const ownedCount = useMemo(() => categoryProducts.filter((product) => ownershipStatus(product) === true).length, [categoryProducts]);
  const eligible = useMemo(() => categoryProducts.filter(node => isAvailable(node, maxQuantity, now)), [categoryProducts, now, maxQuantity]);
  const addedKeys = useMemo(() => new Set(cart.filter(line => line.category === tabId).map(line => line.key)), [cart, tabId]);
  const categoryAdded = eligible.filter(node => addedKeys.has(node.key)).length;
  const categoryLines = cart.filter(line => line.category === tabId).length;
  const catalogReady = shop.ready === true && !shop.loading && !shop.error && Array.isArray(shop.tabs);
  const cartReady = catalogReady && !uncertain;
  const validBalance = Number.isSafeInteger(user.coins) && user.coins >= 0;
  const canPurchase = cartReady && entries.length > 0 && entries.length <= 5000
    && entries.every((entry) => !entry.invalid) && Number.isSafeInteger(total)
    && validBalance && total <= user.coins && cartPayload(entries).length <= 5000
    && new TextEncoder().encode(JSON.stringify({ items: cartPayload(entries) })).byteLength <= 1024 * 1024 && !requestPending;

  const addToCart = (selection, replaceLineId = null) => {
    if (buying || !catalogReady) return;
    try {
      const baseline = replaceLineId ? cart.filter((entry) => cartLineId(entry) !== replaceLineId) : cart;
      const lines = Array.isArray(selection) ? selection : [selection];
      const next = putManyInCart(baseline, lines, shop.tabs, maxQuantity, Date.now());
      if (replaceLineId && lines.length === 1) {
        const original = cart.findIndex(entry => cartLineId(entry) === replaceLineId);
        const replacement = next.findIndex(entry => cartLineId(entry) === cartLineId(lines[0]));
        if (original >= 0 && replacement >= 0 && original !== replacement) {
          const [updated] = next.splice(replacement, 1);
          next.splice(Math.min(original, next.length), 0, updated);
        };
      };
      setCart(next);
      setEditing(null);
      if (editing?.line) setCartOpen(true);
      toast('Đã cập nhật giỏ hàng');
    } catch (error) {
      toastError(error);
    };
  };

  const addAllCategory = () => {
    if (!current || !catalogReady || buying || !eligible.length) return;
    try {
      const plan = planCategoryCart(cart, current.id, categoryProducts, shop.tabs, maxQuantity, Date.now());
      setCart(plan.cart);
      const changes = plan.added + plan.updated;
      toast(changes ? `Đã thêm ${plan.added}, cập nhật tối đa ${plan.updated} dòng${plan.skipped ? ` · Bỏ qua ${plan.skipped} do giới hạn` : ''}` : 'Các lựa chọn hợp lệ đã đạt mức tối đa', changes ? 'ok' : 'info');
    } catch (error) {
      toastError(error);
    };
  };

  const clearCategory = () => {
    if (buying || !current) return;
    setCart(removeCategoryFromCart(cart, current.id));
    toast('Đã xóa vật phẩm thuộc danh mục khỏi giỏ');
  };

  const removeFromCart = (id) => {
    if (buying) return;
    const next = cart.filter((entry) => cartLineId(entry) !== id);
    setCart(next);
    // Keep the cart open so its empty state is visible after removing the last line.
  };

  const clearCart = () => {
    if (buying) return;
    setCart([]);
  };

  const updateAmount = (id, amount) => {
    if (buying) return;
    const line = cart.find(entry => cartLineId(entry) === id);
    if (!line || !catalogReady) return;
    try {
      setCart(putManyInCart(cart, [{ ...line, amount }], shop.tabs, maxQuantity, Date.now()));
    } catch (error) {
      toastError(error);
    };
  };

  const editEntry = (entry) => {
    const category = tabs.find((tab) => tab.id === entry.category);
    if (buying || !category || !entry.node) return;
    setEditing({ item: entry.node, category, line: entry });
  };

  const reconcile = async () => {
    if (buying || api.getPendingRequestCount() > 0) return;
    const result = await onReload?.();
    if (!result) return;
    const updatedUser = await onRefresh?.({ coin: true });
    if (!updatedUser) return;
    setUncertain(false);
    toast('Đã cập nhật dữ liệu. Kiểm tra vật phẩm và số xu trước khi đặt đơn mới.', 'info');
  };

  const purchase = async () => {
    if (!canPurchase || buying || api.getPendingRequestCount() > 0) return;
    const fresh = resolveCart(cart, shop.tabs, maxQuantity, Date.now());
    const payload = cartPayload(fresh);
    const freshTotal = cartTotal(fresh);
    if (fresh.some((entry) => entry.invalid) || !Number.isSafeInteger(freshTotal) || freshTotal > user.coins || freshTotal !== total || payload.length > 5000 || new TextEncoder().encode(JSON.stringify({ items: payload })).byteLength > 1024 * 1024) {
      setNow(Date.now());
      toast('Giỏ hàng đã thay đổi; hãy kiểm tra lại', 'err');
      return;
    };
    setBuying(true);
    try {
      const response = await api.buy(payload);
      if (Number.isSafeInteger(response.coin) && response.coin >= 0) onUser({ coin: response.coin, coins: response.coin });
      setCart([]);
      setUncertain(false);
      if (mounted.current) {
        setCartOpen(false);
        setDone(true);
      };
      toast(response.message || 'Mua thành công');
      await onPurchase?.();
      if (!Number.isSafeInteger(response.coin)) await onRefresh?.({ coin: true });
    } catch (error) {
      if (['NETWORK', 'TIMEOUT', 'INVALID_RESPONSE'].includes(error.code) || error.status >= 500) {
        setUncertain(true);
        toast('Chưa xác nhận được kết quả mua. Đối chiếu dữ liệu trò chơi và số dư trước khi mua lại.', 'err');
      } else toastError(error);
    } finally {
      setBuying(false);
    };
  };

  const renderCatalogue = () => {
    if (shop.ready === false) return (
      <div className='flex min-h-[min(26rem,calc(100dvh-12rem))] items-center justify-center p-4 sm:p-8' role='alert'>
        <div className='w-full max-w-md rounded-2xl border border-bad/40 bg-panel p-5 text-center sm:p-8'>
          <h2 className='text-base font-bold'>Cửa hàng chưa sẵn sàng</h2>
          <p className='mt-2 text-sm text-mute'>{shop.readyMessage}</p>
          <div className='mt-5 grid gap-2 sm:grid-cols-2'>
            <Button variant='ghost' onClick={() => setGuide(true)}><IconPlayerPlay size={16} /> Xem hướng dẫn</Button>
            <Button loading={shop.loading} requestAction onClick={onReload}><IconRefresh size={16} /> Kiểm tra lại</Button>
          </div>
        </div>
      </div>
    );
    if (shop.error && !shop.tabs) return <ErrorState message={shop.error} onRetry={onReload} loading={shop.loading} />;
    if (!shop.tabs) return <ShopSkeleton />;
    return (
      <>
        <ShopToolbar
          title={current?.name}
          count={products.length}
          totalCount={categoryProducts.length}
          ownedCount={ownedCount}
          query={query}
          onQuery={setQuery}
          filter={filter}
          onFilter={setFilter}
          pager={productPager}
          loading={shop.loading}
          onReload={onReload}
        />
        {shop.error && <div role='alert' className='mb-3 rounded-xl border border-bad/30 bg-bad/10 p-3 text-xs text-bad'>Dữ liệu cũ đang được hiển thị. {shop.error}</div>}
        {uncertain && (
          <div role='alert' className='mb-3 space-y-2 rounded-xl border border-coin/30 bg-coin/10 p-3 text-xs'>
            <p className='text-coin font-bold'>Chưa xác nhận kết quả đơn hàng trước</p>
            <p>Hãy kiểm tra dữ liệu trong game và số dư trước khi tiếp tục. Không tự gửi lại đơn cũ.</p>
            <Button requestAction variant='ghost' size='sm' disabled={buying} onClick={reconcile}>Đã đối chiếu · Tải lại</Button>
          </div>
        )}
        <div className='mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-3 py-2.5'>
          <div className='min-w-0 flex-1'>
            <p className='text-xs font-bold'>{formatNumber(categoryAdded)} / {formatNumber(eligible.length)} nhóm hoặc vật phẩm có thể mua đã có trong giỏ</p>
            <p className='mt-1 text-[11px] text-mute'>Thêm tối đa toàn danh mục, kể cả lựa chọn single và multiple.</p>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            {categoryLines > 0 && <Button size='sm' variant='ghost' className='text-bad!' disabled={buying} onClick={clearCategory}><IconTrash size={15} /> Xóa danh mục</Button>}
            <Button size='sm' disabled={!catalogReady || buying || !eligible.length} onClick={addAllCategory}>
              <IconShoppingCart size={15} /> Thêm tất cả (tối đa)
            </Button>
          </div>
        </div>
        {!products.length ? (
          <EmptyProducts searching={!!needle || filter !== 'all'} tabs={tabs} hits={hits} onSelect={selectTab} />
        ) : (
          <ul
            key={tabId}
            className='grid animate-fade gap-3 grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))]'
            aria-busy={shop.loading}
          >
            {productRows.map((product) => (
              <ProductItem
                key={product.key}
                p={product}
                poor={validBalance && (minimumSubtotal(product, maxQuantity, now) ?? 0) > user.coins}
                cartQuantity={quantities.get(quantityId(current.id, product.key)) || 0}
                maxQuantity={maxQuantity}
                now={now}
                onBuy={() => setEditing({ item: product, category: current, line: null })}
              />
            ))}
          </ul>
        )}
      </>
    );
  };

  // Nạp xu không phụ thuộc việc người chơi đã sao lưu dữ liệu game hay chưa.
  const showNav = shop.ready !== false || topup;
  return (
    <div className={showNav ? 'md:grid md:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[224px_minmax(0,1fr)] md:gap-6 md:px-6 md:py-6' : 'md:px-6 md:py-6'}>
      {showNav && <CategoryNav tabs={shop.tabs} tabId={tabId} hits={hits} onSelect={selectTab} />}
      <section className={`app-screen min-w-0 md:p-0 ${cart.length ? 'pb-28 md:pb-24' : ''}`}>
        {topup ? <TopUp user={user} onPaid={onRefresh} /> : renderCatalogue()}
      </section>
      {cart.length > 0 && (
        <div className='fixed inset-x-3 bottom-[calc(var(--app-bottom-nav-h)+.75rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md md:right-5 md:bottom-5 md:left-auto md:mx-0'>
          <button
            type='button'
            onClick={() => setCartOpen(true)}
            className='flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-lime/35 bg-panel px-3 py-3 text-left shadow-xl shadow-black/40 backdrop-blur-md transition hover:border-lime hover:bg-raise'
          >
            <span className='grid size-10 shrink-0 place-items-center rounded-xl bg-lime text-bg'><IconShoppingCart size={20} /></span>
            <span className='min-w-0 flex-1'>
              <span className='block text-xs font-extrabold'>Giỏ hàng · {formatNumber(cart.length)} dòng</span>
              <span className='mt-0.5 flex items-center gap-1 text-xs font-bold text-coin'><Coin size={13} />{catalogReady ? formatNumber(total) : 'Chờ cập nhật'}</span>
            </span>
            <span className='shrink-0 rounded-lg bg-lime px-2 py-2 text-[11px] font-extrabold text-bg'>Xem giỏ</span>
          </button>
        </div>
      )}
      <CartDialog
        open={cartOpen}
        tabs={tabs}
        entries={entries}
        coins={user.coins}
        ready={cartReady}
        buying={buying}
        uncertain={uncertain}
        onReconcile={reconcile}
        requestPending={requestPending}
        accountLimit={maxQuantity}
        onClose={() => setCartOpen(false)}
        onQuantity={updateAmount}
        onEdit={editEntry}
        onRemove={removeFromCart}
        onClear={clearCart}
        onBuy={purchase}
        onTopUp={() => { setCartOpen(false); selectTab(TOPUP); }}
      />
      <BuyDialog
        key={JSON.stringify([editing?.category?.id, editing?.item?.key, editing?.line?.lineId])}
        item={editingItem}
        category={editingCategory}
        tabs={shop.tabs}
        user={user}
        entries={entries}
        editLine={editing?.line}
        maxQuantity={maxQuantity}
        now={now}
        ready={catalogReady && !buying}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onClose={() => setEditing(null)}
        onTopUp={() => { setEditing(null); setCartOpen(false); selectTab(TOPUP); }}
      />
      <PurchaseDoneDialog open={done} onClose={() => setDone(false)} />
      <GuideVideoDialog open={guide} src={START_VIDEO} onClose={() => setGuide(false)} />
    </div>
  );
};
