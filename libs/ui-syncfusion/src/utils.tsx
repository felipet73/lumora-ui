import type { ReactNode } from 'react';

export function cx(...parts: Array<string | undefined | null | false>) {
  return parts.filter(Boolean).join(' ');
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