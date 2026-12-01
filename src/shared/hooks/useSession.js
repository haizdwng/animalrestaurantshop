import { useCallback, useEffect, useRef, useState } from 'react';
import { toast, toastError } from '@/shared/components/ui';
import { getSessionGeneration, invalidateSession } from '@/shared/library/api/client';
import * as api from '@/shared/library/api';

const EXPIRED = 'Phiên đăng nhập đã hết hạn, hãy đăng nhập lại';

export default function useSession() {
  const [status, setStatus] = useState('checking');
  const [user, setUserState] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [bootError, setBootError] = useState('');
  const mounted = useRef(false);
  const bootRequest = useRef(0);
  const active = useRef(null);
  const refresh = useRef(null);

  const signIn = useCallback((next) => {
    if (!next?.id || !api.hasToken()) return;
    active.current = { id: String(next.id), generation: getSessionGeneration() };
    setUserState(next);
    setBootError('');
    setStatus('authed');
  }, []);

  const signOut = useCallback((message, kind = 'info') => {
    bootRequest.current += 1;
    active.current = null;
    refresh.current = null;
    setUserState(null);
    setSyncing(false);
    setBootError('');
    setStatus('guest');
    if (message) toast(message, kind);
  }, []);

  const setUser = useCallback((next) => {
    const session = active.current;
    if (!session || session.generation !== getSessionGeneration()) return;
    setUserState((previous) => {
      if (active.current !== session || !previous) return previous;
      const value = typeof next === 'function' ? next(previous) : next;
      if (!value || String(value.id ?? value._id ?? previous.id) !== session.id) return previous;
      const merged = { ...previous, ...value };
      if (Number.isSafeInteger(value.coin) && value.coins === undefined) merged.coins = value.coin;
      if (typeof value.name === 'string' && value.playerName === undefined) merged.playerName = value.name;
      return merged;
    });
  }, []);

  const logout = useCallback(() => {
    api.logout();
    signOut('Đã đăng xuất');
  }, [signOut]);

  const boot = useCallback(async () => {
    const id = ++bootRequest.current;
    if (!api.hasToken()) return signOut();
    setStatus('checking');
    setBootError('');
    try {
      const response = await api.getMe();
      if (mounted.current && id === bootRequest.current) signIn(response.user);
    } catch (error) {
      if (!mounted.current || id !== bootRequest.current) return;
      if (error.code === 'UNAUTHORIZED') signOut(EXPIRED, 'err');
      else if (error.code !== 'STALE_SESSION') setBootError(error.message);
    };
  }, [signIn, signOut]);

  const abandonBoot = useCallback(() => {
    api.logout();
    signOut();
  }, [signOut]);

  useEffect(() => {
    mounted.current = true;
    api.setUnauthorizedHandler(() => signOut(EXPIRED, 'err'));
    boot();

    const onStorage = (event) => {
      if (event.key !== 'token' && event.key !== null) return;
      invalidateSession();
      signOut();
      if (api.hasToken()) boot();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      mounted.current = false;
      bootRequest.current += 1;
      window.removeEventListener('storage', onStorage);
      api.setUnauthorizedHandler(() => {});
    };
  }, [boot, signOut]);

  const refreshUser = useCallback((options = {}) => {
    const session = active.current;
    if (!session || session.generation !== getSessionGeneration()) return Promise.resolve(null);
    if (refresh.current) return refresh.current;

    setSyncing(true);
    const operation = api.getMe({ coin: options?.coin === true }).then(({ user: next }) => {
      if (!mounted.current || active.current !== session) return null;
      setUser((previous) => {
        const cached = previous.avatar && next.avatar && previous.avatar.split('?')[0] === next.avatar;
        return cached ? { ...next, avatar: previous.avatar } : next;
      });
      return next;
    }).catch((error) => {
      if (mounted.current && active.current === session) toastError(error);
      return null;
    }).finally(() => {
      if (refresh.current !== operation) return;
      refresh.current = null;
      if (mounted.current) setSyncing(false);
    });
    refresh.current = operation;
    return operation;
  }, [setUser]);

  return { status, user, setUser, syncing, bootError, boot, abandonBoot, signIn, logout, refreshUser };
};
