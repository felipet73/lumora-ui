import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'neutral' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

export function Button({
  variant = 'neutral',
  size = 'md',
  iconLeft,
  iconRight,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const variantClass = variant === 'accent' ? 'lu-button-accent' : '';
  const classes = ['lu-button-base', 'lu-focus', 'lu-btn', `lu-btn-${size}`, variantClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} {...props}>
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}