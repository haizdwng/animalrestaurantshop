import { useCallback, useEffect, useRef, useState } from 'react';

const initial = (enabled, key) => ({ key, data: null, loading: Boolean(enabled), error: '' });

export default function useRemoteResource(fetcher, enabled = true, resourceKey = null) {
  const [state, setState] = useState(() => initial(enabled, resourceKey));
  const current = useRef(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const reload = useCallback(() => {
    const session = current.current;
    if (!session) return Promise.resolve(null);
    if (session.operation) return session.operation;
    const fetchResource = fetcherRef.current;
    const active = () => current.current === session;
    setState((previous) => ({ ...previous, loading: true, error: '' }));

    const operation = Promise.resolve().then(() => {
      if (!active()) return null;
      return fetchResource();
    }).then((data) => {
      if (!active()) return null;
      setState({ key: session.key, data, loading: false, error: '' });
      return data;
    }).catch((error) => {
      if (active()) setState((previous) => ({ ...previous, loading: false, error: error?.message || 'Không tải được dữ liệu' }));
      return null;
    }).finally(() => {
      if (active()) session.operation = null;
    });
    session.operation = operation;
    return operation;
  }, []);

  const setData = useCallback((value) => {
    const session = current.current;
    if (!session || session.key !== resourceKey) return;
    setState((previous) => {
      if (current.current !== session || previous.key !== session.key) return previous;
      return { ...previous, data: typeof value === 'function' ? value(previous.data) : value };
    });
  }, [resourceKey]);

  useEffect(() => {
    setState(initial(enabled, resourceKey));
    if (!enabled) return;
    const session = { key: resourceKey, operation: null };
    current.current = session;
    reload();
    return () => {
      if (current.current === session) current.current = null;
    };
  }, [enabled, resourceKey, reload]);

  const visible = enabled && state.key === resourceKey ? state : initial(enabled, resourceKey);
  return { data: visible.data, setData, loading: visible.loading, error: visible.error, reload };
};
