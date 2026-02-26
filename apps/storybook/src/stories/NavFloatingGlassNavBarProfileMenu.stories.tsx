import { FloatingGlassNavBar, type NavItem } from '@lumora/ui-react';

const breadcrumbs: NavItem[] = [
  { id: 'workspace', label: 'Workspace', href: '#' },
  { id: 'project', label: 'Airport BIM', href: '#' },
  { id: 'panel', label: 'Profile Menu Demo' }
];

export function NavFloatingGlassNavBarProfileMenuStory() {
  return (
    <div className="story-stack">
      <FloatingGlassNavBar
        breadcrumbs={breadcrumbs}
        tabs={[
          { id: 'home', label: 'Home' },
          { id: 'editor', label: 'Editor' }
        ]}
        onSearch={(query) => console.log('search', query)}
        profile={{
          name: 'Felipe Mora',
          status: 'online',
          onOpenMenu: () => console.log('profile-open')
        }}
        profileMenuItems={[
          { id: 'profile', label: 'Profile', icon: <span aria-hidden="true">P</span>, onClick: () => console.log('profile') },
          { id: 'settings', label: 'Settings', icon: <span aria-hidden="true">S</span>, onClick: () => console.log('settings') },
          { id: 'workspace', label: 'Switch workspace', icon: <span aria-hidden="true">W</span>, onClick: () => console.log('workspace') },
          { id: 'logout', label: 'Sign out', icon: <span aria-hidden="true">!</span>, onClick: () => console.log('logout'), intent: 'danger' }
        ]}
      />
      <FloatingGlassNavBar
        breadcrumbs={breadcrumbs}
        tabs={[
          { id: 'home', label: 'Home' },
          { id: 'editor', label: 'Editor' }
        ]}
        profile={{
          name: 'Felipe Mora',
          status: 'busy',
          onOpenMenu: () => console.log('profile-open')
        }}
        profileMenuItems={[
          { id: 'profile', label: 'Profile', onClick: () => console.log('profile') },
          { id: 'settings', label: 'Settings', onClick: () => console.log('settings') },
          { id: 'logout', label: 'Sign out', onClick: () => console.log('logout'), intent: 'danger' }
        ]}
      />
      <FloatingGlassNavBar
        breadcrumbs={breadcrumbs}
        tabs={[
          { id: 'home', label: 'Home' },
          { id: 'editor', label: 'Editor' }
        ]}
        profile={{
          name: 'Felipe Mora',
          status: 'away',
          onOpenMenu: () => console.log('profile-open')
        }}
        profileMenuItems={[
          { id: 'profile', label: 'Profile', onClick: () => console.log('profile') },
          { id: 'settings', label: 'Settings', onClick: () => console.log('settings') },
          { id: 'logout', label: 'Sign out', onClick: () => console.log('logout'), intent: 'danger' }
        ]}
      />
    </div>
  );
}
