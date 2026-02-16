import type { PropsWithChildren, ReactNode } from 'react';

export type PanelProps = PropsWithChildren<{
  title?: ReactNode;
}>;

export function Panel({ title, children }: PanelProps) {
  return (
    <section className="lu-panel">
      {title ? <header className="lu-panel-header">{title}</header> : null}
      <div className="lu-panel-body">{children}</div>
    </section>
  );
}