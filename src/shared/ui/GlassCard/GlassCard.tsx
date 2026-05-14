import { HTMLAttributes, ReactNode, forwardRef } from 'react';
import s from './GlassCard.module.scss';

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

export const GlassCard = forwardRef<HTMLDivElement, Props>(function GlassCard(
  { children, padding = 'md', className, ...rest },
  ref
) {
  const padCls = padding === 'none' ? '' : s[`padding-${padding}`];
  return (
    <div ref={ref} className={`${s.card} ${padCls} ${className ?? ''}`} {...rest}>
      {children}
    </div>
  );
});
