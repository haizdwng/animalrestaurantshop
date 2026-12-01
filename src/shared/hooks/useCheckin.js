import { useCallback, useEffect, useRef, useState } from 'react';
import * as api from '@/shared/library/api';
import { CHECKIN_REWARDS } from '@/shared/library/api/checkin';

const INITIAL = {
  streak: 0, claimedToday: false, canClaim: false, lastClaimDate: null,
  nextReward: CHECKIN_REWARDS[0], rewards: CHECKIN_REWARDS,
  loading: false, claiming: false, error: '', loaded: false
};
const dateFormat = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' });

function normalize(payload) {
  if (!payload || typeof payload !== 'object') throw new Error('Dữ liệu điểm danh không hợp lệ');
  const streak = Math.max(0, Math.min(7, Math.trunc(Number(payload.streak) || 0)));
  const claimedToday = Boolean(payload.claimedToday);
  const canClaim = !claimedToday && (payload.canClaim ?? true) === true;
  const rewards = Array.isArray(payload.rewards) && payload.rewards.length === 7 ? payload.rewards : CHECKIN_REWARDS;
  const nextIndex = streak >= 7 ? 0 : streak;
  return {
    streak,
    claimedToday,
    canClaim,
    lastClaimDate: payload.lastClaimDate ?? null,
    nextReward: Number(payload.nextReward) || rewards[nextIndex] || rewards[0],
    rewards,
    error: '',
    loaded: true
  };
};

export default function useCheckin(enabled = true, identity = null) {
  const [state, setState] = useState(INITIAL);
  const session = useRef(null);
  const latest = useRef(state);
  latest.current = state;

  const load = useCallback(() => {
    const current = session.current;
    if (!current || current.claiming) return Promise.resolve(null);
    if (current.loading) return current.loading;
    setState((previous) => ({ ...previous, loading: true, error: '' }));
    const operation = api.getCheckin().then((data) => {
      if (session.current !== current) return null;
      const next = normalize(data);
      setState((previous) => ({ ...previous, ...next }));
      current.day = dateFormat.format(new Date());
      return data;
    }).catch((error) => {
      if (session.current === current) setState((previous) => ({ ...previous, error: error.message || 'Không tải được tiến trình đăng nhập', canClaim: false, loaded: true }));
      return null;
    }).finally(() => {
      if (session.current !== current) return;
      current.loading = null;
      setState((previous) => ({ ...previous, loading: false }));
    });
    current.loading = operation;
    return operation;
  }, []);

  const claim = useCallback(async () => {
    const current = session.current;
    if (!current || current.loading || current.claiming || !latest.current.canClaim || api.getPendingRequestCount() > 0) return null;
    current.claiming = true;
    setState((previous) => ({ ...previous, claiming: true, error: '' }));
    try {
      const data = await api.claimCheckin();
      if (session.current !== current) return null;
      const next = normalize(data.checkin ?? data);
      latest.current = { ...latest.current, ...next };
      setState((previous) => ({ ...previous, ...next }));
      current.day = dateFormat.format(new Date());
      return data;
    } catch (error) {
      if (session.current !== current) return null;
      setState((previous) => ({ ...previous, canClaim: false, error: error.message || 'Không nhận được thưởng đăng nhập' }));
      throw error;
    } finally {
      current.claiming = false;
      if (session.current === current) setState((previous) => ({ ...previous, claiming: false }));
    };
  }, []);

  useEffect(() => {
    setState(INITIAL);
    if (!enabled) return;
    const current = { day: dateFormat.format(new Date()), loading: null, claiming: false };
    session.current = current;
    load();
    const onFocus = () => {
      if (document.visibilityState !== 'hidden' && (current.day !== dateFormat.format(new Date()) || latest.current.error)) load();
    };
    const timer = setInterval(onFocus, 60_000);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      if (session.current === current) session.current = null;
      clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [enabled, identity, load]);

  return { ...state, load, claim, showBadge: state.loaded && state.canClaim && !state.error };
};
