import { useEffect, useRef, useState } from 'react';
import s from './CustomCursor.module.scss';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<'default' | 'hover' | 'text'>('default');
  const [label, setLabel] = useState('');

  useEffect(() => {
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFine) return;
    document.documentElement.classList.add('has-custom-cursor');

    let dx = 0, dy = 0, rx = 0, ry = 0;
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    dx = mx; dy = my; rx = mx; ry = my;
    let raf = 0;

    const move = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
    };

    const tick = () => {
      // dot — direct
      dx += (mx - dx) * 0.6;
      dy += (my - dy) * 0.6;
      // ring — lagged
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    const over = (e: Event) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor]');
      if (interactive) {
        const cursorAttr = (interactive as HTMLElement).dataset.cursor;
        if (cursorAttr) {
          setVariant('text');
          setLabel(cursorAttr);
        } else {
          setVariant('hover');
          setLabel('');
        }
      } else {
        setVariant('default');
        setLabel('');
      }
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseover', over);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('mouseover', over);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className={s.cursor}>
        <div className={s.dot} />
      </div>
      <div ref={ringRef} className={`${s.ring} ${variant === 'hover' ? s.hover : ''} ${variant === 'text' ? s.text : ''}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span className={s.ringText}>{label}</span>
      </div>
    </>
  );
}
