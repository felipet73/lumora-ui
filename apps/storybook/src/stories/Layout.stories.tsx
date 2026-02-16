import { Panel, SidebarShell } from '@lumora/ui-react';

export function LayoutStories() {
  return (
    <>
      <Panel title="Panel">Panel content</Panel>
      <SidebarShell sidebar={<p>Sidebar links</p>}>
        <p>Inspector content area</p>
      </SidebarShell>
    </>
  );
}