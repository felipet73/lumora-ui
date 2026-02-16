import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ListRowProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  leading?: ReactNode;
  title: ReactNode;
  trailing?: ReactNode;
};

export function ListRow({ leading, title, trailing, className = '', ...props }: ListRowProps) {
  return (
    <button className={['lu-list-row', 'lu-focus', className].filter(Boolean).join(' ')} {...props}>
      <span>{leading}</span>
      <span>{title}</span>
      <span>{trailing}</span>
    </button>
  );
}