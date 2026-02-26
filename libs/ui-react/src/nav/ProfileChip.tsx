import { UiIcon } from '../icons';

export type ProfileChipProps = {
  name: string;
  avatarUrl?: string;
  status?: 'online' | 'busy' | 'away';
  active?: boolean;
  onOpenMenu: () => void;
  ariaHasPopup?: 'menu';
  ariaExpanded?: boolean;
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part[0]?.toUpperCase() ?? '').join('') || '?';
}

export function ProfileChip({ name, avatarUrl, status, active = false, onOpenMenu, ariaHasPopup, ariaExpanded }: ProfileChipProps) {
  return (
    <button
      type="button"
      className={['lu-profile-chip', 'lu-glass-chip', 'lu-focus', active ? 'is-active' : ''].filter(Boolean).join(' ')}
      onClick={onOpenMenu}
      aria-label={`Open ${name} menu`}
      aria-haspopup={ariaHasPopup}
      aria-expanded={ariaExpanded}
    >
      <span className="lu-profile-avatar">
        {avatarUrl ? <img src={avatarUrl} alt={name} /> : <span>{initials(name)}</span>}
      </span>
      <span className="lu-profile-name">{name}</span>
      {status ? <span className={['lu-profile-status', `is-${status}`].join(' ')} aria-hidden="true" /> : null}
      <UiIcon icon="chevron-down" size={14} className={active ? 'is-open' : ''} />
    </button>
  );
}
