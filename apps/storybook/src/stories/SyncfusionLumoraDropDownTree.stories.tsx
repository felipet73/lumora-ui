import { useMemo, useState } from 'react';
import { LumoraDropDownTree, type LumoraTreeNode } from '@lumora/ui-syncfusion';

const NODES: LumoraTreeNode[] = [
  { id: 'root-concrete', code: '03', name: 'Concrete', level: 1, hasChildren: true },
  { id: 'cast', parentId: 'root-concrete', code: '03 30 00', name: 'Cast-in-Place Concrete', level: 2, hasChildren: true },
  { id: 'structural', parentId: 'cast', code: '03 31 00', name: 'Structural Concrete', level: 3, hasChildren: true },
  {
    id: 'heavyweight',
    parentId: 'structural',
    code: '03 31 13',
    name: 'Heavyweight Structural Concrete',
    level: 4,
    mapsTo: [{ system: 'MasterFormat', code: '03 31 13' }]
  },
  { id: 'earth', code: '31', name: 'Earthwork', level: 1, hasChildren: true },
  { id: 'moving', parentId: 'earth', code: '31 20 00', name: 'Earth Moving', level: 2 }
];

export function SyncfusionLumoraDropDownTreeStory() {
  const [value, setValue] = useState<string | undefined>('heavyweight');
  const [openCount, setOpenCount] = useState(0);
  const byId = useMemo(() => new Map(NODES.map((n) => [n.id, n])), []);

  return (
    <div className="story-stack">
      <LumoraDropDownTree
        title="LumoraDropDownTree"
        subtitle="Syncfusion-backed wrapper with Lumora default template"
        nodes={NODES}
        value={value}
        onChange={(nextValue) => setValue(nextValue)}
        onOpen={() => setOpenCount((c) => c + 1)}
        popupHeight="320px"
        variant="panel"
      />
      <pre className="story-debug">
        {JSON.stringify(
          {
            value,
            selected: value ? byId.get(value) : null,
            openCount
          },
          null,
          2
        )}
      </pre>
    </div>
  );
}

export function SyncfusionLumoraDropDownTreeHeaderSlotStory() {
  const [value, setValue] = useState<string | undefined>();

  return (
    <LumoraDropDownTree
      title="LumoraDropDownTree"
      subtitle="headerTemplate slot demo (search composed by upper layer)"
      nodes={NODES}
      value={value}
      onChange={(nextValue) => setValue(nextValue)}
      popupHeight="340px"
      headerTemplate={
        <div style={{ padding: 8, display: 'grid', gap: 6 }}>
          <strong style={{ fontSize: 12 }}>Header slot</strong>
          <div className="lu-search">
            <span className="lu-search-icon" aria-hidden="true">
              ⌕
            </span>
            <input className="lu-search-input" placeholder="Search placeholder (composed outside wrapper)" />
          </div>
        </div>
      }
      footerTemplate={
        <div style={{ padding: 8 }} className="lu-apu-notice">
          Footer slot
        </div>
      }
      variant="panel"
    />
  );
}
