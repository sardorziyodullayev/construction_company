import { CSSProperties, ElementType, useMemo } from 'react';
import { useReveal } from '@shared/lib/hooks/useReveal';
import s from './RevealText.module.scss';

interface Props {
  text: string;
  /** Per-word stagger (ms) */
  stagger?: number;
  /** Animation duration per word (ms) */
  duration?: number;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
}

export function RevealText({
  text,
  stagger = 60,
  duration = 1100,
  className,
  as,
  style,
}: Props) {
  const { ref, visible } = useReveal<HTMLSpanElement>({ threshold: 0.2 });
  const words = useMemo(() => text.split(/(\s+)/), [text]);
  const Tag: ElementType = as ?? 'span';

  return (
    <Tag className={className} style={style} ref={ref as any}>
      <span className={`${s.wrap} ${visible ? s.visible : ''}`}>
        {words.map((w, i) => {
          if (/^\s+$/.test(w)) return <span key={i}>{w}</span>;
          return (
            <span key={i} className={s.line}>
              <span
                className={s.inner}
                style={{
                  ['--dur' as any]: `${duration}ms`,
                  transitionDelay: `${(i * stagger) / 2}ms`,
                }}
              >
                {w}
              </span>
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
