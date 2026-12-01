import { useCallback, useState } from 'react';

const empty = (identity) => ({ identity, items: [], buying: false, uncertain: false });

export default function useSessionCart(identity) {
  const [state, setState] = useState(() => empty(identity));
  if (state.identity !== identity) setState(empty(identity));

  const update = useCallback((field, value) => {
    setState((previous) => {
      if (!identity || previous.identity !== identity) return previous;
      const next = typeof value === 'function' ? value(previous[field]) : value;
      return { ...previous, [field]: next };
    });
  }, [identity]);

  const setCart = useCallback((value) => update('items', value), [update]);
  const setBuying = useCallback((value) => update('buying', value), [update]);
  const setUncertain = useCallback((value) => update('uncertain', value), [update]);
  const visible = state.identity === identity ? state : empty(identity);

  return { cart: visible.items, buying: visible.buying, uncertain: visible.uncertain, setCart, setBuying, setUncertain };
};
