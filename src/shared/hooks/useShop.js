import { useCallback, useEffect, useRef, useState } from 'react';
import * as api from '@/shared/library/api';

const initial = (identity, loading = false) => ({ identity, tabs: null, loading, error: '', ready: null, readyMessage: '' });

export default function useShop(enabled, skipReady = false, identity = null) {
  const [shop, setShop] = useState(() => initial(identity, enabled));
  const current = useRef(null);

  const load = useCallback(() => {
    const session = current.current;
    if (!session) return Promise.resolve(null);
    if (session.operation) return session.operation;
    const valid = () => current.current === session;
    setShop((previous) => ({ ...previous, loading: true, error: '' }));

    const operation = (async () => {
      try {
        if (!session.skipReady) await api.checkShopReady({ signal: session.controller.signal });
        if (!valid()) return null;
        const response = await api.getShop({ signal: session.controller.signal });
        if (!valid()) return null;
        setShop({ ...initial(session.identity), tabs: response.tabs, ready: true });
        return response;
      } catch (error) {
        if (!valid() || ['UNAUTHORIZED', 'STALE_SESSION', 'ABORTED'].includes(error.code)) return null;
        if (error.code === 'API_ERROR' && error.status === 200 && error.message === 'Hãy sao lưu dữ liệu trước khi vào cửa hàng') {
          setShop({ ...initial(session.identity), ready: false, readyMessage: error.message });
        } else {
          setShop((previous) => ({ ...previous, loading: false, error: error.message || 'Không tải được cửa hàng' }));
        };
        return null;
      };
    })().finally(() => {
      if (!valid()) return;
      session.operation = null;
      setShop((previous) => ({ ...previous, loading: false }));
    });
    session.operation = operation;
    return operation;
  }, []);

  useEffect(() => {
    setShop(initial(identity, enabled));
    if (!enabled) return;
    const session = { identity, skipReady, controller: new AbortController(), operation: null };
    current.current = session;
    load();
    return () => {
      if (current.current === session) current.current = null;
      session.controller.abort();
    };
  }, [enabled, identity, skipReady, load]);

  const visible = enabled && shop.identity === identity ? shop : initial(identity, enabled);
  return { shop: visible, load, applyPurchase: load };
};
