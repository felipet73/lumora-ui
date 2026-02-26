import { useMemo, useState } from 'react';
import { UiIcon } from '@lumora/ui-react';
import { LumoraGrid, renderBadgeCell, renderIconCell, type LumoraGridColumn } from '@lumora/ui-syncfusion';
import { generateGridData } from '@lumora/ui-react/devtools/mock-data';

type GridRow = {
  id: string;
  name: string;
  category: string;
  status: 'Active' | 'Pending' | 'Archived';
  amount: number;
  qty?: number;
  unitCost?: number;
  unit?: string;
  kind?: 'MO' | 'EQ' | 'MAT' | 'TR';
};

function useRows(count = 50) {
  return useMemo(() => {
    const base = generateGridData(count, 42) as GridRow[];
    return base.map((row, idx) => ({
      ...row,
      unit: idx % 2 === 0 ? 'm2' : 'm3',
      qty: Math.round((idx % 7 + 1) * 10) / 10,
      unitCost: row.amount,
      kind: (['MO', 'EQ', 'MAT', 'TR'] as const)[idx % 4]
    }));
  }, [count]);
}

const basicColumns: LumoraGridColumn<GridRow>[] = [
  { id: 'name', field: 'name', header: 'Name', width: 180, editor: 'text' },
  { id: 'category', field: 'category', header: 'Category', width: 140, editor: 'dropdown', editorOptions: { dataSource: ['Education', 'Health', 'Infrastructure', 'Research'] } },
  { id: 'status', field: 'status', header: 'Status', width: 120, editor: 'dropdown', editorOptions: { dataSource: ['Active', 'Pending', 'Archived'] } },
  { id: 'amount', field: 'amount', header: 'Amount', width: 120, align: 'right', editor: 'currency' }
];

export function SyncfusionGridStory() {
  const [rows, setRows] = useState(useRows(50));
  return (
    <LumoraGrid
      title="LumoraGrid"
      subtitle="Hover filas y seleccion activa (segunda fila)"
      columns={basicColumns}
      rows={rows}
      onRowsChange={setRows}
      selectedRowIndex={1}
      aggregates={[{ field: 'amount', type: 'sum', label: 'Total' }]}
    />
  );
}

export function SyncfusionGridIconsAndBadgesStory() {
  const [rows, setRows] = useState(useRows(32));
  const columns: LumoraGridColumn<GridRow>[] = [
    {
      id: 'kind',
      field: 'kind',
      header: 'Type',
      width: 150,
      cellTemplate: ({ value }) => (
        <span className="lu-grid-type-cell">
          <UiIcon icon="resource-mat" size="sm" />
          <span className="lu-grid-type-text">{String(value ?? 'MAT')}</span>
        </span>
      )
    },
    { id: 'name', field: 'name', header: 'Resource', width: 200 },
    {
      id: 'unit',
      field: 'unit',
      header: 'Unit',
      width: 90,
      cellTemplate: ({ value }) => renderBadgeCell(String(value ?? ''), 'default')
    },
    {
      id: 'status',
      field: 'status',
      header: 'Status',
      width: 120,
      cellTemplate: ({ value }) =>
        renderBadgeCell(
          String(value ?? ''),
          value === 'Active' ? 'accent' : value === 'Archived' ? 'danger' : 'default'
        )
    },
    { id: 'amount', field: 'amount', header: 'Subtotal', width: 130, align: 'right', editor: 'currency' }
  ];

  return (
    <LumoraGrid
      title="Grid/IconsAndBadges"
      subtitle="Columnas semanticas con iconos y chips"
      columns={columns}
      rows={rows}
      onRowsChange={setRows}
      aggregates={[{ field: 'amount', type: 'sum', label: 'Subtotal' }]}
    />
  );
}

export function SyncfusionGridContextMenuStory() {
  const [rows, setRows] = useState(useRows(24));
  return (
    <LumoraGrid
      title="Grid/ContextMenu"
      subtitle="Click derecho en fila/celda"
      columns={basicColumns}
      rows={rows}
      onRowsChange={setRows}
      contextMenu={{
        enabled: true,
        getItems: (ctx) => [
          { id: 'edit', label: 'Editar', shortcut: 'Enter', onClick: () => console.log('edit', ctx) },
          { id: 'duplicate', label: 'Duplicar', onClick: () => console.log('duplicate', ctx) },
          { id: 'sep-1', separator: true },
          { id: 'add-budget', label: 'Agregar al presupuesto', onClick: () => console.log('add-budget', ctx) },
          { id: 'open-inspector', label: 'Abrir en inspector', onClick: () => console.log('inspector', ctx) },
          { id: 'sep-2', separator: true },
          { id: 'delete', label: 'Eliminar', danger: true, shortcut: 'Del', onClick: () => console.log('delete', ctx) }
        ]
      }}
    />
  );
}

export function SyncfusionGridCellEditorsStory() {
  const [rows, setRows] = useState(useRows(18));
  const editorColumns: LumoraGridColumn<GridRow>[] = [
    { id: 'name', field: 'name', header: 'Resource', width: 210, editor: 'autocomplete', editorOptions: { dataSource: rows.map((row) => row.name) } },
    { id: 'unit', field: 'unit', header: 'Unit', width: 90, editor: 'dropdown', editorOptions: { dataSource: ['m2', 'm3', 'u'] } },
    { id: 'qty', field: 'qty', header: 'Qty', width: 110, align: 'right', editor: 'number', editorOptions: { min: 0, decimals: 2 } },
    { id: 'unitCost', field: 'unitCost', header: 'Unit cost', width: 130, align: 'right', editor: 'currency' },
    { id: 'status', field: 'status', header: 'Status', width: 120, editor: 'dropdown', editorOptions: { dataSource: ['Active', 'Pending', 'Archived'] } }
  ];

  return (
    <LumoraGrid
      title="Grid/CellEditors"
      subtitle="number, currency, dropdown y autocomplete"
      columns={editorColumns}
      rows={rows}
      onRowsChange={setRows}
      editSettings={{ allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Normal' }}
    />
  );
}

export function SyncfusionGridAggregatesStory() {
  const [rows, setRows] = useState(useRows(40));
  return (
    <LumoraGrid
      title="Grid/Aggregates"
      subtitle="Footer totals legible para APU/Presupuesto"
      columns={basicColumns}
      rows={rows}
      onRowsChange={setRows}
      aggregates={[
        { field: 'amount', type: 'sum', label: 'Total monto', format: (value) => value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }
      ]}
    />
  );
}
