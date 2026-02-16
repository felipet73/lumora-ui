import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Button } from './button';

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: ReactNode;
  label: string;
  variant?: 'neutral' | 'accent';
};

export function IconButton({ icon, label, variant = 'neutral', className = '', ...props }: IconButtonProps) {
  return (
    <Button
      aria-label={label}
      title={label}
      variant={variant}
      className={['lu-icon-button', className].filter(Boolean).join(' ')}
      {...props}
    >
      {icon}
    </Button>
  );
}