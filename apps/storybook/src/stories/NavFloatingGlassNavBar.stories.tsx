import { FloatingGlassNavBar, type Collaborator, type NavItem, type ToolbarAction } from '@lumora/ui-react';
import { useState } from 'react';

const breadcrumbs: NavItem[] = [
  { id: 'workspace', label: 'Workspace', href: '#' },
  { id: 'project', label: 'Airport BIM', href: '#' },
  { id: 'discipline', label: 'Architecture', href: '#' },
  { id: 'scene', label: 'Level 02 / Objects' }
];

const actions: ToolbarAction[] = [
  { id: 'camera', type: 'iconButton', label: 'Camera', icon: <span aria-hidden="true">C</span>, onClick: () => console.log('camera') },
  { id: 'save', type: 'button', label: 'Save', icon: <span aria-hidden="true">S</span>, onClick: () => console.log('save'), intent: 'primary' },
  { id: 'snap', type: 'toggle', label: 'Snap', icon: <span aria-hidden="true">#</span>, value: true, onChange: (value) => console.log(value) },
  {
    id: 'new',
    type: 'dropdown',
    label: 'Create',
    icon: <span aria-hidden="true">+</span>,
    items: [
      { id: 'group', label: 'Group', onClick: () => console.log('group') },
      { id: 'view', label: 'View', onClick: () => console.log('view') }
    ]
  }
];

const collaborators: Collaborator[] = [
  { id: 'u1', name: 'Ana Torres', status: 'online' },
  { id: 'u2', name: 'Bruno Diaz', status: 'busy' },
  { id: 'u3', name: 'Carla Ruiz', status: 'away' }
];

export function NavFloatingGlassNavBarStory() {
  const [activeTabId, setActiveTabId] = useState('objects');
  return (
    <FloatingGlassNavBar
      breadcrumbs={breadcrumbs}
      tabs={[
        { id: 'objects', label: 'Objects' },
        { id: 'assets', label: 'Assets' },
        { id: 'systems', label: 'Systems' }
      ]}
      activeTabId={activeTabId}
      onTabChange={setActiveTabId}
      toolbarActions={actions}
      collaborators={collaborators}
      onSearch={(query) => console.log('search', query)}
      profile={{ name: 'Felipe Mora', status: 'online', onOpenMenu: () => console.log('profile') }}
      profileMenuItems={[
        { id: 'profile', label: 'Profile', onClick: () => console.log('profile') },
        { id: 'settings', label: 'Settings', onClick: () => console.log('settings') },
        { id: 'logout', label: 'Sign out', onClick: () => console.log('logout'), intent: 'danger' }
      ]}
      rightSlot={
        <button type="button" className="lu-glass-chip lu-glass-action lu-focus">
          <span aria-hidden="true">[]</span>
          <span>Views</span>
        </button>
      }
    />
  );
}
