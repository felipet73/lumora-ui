import type { InputHTMLAttributes } from 'react';

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, id, className = '', ...props }: InputProps) {
  return (
    <label className="lu-input-shell" htmlFor={id}>
      {label ? <span className="lu-input-label">{label}</span> : null}
      <input id={id} className={['lu-input-base', 'lu-focus', className].filter(Boolean).join(' ')} {...props} />
    </label>
  );
}