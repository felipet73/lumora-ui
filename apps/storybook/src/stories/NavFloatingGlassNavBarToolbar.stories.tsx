import { FloatingGlassNavBar, type NavItem, type FloatingGlassNavBarProps, type ToolbarAction } from '@lumora/ui-react';
import { useMemo, useState } from 'react';

const breadcrumbs: NavItem[] = [
  { id: 'workspace', label: 'Workspace', href: '#' },
  { id: 'project', label: 'Hospital BIM', href: '#' },
  { id: 'editor', label: 'Scene Editor', href: '#' },
  { id: 'tab', label: 'Objects / Rules / QA' }
];

function buildOverflowActions(): ToolbarAction[] {
  const base: ToolbarAction[] = [
    { id: 'save', type: 'iconButton', label: 'Save', onClick: () => console.log('save'), intent: 'primary' },
    { id: 'snap', type: 'iconButton', label: 'Snap', onClick: () => console.log('snap') },
    { id: 'create', type: 'dropdown', label: 'Create', items: [{ id: 'group', label: 'Group', onClick: () => console.log('group') }] },
    { id: 'views', type: 'iconButton', label: 'Views', onClick: () => console.log('views') },
    { id: 'filters', type: 'dropdown', label: 'Filters', items: [
      { id: 'ifc-wall', label: 'IfcWall only', onClick: () => console.log('wall') },
      { id: 'ifc-door', label: 'IfcDoor only', onClick: () => console.log('door') },
      { id: 'clash', label: 'Show clashes', onClick: () => console.log('clash') }
    ] },
    { id: 'isolation', type: 'iconButton', label: 'Isolation', onClick: () => console.log('isolate') },
    { id: 'lock', type: 'iconButton', label: 'Lock', onClick: () => console.log('lock') },
    { id: 'assist', type: 'iconButton', label: 'Assist', onClick: () => console.log('assist') },
    { id: 'cleanup', type: 'iconButton', label: 'Cleanup', onClick: () => console.log('cleanup') }
  ];

  const generated = Array.from({ length: 20 }).map((_, index) => ({
    id: `tool-${index}`,
    type: 'iconButton' as const,
    label: `Tool ${index + 1}`,
    onClick: () => console.log(`tool-${index + 1}`)
  }));

  return [...base, ...generated];
}

function buildToolbarGroups(actions: ToolbarAction[]): NonNullable<FloatingGlassNavBarProps['toolbarGroups']> {
  return [
    { id: 'file', label: 'File', actions: actions.filter((action) => ['save', 'snap', 'create'].includes(action.id)) },
    {
      id: 'view',
      label: 'View',
      actions: actions.filter((action) =>
        ['views', 'filters', 'isolation', 'lock'].includes(action.id) || action.id.startsWith('tool-')
      )
    },
    { id: 'ai', label: 'AI', actions: actions.filter((action) => ['assist', 'cleanup'].includes(action.id)) }
  ];
}

export function NavFloatingGlassNavBarToolbarStory() {
  const [activeTabId, setActiveTabId] = useState('objects');
  const toolbarActions = useMemo(() => buildOverflowActions(), []);
  const toolbarGroups = useMemo(() => buildToolbarGroups(toolbarActions), [toolbarActions]);
  return (
    <FloatingGlassNavBar
      breadcrumbs={breadcrumbs}
      tabs={[
        { id: 'objects', label: 'Objects' },
        { id: 'rules', label: 'Rules' },
        { id: 'qa', label: 'QA' }
      ]}
      activeTabId={activeTabId}
      onTabChange={setActiveTabId}
      toolbarGroups={toolbarGroups}
      onSearch={(query) => console.log('search', query)}
      profile={{
        name: 'Felipe Mora',
        onOpenMenu: () => console.log('profile')
      }}
      profileMenuItems={[
        { id: 'profile', label: 'Profile', onClick: () => console.log('profile') },
        { id: 'settings', label: 'Settings', onClick: () => console.log('settings') },
        { id: 'workspace', label: 'Switch workspace', onClick: () => console.log('workspace') },
        { id: 'logout', label: 'Sign out', onClick: () => console.log('logout'), intent: 'danger' }
      ]}
    />
  );
}
