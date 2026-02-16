import type { PropsWithChildren, ReactNode } from 'react';

export type SidebarShellProps = PropsWithChildren<{
  sidebar: ReactNode;
}>;

export function SidebarShell({ sidebar, children }: SidebarShellProps) {
  return (
    <section className="lu-sidebar-shell">
      <aside className="lu-sidebar">{sidebar}</aside>
      <div className="lu-sidebar-content">{children}</div>
    </section>
  );
}