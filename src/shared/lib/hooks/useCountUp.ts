import { useEffect, useRef, useState } from 'react';

interface Opts {
  from?: number;
  to: number;
  duration?: number;
  decimals?: number;
  start: boolean;
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function useCountUp({ from = 0, to, duration = 1800, decimals = 0, start }: Opts) {
  const [value, setValue] = useState(from);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const v = from + (to - from) * ease(p);
      setValue(Number(v.toFixed(decimals)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, from, to, duration, decimals]);

  return value;
}
