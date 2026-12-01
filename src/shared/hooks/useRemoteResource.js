import { useCallback, useEffect, useRef, useState } from 'react';

export default function useRemoteResource(fetcher, enabled = true, resourceKey = null) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(enabled));
  const [error, setError] = useState('');
  const active = useRef(false);
  const version = useRef(0);
  const inFlight = useRef(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const reload = useCallback(() => {
    if (!active.current) return Promise.resolve(null);
    if (inFlight.current) return inFlight.current;
    const id = version.current;
    setLoading(true);
    setError('');

    const fetchResource = fetcherRef.current;
    const operation = Promise.resolve().then(() => {
      if (!active.current || id !== version.current) return null;
      return fetchResource();
    }).then((next) => {
      if (!active.current || id !== version.current) return null;
      setData(next);
      return next;
    }).catch((failure) => {
      if (active.current && id === version.current) setError(failure?.message || 'Không tải được dữ liệu');
      return null;
    }).finally(() => {
      if (id !== version.current) return;
      inFlight.current = null;
      if (active.current) setLoading(false);
    });
    inFlight.current = operation;
    return operation;
  }, []);

  useEffect(() => {
    version.current += 1;
    inFlight.current = null;
    active.current = enabled;
    setData(null);
    setError('');
    setLoading(Boolean(enabled));
    if (enabled) reload();

    return () => {
      active.current = false;
      version.current += 1;
      inFlight.current = null;
    };
  }, [enabled, resourceKey, reload]);

  return { data, setData, loading, error, reload };
};
