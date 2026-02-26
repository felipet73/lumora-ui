import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Button } from './button';

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: ReactNode;
  label: string;
  variant?: 'neutral' | 'accent';
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'neutral', className = '', ...props }: IconButtonProps,
  ref
) {
  return (
    <Button
      ref={ref}
      aria-label={label}
      title={label}
      variant={variant}
      className={['lu-icon-button', className].filter(Boolean).join(' ')}
      {...props}
    >
      {icon}
    </Button>
  );
});
