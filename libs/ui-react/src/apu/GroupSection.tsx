import { useMemo, useState } from 'react';
import { LineItemRow } from './LineItemRow';
import type { GroupData, LineItem } from './types';

type GroupSectionProps = {
  group: GroupData;
  onChangeGroup: (group: GroupData) => void;
};

function createEmptyLine(groupKey: string, count: number): LineItem {
  return {
    id: `${groupKey}-line-${Date.now()}-${count}`,
    refId: `${groupKey}-${count + 1}`,
    name: `New line ${count + 1}`,
    unit: 'u',
    qty: 1,
    unitCost: 0,
    subtotal: 0
  };
}

export function GroupSection({ group, onChangeGroup }: GroupSectionProps) {
  const [expanded, setExpanded] = useState(true);
  const subtotal = useMemo(
    () => group.lines.reduce((acc, line) => acc + line.qty * line.unitCost, 0),
    [group.lines]
  );

  const updateLines = (nextLines: LineItem[]) => {
    onChangeGroup({
      ...group,
      subtotal: nextLines.reduce((acc, line) => acc + line.qty * line.unitCost, 0),
      lines: nextLines
    });
  };

  return (
    <section className="lu-apu-group">
      <header className="lu-apu-group-head">
        <button
          type="button"
          className="lu-button-base lu-focus lu-apu-group-toggle"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? 'v' : '>'} {group.title}
        </button>
        <span className="lu-tag">{subtotal.toFixed(2)}</span>
        <button
          type="button"
          className="lu-button-base lu-focus lu-apu-mini-btn"
          onClick={() => {
            const nextLine = createEmptyLine(group.key, group.lines.length);
            updateLines([...group.lines, nextLine]);
          }}
        >
          + Line
        </button>
      </header>
      {expanded ? (
        <div className="lu-apu-group-lines">
          {group.lines.map((line) => (
            <LineItemRow
              key={line.id}
              line={line}
              onChange={(next) => {
                const nextLines = group.lines.map((entry) => (entry.id === next.id ? next : entry));
                updateLines(nextLines);
              }}
              onDuplicate={(lineId) => {
                const target = group.lines.find((entry) => entry.id === lineId);
                if (!target) {
                  return;
                }
                const clone: LineItem = { ...target, id: `${target.id}-dup-${Date.now()}` };
                updateLines([...group.lines, clone]);
              }}
              onDelete={(lineId) => {
                const nextLines = group.lines.filter((entry) => entry.id !== lineId);
                updateLines(nextLines);
              }}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
