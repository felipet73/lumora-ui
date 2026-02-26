import type { ReactNode } from 'react';

export type NavItem = {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
};

export type NavTab = {
  id: string;
  label: string;
};

export type ToolbarButtonAction = {
  id: string;
  type: 'button';
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  intent?: 'primary' | 'ghost' | 'danger';
  disabled?: boolean;
};

export type ToolbarIconButtonAction = {
  id: string;
  type: 'iconButton';
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  intent?: 'primary' | 'ghost' | 'danger';
  disabled?: boolean;
};

export type ToolbarToggleAction = {
  id: string;
  type: 'toggle';
  label: string;
  icon?: ReactNode;
  value: boolean;
  onChange: (next: boolean) => void;
};

export type ToolbarDropdownAction = {
  id: string;
  type: 'dropdown';
  label: string;
  icon?: ReactNode;
  items: Array<{ id: string; label: string; onClick: () => void }>;
};

export type ToolbarAction = ToolbarButtonAction | ToolbarIconButtonAction | ToolbarToggleAction | ToolbarDropdownAction;

export type Collaborator = {
  id: string;
  name: string;
  avatarUrl?: string;
  status: 'online' | 'busy' | 'away';
};

export type FloatingGlassNavBarProps = {
  breadcrumbs: NavItem[];
  tabs?: NavTab[];
  activeTabId?: string;
  onTabChange?: (tabId: string) => void;
  toolbarActions?: ToolbarAction[];
  toolbarGroups?: Array<{ id: string; actions: ToolbarAction[]; label?: string }>;
  onSearch?: (query: string) => void;
  searchPlaceholder?: string;
  collaborators?: Collaborator[];
  profile: { name: string; avatarUrl?: string; status?: 'online' | 'busy' | 'away'; onOpenMenu: () => void };
  profileMenuItems?: Array<{
    id: string;
    label: string;
    icon?: ReactNode;
    onClick: () => void;
    intent?: 'normal' | 'danger';
    disabled?: boolean;
  }>;
  onProfileMenuOpenChange?: (open: boolean) => void;
  rightSlot?: ReactNode;
  position?: 'top' | 'bottom';
  className?: string;
};
