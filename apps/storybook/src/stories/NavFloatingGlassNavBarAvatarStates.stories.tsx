import { FloatingGlassNavBar, type Collaborator, type NavItem } from '@lumora/ui-react';

const breadcrumbs: NavItem[] = [
  { id: 'workspace', label: 'Workspace', href: '#' },
  { id: 'project', label: 'Hospital BIM', href: '#' },
  { id: 'panel', label: 'Avatar States Demo' }
];

const collaborators: Collaborator[] = [
  { id: 'u1', name: 'Ana Torres', status: 'online' },
  { id: 'u2', name: 'Bruno Diaz', status: 'busy' },
  { id: 'u3', name: 'Carla Ruiz', status: 'away' },
  { id: 'u4', name: 'Diego Santos', status: 'online' },
  { id: 'u5', name: 'Elena Costa', status: 'busy' },
  { id: 'u6', name: 'Fabian Neri', status: 'away' }
];

export function NavFloatingGlassNavBarAvatarStatesStory() {
  return (
    <FloatingGlassNavBar
      breadcrumbs={breadcrumbs}
      tabs={[
        { id: 'team', label: 'Team' },
        { id: 'presence', label: 'Presence' }
      ]}
      collaborators={collaborators}
      onSearch={(query) => console.log('search', query)}
      profile={{ name: 'Felipe Mora', status: 'online', onOpenMenu: () => console.log('profile') }}
      profileMenuItems={[
        { id: 'profile', label: 'Profile', onClick: () => console.log('profile') },
        { id: 'settings', label: 'Settings', onClick: () => console.log('settings') },
        { id: 'logout', label: 'Sign out', onClick: () => console.log('logout'), intent: 'danger' }
      ]}
    />
  );
}
