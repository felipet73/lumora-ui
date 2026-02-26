import { FloatingGlassNavBar, type NavItem } from '@lumora/ui-react';
import { useState } from 'react';

const breadcrumbs: NavItem[] = [
  { id: 'workspace', label: 'Workspace', href: '#' },
  { id: 'project', label: 'Terminal BIM', href: '#' },
  { id: 'panel', label: 'Liquid Tabs Demo' }
];

export function NavFloatingGlassNavBarTabsStory() {
  const [activeTabId, setActiveTabId] = useState('objects');
  return (
    <FloatingGlassNavBar
      breadcrumbs={breadcrumbs}
      tabs={[
        { id: 'objects', label: 'Objects' },
        { id: 'assets', label: 'Assets' },
        { id: 'systems', label: 'Systems' },
        { id: 'issues', label: 'Issues' }
      ]}
      activeTabId={activeTabId}
      onTabChange={setActiveTabId}
      onSearch={(query) => console.log('search', query)}
      profile={{ name: 'Felipe Mora', onOpenMenu: () => console.log('profile') }}
    />
  );
}
