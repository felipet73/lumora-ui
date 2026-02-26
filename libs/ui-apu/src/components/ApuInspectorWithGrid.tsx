import { startTransition, useMemo, useState } from 'react';
import type { ApuItem, GroupKey, LineItem } from '@lumora/ui-react';
import { ApuComponentsGrid } from './ApuComponentsGrid';
import { recalcLines, sumLines } from '../types';

type GroupState = Record<GroupKey, boolean>;

const GROUP_ORDER: GroupKey[] = ['EQ', 'MO', 'MAT', 'TR', 'SUB', 'OTH'];

function createStubLine(groupKey: GroupKey, idx: number): LineItem {
  return {
    id: `${groupKey.toLowerCase()}-stub-${Date.now()}-${idx}`,
    refId: `${groupKey}-${idx + 1}`,
    name: 'New item',
    unit: 'u',
    qty: 1,
    unitCost: 0,
    subtotal: 0
  };
}

function buildExpandedState(apu: ApuItem): GroupState {
  const state = {} as GroupState;
  for (const key of GROUP_ORDER) {
    state[key] = true;
  }
  return state;
}

function recalcApu(apu: ApuItem): ApuItem {
  let pu = 0;
  const groups = { ...apu.expanded.groups };
  for (const key of GROUP_ORDER) {
    const group = groups[key];
    if (!group) continue;
    const lines = recalcLines(group.lines);
    const subtotal = sumLines(lines);
    groups[key] = { ...group, lines, subtotal };
    pu += subtotal;
  }
  return {
    ...apu,
    pu,
    expanded: { groups }
  };
}

export type ApuInspectorWithGridProps = {
  apu: ApuItem;
  currencyCode?: string;
  onApuChange?: (nextApu: ApuItem) => void;
  onOpenLine?: (payload: { groupKey: GroupKey; lineId: string }) => void;
};

export function ApuInspectorWithGrid({
  apu,
  currencyCode = 'USD',
  onApuChange,
  onOpenLine
}: ApuInspectorWithGridProps) {
  const [localApu, setLocalApu] = useState<ApuItem>(() => recalcApu(apu));
  const [expandedGroups, setExpandedGroups] = useState<GroupState>(() => buildExpandedState(apu));

  const effectiveApu = useMemo(() => recalcApu(localApu), [localApu]);

  const updateApu = (nextApu: ApuItem) => {
    const normalized = recalcApu(nextApu);
    startTransition(() => {
      setLocalApu(normalized);
      onApuChange?.(normalized);
    });
  };

  return (
    <section className="lu-card lu-apu-inspector" style={{ width: 'min(1100px, 100%)', minHeight: 0 }}>
      <header className="lu-apu-head">
        <div className="lu-apu-head-top">
          <div>
            <h3 style={{ margin: 0, fontSize: '0.95rem' }}>{effectiveApu.name}</h3>
            <div className="lu-apu-notice">
              Unit: {effectiveApu.unit} · Version: {effectiveApu.versionId}
            </div>
          </div>
          <div className="lu-apu-context">
            <span className="lu-tag">PU</span>
            <span className="lu-tag">
              {effectiveApu.pu.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </span>
          </div>
        </div>
      </header>

      <div className="lu-apu-expanded" style={{ maxHeight: 'none' }}>
        {GROUP_ORDER.map((groupKey) => {
          const group = effectiveApu.expanded.groups[groupKey];
          if (!group) return null;
          const isOpen = expandedGroups[groupKey];
          return (
            <section className="lu-apu-group" key={`${effectiveApu.id}-${groupKey}`}>
              <header className="lu-apu-group-head">
                <button
                  type="button"
                  className="lu-button-base lu-focus lu-apu-group-toggle"
                  onClick={() => setExpandedGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }))}
                  aria-expanded={isOpen}
                >
                  {isOpen ? 'v' : '>'} {group.title}
                </button>
                <span className="lu-tag">
                  {group.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <button
                  type="button"
                  className="lu-button-base lu-focus lu-apu-mini-btn"
                  onClick={() => {
                    const nextLines = [...group.lines, createStubLine(groupKey, group.lines.length)];
                    updateApu({
                      ...effectiveApu,
                      expanded: {
                        groups: {
                          ...effectiveApu.expanded.groups,
                          [groupKey]: { ...group, lines: nextLines }
                        }
                      }
                    });
                  }}
                >
                  + Line
                </button>
              </header>
              {isOpen ? (
                <div className="lu-apu-group-lines" style={{ padding: 8 }}>
                  <ApuComponentsGrid
                    groupKey={groupKey}
                    lines={group.lines}
                    currencyCode={currencyCode}
                    onAddLine={() => {
                      const nextLines = [...group.lines, createStubLine(groupKey, group.lines.length)];
                      updateApu({
                        ...effectiveApu,
                        expanded: {
                          groups: {
                            ...effectiveApu.expanded.groups,
                            [groupKey]: { ...group, lines: nextLines }
                          }
                        }
                      });
                    }}
                    onLinesChange={(nextLines) => {
                      updateApu({
                        ...effectiveApu,
                        expanded: {
                          groups: {
                            ...effectiveApu.expanded.groups,
                            [groupKey]: { ...group, lines: nextLines }
                          }
                        }
                      });
                    }}
                    onOpenLine={(lineId) => onOpenLine?.({ groupKey, lineId })}
                  />
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </section>
  );
}
