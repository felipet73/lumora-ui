import { useState } from 'react';
import { LumoraTreeGrid } from '@lumora/ui-syncfusion';

const rows = [
  { id: 'root-1', name: 'Concrete', code: '03', amount: 1200 },
  { id: 'child-1', parentId: 'root-1', name: 'Cast-in-place', code: '03 30 00', amount: 800 },
  { id: 'child-1-1', parentId: 'child-1', name: 'Structural concrete', code: '03 31 00', amount: 520 },
  { id: 'child-1-2', parentId: 'child-1', name: 'Formwork prep', code: '03 11 00', amount: 280 },
  { id: 'child-2', parentId: 'root-1', name: 'Rebar', code: '03 20 00', amount: 400 },
  { id: 'child-2-1', parentId: 'child-2', name: 'Cut & bend', code: '03 21 10', amount: 180 },
  { id: 'root-2', name: 'Openings', code: '08', amount: 900 },
  { id: 'child-3', parentId: 'root-2', name: 'Doors', code: '08 11 00', amount: 500 },
  { id: 'child-3-1', parentId: 'child-3', name: 'Frames & hardware', code: '08 12 13', amount: 220 },
  { id: 'child-4', parentId: 'root-2', name: 'Windows', code: '08 50 00', amount: 400 }
];

export function SyncfusionTreeGridStory() {
  const [selected, setSelected] = useState<string>('none');

  return (
    <LumoraTreeGrid
      title="LumoraTreeGrid"
      subtitle={`Toolbar + context menu + aggregates (selected: ${selected})`}
      rows={rows}
      height={420}
      rowHeight={42}
      style={{ maxWidth: 1360, margin: '0 auto' }}
      allowEditing
      toolbarPreset="standard"
      contextMenu={{ enabled: true }}
      columns={[
        { field: 'name', header: 'Name', width: 320, editable: true },
        {
          field: 'code',
          header: 'Code',
          width: 140,
          editable: true,
          cellTemplate: (row) => (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="lu-grid-badge">{row.parentId ? 'leaf' : 'group'}</span>
              <span>{row.code}</span>
            </div>
          )
        },
        { field: 'amount', header: 'Amount', width: 140, type: 'number', editable: true }
      ]}
      aggregates={[
        { field: 'amount', type: 'sum', label: 'Total amount', format: (n) => n.toLocaleString() }
      ]}
      onRowSelect={(row) => setSelected(String(row.name ?? row.id))}
    />
  );
}
