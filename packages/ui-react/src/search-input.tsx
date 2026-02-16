import type { InputHTMLAttributes } from 'react';

export type SearchInputProps = InputHTMLAttributes<HTMLInputElement>;

export function SearchInput({ className = '', ...props }: SearchInputProps) {
  return (
    <label className="lu-search">
      <span className="lu-search-icon" aria-hidden="true">
        ⌕
      </span>
      <input
        type="search"
        className={['lu-search-input', 'lu-focus', className].filter(Boolean).join(' ')}
        {...props}
      />
    </label>
  );
}