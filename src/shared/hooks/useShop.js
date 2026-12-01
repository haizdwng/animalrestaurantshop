import { useCallback, useEffect, useRef, useState } from 'react';
import * as api from '@/shared/library/api';

const INITIAL = { tabs: null, loading: false, error: '', ready: null, readyMessage: '' };

export default function useShop(enabled, skipReady = false, identity = null) {
  const [shop, setShop] = useState(INITIAL);
  const version = useRef(0);
  const active = useRef(false);
  const inFlight = useRef(null);
  const skipReadyRef = useRef(skipReady);
  skipReadyRef.current = skipReady;

  const load = useCallback(() => {
    if (!active.current) return Promise.resolve(null);
    if (inFlight.current) return inFlight.current;
    const id = version.current;
    const valid = () => active.current && id === version.current;
    setShop((previous) => ({ ...previous, loading: true, error: '' }));

    const operation = (async () => {
      if (!skipReadyRef.current) {
        try {
          await api.checkShopReady();
        } catch (error) {
          if (!valid()) return null;
          if (error.code === 'UNAUTHORIZED' || error.code === 'STALE_SESSION') return null;
          if (error.code === 'API_ERROR' && error.status === 200 && error.message === 'Hãy sao lưu dữ liệu trước khi vào cửa hàng') {
            setShop({ ...INITIAL, ready: false, readyMessage: error.message });
          } else {
            setShop((previous) => ({ ...previous, loading: false, error: error.message }));
          };
          return null;
        };
      };
      if (!valid()) return null;
      try {
        const response = await api.getShop();
        if (!valid()) return null;
        setShop({ tabs: response.tabs, loading: false, error: '', ready: true, readyMessage: '' });
        return response;
      } catch (error) {
        if (valid()) setShop((previous) => ({ ...previous, loading: false, error: error.message || 'Không tải được cửa hàng' }));
        return null;
      };
    })().finally(() => {
      if (id !== version.current) return;
      inFlight.current = null;
      if (active.current) setShop((previous) => ({ ...previous, loading: false }));
    });
    inFlight.current = operation;
    return operation;
  }, []);

  useEffect(() => {
    version.current += 1;
    active.current = enabled;
    inFlight.current = null;
    setShop({ ...INITIAL, loading: enabled });
    if (enabled) load();
    return () => {
      active.current = false;
      version.current += 1;
      inFlight.current = null;
    };
  }, [enabled, identity, skipReady, load]);

  return { shop, load, applyPurchase: load };
};
