import { ButtonHTMLAttributes, ReactNode, forwardRef } from 'react';
import s from './Button.module.scss';

type Variant = 'primary' | 'ghost' | 'glass' | 'dark';
type Size = 'sm' | 'md' | 'lg';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = 'primary', size = 'md', fullWidth, leftIcon, rightIcon, children, className, ...rest },
  ref
) {
  const cls = [
    s.btn,
    s[variant],
    size === 'sm' ? s.sm : size === 'lg' ? s.lg : '',
    fullWidth ? s.full : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button ref={ref} className={cls} {...rest}>
      {leftIcon && <span className={s.icon}>{leftIcon}</span>}
      <span className={s.label}>{children}</span>
      {rightIcon && <span className={s.icon}>{rightIcon}</span>}
    </button>
  );
});
