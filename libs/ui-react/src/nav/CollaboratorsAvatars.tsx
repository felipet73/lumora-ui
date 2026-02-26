import type { Collaborator } from './types';
import { Tooltip } from '../tooltip';

export type CollaboratorsAvatarsProps = {
  collaborators?: Collaborator[];
  maxVisible?: number;
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part[0]?.toUpperCase() ?? '').join('') || '?';
}

export function CollaboratorsAvatars({ collaborators = [], maxVisible = 6 }: CollaboratorsAvatarsProps) {
  if (collaborators.length === 0) {
    return null;
  }

  const visible = collaborators.slice(0, maxVisible);
  const rest = collaborators.length - visible.length;

  return (
    <div className="lu-avatar-stack" aria-label="Online collaborators">
      {visible.map((person) => (
        <Tooltip key={person.id} content={`${person.name} - ${person.status}`}>
          <span className="lu-avatar-chip lu-glass-chip">
            {person.avatarUrl ? <img src={person.avatarUrl} alt={person.name} /> : <span>{initials(person.name)}</span>}
            <span className={['lu-avatar-status', `is-${person.status}`].join(' ')} aria-hidden="true" />
          </span>
        </Tooltip>
      ))}
      {rest > 0 ? <span className="lu-avatar-chip lu-glass-chip lu-avatar-rest">+{rest}</span> : null}
    </div>
  );
}
