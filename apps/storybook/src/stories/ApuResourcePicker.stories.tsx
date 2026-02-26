import { useMemo, useState } from 'react';
import { ApuComponentsGrid, InMemoryResourceProvider, ResourceCatalogPanel, type ApuComponentLine } from '@lumora/ui-apu';
import type { GroupKey } from '@lumora/ui-react';

function createLines(groupKey: GroupKey, count = 12): ApuComponentLine[] {
  return Array.from({ length: count }).map((_, idx) => ({
    id: `${groupKey.toLowerCase()}-line-${idx}`,
    refId: `${groupKey}-${idx + 1}`,
    name: `${groupKey} custom line ${idx + 1}`,
    unit: groupKey === 'MO' ? 'hh' : 'u',
    qty: Number((idx + 1).toFixed(2)),
    unitCost: Number(((idx % 4) * 2.5).toFixed(2)),
    subtotal: Number(((idx + 1) * ((idx % 4) * 2.5)).toFixed(2))
  }));
}

const provider = new InMemoryResourceProvider();

export function ApuResourcePickerInlineStory() {
  const [lines, setLines] = useState<ApuComponentLine[]>(() => createLines('MO'));
  return (
    <ApuComponentsGrid
      groupKey="MO"
      lines={lines}
      currencyCode="USD"
      provider={provider}
      onLinesChange={setLines}
      onAddLine={() =>
        setLines((prev) => [
          ...prev,
          { id: `mo-new-${Date.now()}`, refId: `MO-${prev.length + 1}`, name: 'New item', unit: 'u', qty: 1, unitCost: 0, subtotal: 0 }
        ])
      }
      onOpenLine={(lineId) => console.log('open line', lineId)}
    />
  );
}

export function ApuResourceCatalogPanelStory() {
  const [selected, setSelected] = useState<string>('');
  return (
    <div className="story-stack">
      <ResourceCatalogPanel provider={provider} onPick={(item) => setSelected(`${item.code} ${item.name}`)} />
      <pre className="story-debug">{JSON.stringify({ selected }, null, 2)}</pre>
    </div>
  );
}

export function ApuGridWithDnDStory() {
  const [lines, setLines] = useState<ApuComponentLine[]>(() => createLines('MAT', 8));
  const [selected, setSelected] = useState<string>('');
  const catalog = useMemo(() => provider, []);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 12, alignItems: 'start' }}>
      <ResourceCatalogPanel
        provider={catalog}
        onPick={(item) => {
          setSelected(item.name);
          setLines((prev) => [
            ...prev,
            {
              id: `mat-pick-${Date.now()}`,
              refId: item.id,
              name: item.name,
              unit: item.unit,
              qty: 1,
              unitCost: item.unitCost,
              subtotal: item.unitCost
            }
          ]);
        }}
      />
      <div className="story-stack">
        <ApuComponentsGrid
          groupKey="MAT"
          lines={lines}
          currencyCode="USD"
          provider={catalog}
          onLinesChange={setLines}
          onAddLine={() =>
            setLines((prev) => [
              ...prev,
              { id: `mat-new-${Date.now()}`, refId: `MAT-${prev.length + 1}`, name: 'New item', unit: 'u', qty: 1, unitCost: 0, subtotal: 0 }
            ])
          }
        />
        <pre className="story-debug">{JSON.stringify({ picked: selected, count: lines.length }, null, 2)}</pre>
      </div>
    </div>
  );
}
