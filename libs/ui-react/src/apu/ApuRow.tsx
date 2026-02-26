import { memo } from 'react';
import type { ApuItem } from './types';

type ApuRowProps = {
  apu: ApuItem;
  expanded: boolean;
  selected?: boolean;
  onToggle: (apuId: string) => void;
  onSelect?: (apuId: string) => void;
  onVersionChange: (apuId: string, versionId: string) => void;
  onAddToBudget?: (apuId: string, versionId: string) => void;
};

function formatMoney(value: number) {
  return Number.isFinite(value) ? value.toFixed(2) : '0.00';
}

export const ApuRow = memo(function ApuRow({
  apu,
  expanded,
  selected = false,
  onToggle,
  onSelect,
  onVersionChange,
  onAddToBudget
}: ApuRowProps) {
  const activeVersion = apu.versions.find((entry) => entry.id === apu.versionId) ?? apu.versions[0];
  return (
    <article className={['lu-apu-row', selected ? 'is-selected' : ''].filter(Boolean).join(' ')} onClick={() => onSelect?.(apu.id)}>
      <button
        type="button"
        className="lu-button-base lu-focus lu-apu-expand-btn"
        onClick={(event) => {
          event.stopPropagation();
          onToggle(apu.id);
        }}
      >
        {expanded ? 'v' : '>'}
      </button>
      <div className="lu-apu-main">
        <h4 className="lu-apu-name" title={apu.name}>
          {apu.name}
        </h4>
        <div className="lu-apu-meta">
          <span className="lu-tag">{apu.unit}</span>
          <span className="lu-tag">PU {formatMoney(activeVersion?.pu ?? apu.pu)}</span>
          <select
            className="lu-input-base lu-focus lu-apu-version"
            value={apu.versionId}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) => onVersionChange(apu.id, event.target.value)}
          >
            {apu.versions.map((version) => (
              <option key={version.id} value={version.id}>
                {version.name} ({version.status})
              </option>
            ))}
          </select>
          <button
            type="button"
            className="lu-button-base lu-focus lu-apu-mini-btn"
            onClick={(event) => {
              event.stopPropagation();
              onAddToBudget?.(apu.id, apu.versionId);
            }}
          >
            Add to budget
          </button>
        </div>
      </div>
      <button type="button" className="lu-button-base lu-focus lu-apu-mini-btn" onClick={(event) => event.stopPropagation()}>
        ...
      </button>
    </article>
  );
});
