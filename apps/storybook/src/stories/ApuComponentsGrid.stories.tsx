import { useMemo, useState } from 'react';
import type { ApuItem, GroupData, GroupKey } from '@lumora/ui-react';
import { ApuComponentsGrid, ApuInspectorWithGrid } from '@lumora/ui-apu';

const GROUPS: Array<{ key: GroupKey; title: string }> = [
  { key: 'MO', title: 'Mano de Obra (MO)' },
  { key: 'EQ', title: 'Equipo (EQ)' },
  { key: 'MAT', title: 'Materiales (MAT)' },
  { key: 'TR', title: 'Transporte (TR)' },
  { key: 'SUB', title: 'Subpartidas (SUB)' },
  { key: 'OTH', title: 'Otros (OTH)' }
];

function createLines(groupKey: GroupKey, count: number) {
  return Array.from({ length: count }).map((_, idx) => {
    const qty = Number(((idx + 1) * 0.75).toFixed(2));
    const unitCost = Number((((idx % 5) + 1) * (groupKey === 'MO' ? 7.5 : groupKey === 'EQ' ? 24 : 4.2)).toFixed(2));
    return {
      id: `${groupKey.toLowerCase()}-${idx}`,
      group: groupKey,
      refId: `${groupKey}-${idx + 1}`,
      name: `${groupKey} item ${idx + 1} with long description for truncation checks`,
      unit: groupKey === 'MO' ? 'hh' : groupKey === 'TR' ? 'km' : idx % 2 ? 'u' : 'm3',
      qty,
      unitCost,
      subtotal: qty * unitCost
    };
  });
}

function createGroup(key: GroupKey, title: string): GroupData {
  const lines = createLines(key, 20);
  return {
    key,
    title,
    lines,
    subtotal: lines.reduce((acc, line) => acc + line.subtotal, 0)
  };
}

function createApu(): ApuItem {
  const groups = GROUPS.reduce(
    (acc, item) => {
      acc[item.key] = createGroup(item.key, item.title);
      return acc;
    },
    {} as Record<GroupKey, GroupData>
  );
  const pu = Object.values(groups).reduce((acc, group) => acc + group.subtotal, 0);
  return {
    id: 'apu-grid-demo',
    name: 'APU Demo - Excavacion y relleno con integracion de grid',
    unit: 'm3',
    pu,
    versionId: 'v1',
    versions: [{ id: 'v1', name: 'v1', status: 'draft', pu }],
    expanded: { groups }
  };
}

function ComponentsGridStoryBase({ groupKey }: { groupKey: GroupKey }) {
  const [lines, setLines] = useState(() => createLines(groupKey, 20));
  return (
    <ApuComponentsGrid
      groupKey={groupKey}
      lines={lines}
      currencyCode="USD"
      onLinesChange={setLines}
      onAddLine={() =>
        setLines((prev) => [
          ...prev,
          {
            id: `${groupKey.toLowerCase()}-${Date.now()}`,
            group: groupKey,
            refId: `${groupKey}-${prev.length + 1}`,
            name: 'New item',
            unit: 'u',
            qty: 1,
            unitCost: 0,
            subtotal: 0
          }
        ])
      }
      onOpenLine={(lineId) => console.log('open line', groupKey, lineId)}
    />
  );
}

export function ApuComponentsGridMOStory() {
  return <ComponentsGridStoryBase groupKey="MO" />;
}

export function ApuComponentsGridEQStory() {
  return <ComponentsGridStoryBase groupKey="EQ" />;
}

export function ApuComponentsGridMATStory() {
  return <ComponentsGridStoryBase groupKey="MAT" />;
}

export function ApuComponentsGridTRStory() {
  return <ComponentsGridStoryBase groupKey="TR" />;
}

export function ApuComponentsGridSUBStory() {
  return <ComponentsGridStoryBase groupKey="SUB" />;
}

export function ApuComponentsGridOTHStory() {
  return <ComponentsGridStoryBase groupKey="OTH" />;
}

export function ApuInspectorWithGridStory() {
  const [apu, setApu] = useState<ApuItem>(() => createApu());
  const total = useMemo(() => apu.pu, [apu.pu]);

  return (
    <div className="story-stack">
      <ApuInspectorWithGrid
        apu={apu}
        currencyCode="USD"
        onApuChange={setApu}
        onOpenLine={(payload) => console.log('open details', payload)}
      />
      <pre className="story-debug">{JSON.stringify({ pu: total }, null, 2)}</pre>
    </div>
  );
}
