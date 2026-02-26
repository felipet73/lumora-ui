import type { ReactNode } from 'react';

export function cx(...parts: Array<string | undefined | null | false>) {
  return parts.filter(Boolean).join(' ');
}

export function wrapperClass(variant: 'card' | 'panel' = 'card') {
  return variant === 'panel' ? 'lu-panel' : 'lu-card';
}

export function wrapperShellClass(variant: 'card' | 'panel' = 'card', className?: string) {
  return cx('lu-syncfusion', wrapperClass(variant), className);
}

export function MockTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="lu-syncfusion-header">
      <strong>{title}</strong>
      {subtitle ? <span>{subtitle}</span> : null}
    </header>
  );
}

export function MockBody({ children }: { children: ReactNode }) {
  return <section className="lu-syncfusion-body">{children}</section>;
}
