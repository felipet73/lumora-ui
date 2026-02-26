import {
  ApuInspectorTree,
  ECUADOR_LOCAL_CLASSIFICATION_SEED,
  STANDARD_CLASSIFICATION_SEED,
  type ApuItem,
  type GroupData,
  type GroupKey
} from '@lumora/ui-react';
import { useMemo } from 'react';

const GROUPS: Array<{ key: GroupKey; title: string }> = [
  { key: 'EQ', title: 'Equipo (EQ)' },
  { key: 'MO', title: 'Mano de Obra (MO)' },
  { key: 'MAT', title: 'Materiales (MAT)' },
  { key: 'TR', title: 'Transporte (TR)' },
  { key: 'SUB', title: 'Subpartidas (SUB)' },
  { key: 'OTH', title: 'Otros (OTH)' }
];

function createGroup(key: GroupKey, title: string, seed: number): GroupData {
  const lines = Array.from({ length: 3 }).map((_, idx) => {
    const qty = (seed % 5) + idx + 1;
    const unitCost = (seed % 9) * 2.5 + idx + 1;
    return {
      id: `${key}-line-${seed}-${idx}`,
      refId: `${key}-${idx + 1}`,
      name: `${title} item ${idx + 1} with extended description`,
      unit: key === 'MO' ? 'hh' : key === 'TR' ? 'km' : 'u',
      qty,
      unitCost,
      subtotal: qty * unitCost
    };
  });
  return {
    key,
    title,
    subtotal: lines.reduce((acc, entry) => acc + entry.subtotal, 0),
    lines
  };
}

function generateApuItems(count: number): ApuItem[] {
  const standardCodes = STANDARD_CLASSIFICATION_SEED.filter((node) => node.system === 'MasterFormat').map((node) => node.code);
  const localIds = ECUADOR_LOCAL_CLASSIFICATION_SEED.map((node) => node.id);
  return Array.from({ length: count }).map((_, idx) => {
    const versions = [
      { id: `v1-${idx}`, name: 'v1', status: 'draft' as const, pu: 90 + idx * 0.7 },
      { id: `v2-${idx}`, name: 'v2', status: 'published' as const, pu: 110 + idx * 0.9 },
      { id: `v3-${idx}`, name: 'v3', status: 'draft' as const, pu: 130 + idx * 1.1 }
    ];
    return {
      id: `apu-${idx}`,
      name: `APU ${idx} - Excavacion en zanja con descripcion larga para el control inspector y pruebas de ellipsis`,
      unit: idx % 2 === 0 ? 'm3' : 'm2',
      pu: versions[1].pu,
      versionId: versions[1].id,
      versions,
      standardRefs: [{ system: 'MasterFormat', code: standardCodes[idx % standardCodes.length] ?? '03' }],
      localRefId: localIds[idx % localIds.length],
      expanded: {
        groups: {
          EQ: createGroup('EQ', 'Equipo', idx),
          MO: createGroup('MO', 'Mano de obra', idx + 1),
          MAT: createGroup('MAT', 'Materiales', idx + 2),
          TR: createGroup('TR', 'Transporte', idx + 3),
          SUB: createGroup('SUB', 'Subpartidas', idx + 4),
          OTH: createGroup('OTH', 'Otros', idx + 5)
        }
      }
    };
  });
}

export function ApuInspectorTreeBasicStory() {
  const items = useMemo(() => generateApuItems(26), []);
  return (
    <ApuInspectorTree
      items={items}
      country="Ecuador"
      region="Quito"
      currency="USD"
      onAddToBudget={(apuId, versionId) => console.log('add to budget', apuId, versionId)}
    />
  );
}

export function ApuInspectorTreeManyItemsStory() {
  const items = useMemo(() => generateApuItems(5000), []);
  return (
    <ApuInspectorTree
      items={items}
      country="Ecuador"
      region="Costa"
      currency="USD"
      onAddToBudget={(apuId, versionId) => console.log('add to budget', apuId, versionId)}
    />
  );
}

export function ApuInspectorTreeExpandedGroupsStory() {
  const items = useMemo(() => generateApuItems(24), []);
  const expanded = useMemo(() => items.slice(0, 4).map((item) => item.id), [items]);
  return (
    <ApuInspectorTree
      items={items}
      expandedApuIds={expanded}
      country="Ecuador"
      region="Sierra"
      currency="USD"
      onAddToBudget={(apuId, versionId) => console.log('add to budget', apuId, versionId)}
    />
  );
}

export function ApuWorkbenchStandardLocalStory() {
  const items = useMemo(() => generateApuItems(220), []);
  return (
    <ApuInspectorTree
      items={items}
      country="Ecuador"
      region="Sierra"
      currency="USD"
      countryContext={{ countryCode: 'EC', currency: 'USD', unitSystem: 'Metric' }}
      onAddToBudget={(apuId, versionId) => console.log('add to budget', apuId, versionId)}
    />
  );
}
