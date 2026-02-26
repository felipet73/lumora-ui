import { TypeIcon, type LumoraNodeKind } from '@lumora/ui-react';

const KINDS: LumoraNodeKind[] = ['scene', 'group', 'folder', 'element', 'class', 'system', 'layer', 'unknown'];

export function IconsTypeIconsStory() {
  return (
    <div className="story-stack">
      {KINDS.map((kind) => (
        <div
          key={kind}
          style={{
            display: 'grid',
            gridTemplateColumns: '100px repeat(4, auto)',
            gap: '12px',
            alignItems: 'center',
            color: 'var(--text2)'
          }}
        >
          <strong style={{ textTransform: 'capitalize', color: 'var(--text)' }}>{kind}</strong>
          <TypeIcon kind={kind} size="xs" />
          <TypeIcon kind={kind} size="sm" />
          <TypeIcon kind={kind} size="md" />
          <TypeIcon kind={kind} size="sm" selected />
        </div>
      ))}
    </div>
  );
}
