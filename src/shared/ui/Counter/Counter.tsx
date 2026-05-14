import { useReveal } from '@shared/lib/hooks/useReveal';
import { useCountUp } from '@shared/lib/hooks/useCountUp';

interface Props {
  to: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function Counter({ to, duration = 1800, decimals = 0, prefix, suffix, className }: Props) {
  const { ref, visible } = useReveal<HTMLSpanElement>({ threshold: 0.4 });
  const value = useCountUp({ to, duration, decimals, start: visible });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
