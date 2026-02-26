import { useEffect, useMemo, useState } from 'react';
import {
  LumoraGrid,
  renderBadgeCell,
  type LumoraGridColumn,
  type LumoraGridContext,
  type LumoraGridContextMenuItem
} from '@lumora/ui-syncfusion';
import { UiIcon, getApuIconName, getResourceGroupIconName } from '@lumora/ui-react';
import { InMemoryResourceProvider, type ResourceProvider } from '../resources/provider';
import type { ResourceGroup, ResourceItem } from '../resources/types';
import type { ApuComponentLine, ApuGroupKey } from '../types';
import { recalcLines, sumLines } from '../types';

export type ApuComponentsGridProps = {
  groupKey: ApuGroupKey;
  lines: ApuComponentLine[];
  currencyCode: string;
  onLinesChange: (nextLines: ApuComponentLine[]) => void;
  onAddLine: () => void;
  onOpenLine?: (lineId: string) => void;
  provider?: ResourceProvider;
  allowCustomName?: boolean;
  autoFillUnitCost?: 'ifEmpty' | 'always' | 'never';
  getContextMenuItems?: (ctx: LumoraGridContext & { groupKey: ApuGroupKey }) => LumoraGridContextMenuItem[];
};

const DEFAULT_RESOURCE_PROVIDER = new InMemoryResourceProvider();

function getGroupIconName(groupKey: ApuGroupKey) {
  if (groupKey === 'SUB') {
    return getApuIconName('subpartida');
  }
  return getResourceGroupIconName(groupKey);
}

function toResourceGroup(groupKey: ApuGroupKey): ResourceGroup {
  return groupKey === 'SUB' ? 'OTH' : groupKey;
}

function createMockLine(groupKey: ApuGroupKey, index: number): ApuComponentLine {
  return {
    id: `${groupKey.toLowerCase()}-${Date.now()}-${index}`,
    refId: `${groupKey}-${index + 1}`,
    name: 'New item',
    unit: 'u',
    qty: 1,
    unitCost: 0,
    subtotal: 0,
    meta: { source: 'stub' }
  };
}

export function ApuComponentsGrid({
  groupKey,
  lines,
  currencyCode,
  onLinesChange,
  onAddLine,
  onOpenLine,
  provider = DEFAULT_RESOURCE_PROVIDER,
  allowCustomName = true,
  autoFillUnitCost = 'ifEmpty',
  getContextMenuItems
}: ApuComponentsGridProps) {
  const normalizedLines = useMemo(() => recalcLines(lines), [lines]);
  const iconName = getGroupIconName(groupKey);
  const [catalogItems, setCatalogItems] = useState<ResourceItem[]>([]);
  const [dropActive, setDropActive] = useState(false);
  const [dropForbidden, setDropForbidden] = useState(false);

  useEffect(() => {
    let cancelled = false;
    provider.search(toResourceGroup(groupKey), '', 50).then((items) => {
      if (!cancelled) setCatalogItems(items);
    });
    return () => {
      cancelled = true;
    };
  }, [groupKey, provider]);

  const columns = useMemo<LumoraGridColumn<ApuComponentLine>[]>(
    () => [
      {
        id: 'icon',
        header: '',
        width: 56,
        editable: false,
        sortable: false,
        cellTemplate: ({ row }) => (
          <span className="lu-grid-type-cell">
            <UiIcon icon={iconName} size="sm" />
            <span className="lu-grid-type-text">{groupKey}</span>
          </span>
        )
      },
      {
        id: 'name',
        field: 'name',
        header: 'Nombre',
        width: 260,
        editor: 'autocomplete',
        editorOptions: {
          dataSource: catalogItems.map((item) => item.name),
          allowFiltering: true,
          filterType: 'Contains',
          placeholder: 'Buscar recurso...'
        },
        cellTemplate: ({ value }) => (
          <span title={String(value ?? '')} className="lu-grid-icon-label">
            {String(value ?? '')}
          </span>
        )
      },
      {
        id: 'unit',
        field: 'unit',
        header: 'Unidad',
        width: 96,
        editor: 'dropdown',
        editorOptions: { dataSource: ['u', 'm', 'm2', 'm3', 'hh', 'km'] },
        cellTemplate: ({ value }) => renderBadgeCell(String(value ?? 'u'))
      },
      {
        id: 'qty',
        field: 'qty',
        header: 'Cant.',
        width: 110,
        align: 'right',
        editor: 'number',
        editorOptions: { min: 0, decimals: 4 }
      },
      {
        id: 'unitCost',
        field: 'unitCost',
        header: 'P.Unit',
        width: 130,
        align: 'right',
        editor: 'currency'
      },
      {
        id: 'subtotal',
        field: 'subtotal',
        header: 'Subtotal',
        width: 140,
        align: 'right',
        editable: false,
        format: (value) =>
          Number(value ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      }
    ],
    [iconName]
  );

  const handleRowsChange = (nextRows: ApuComponentLine[]) => {
    const normalized = recalcLines(nextRows).map((line) => {
      const matched = catalogItems.find((item) => item.name === line.name && (item.group === groupKey || (groupKey === 'SUB' && item.group === 'OTH')));
      if (!matched) {
        if (allowCustomName) {
          return line;
        }
        return { ...line, name: '', refId: line.refId };
      }
      const shouldFillCost =
        autoFillUnitCost === 'always' || (autoFillUnitCost === 'ifEmpty' && (!line.unitCost || line.unitCost === 0));
      return recalcLines([
        {
          ...line,
          refId: matched.id,
          unit: matched.unit,
          unitCost: shouldFillCost ? matched.unitCost : line.unitCost,
          meta: {
            ...(line.meta ?? {}),
            resource: matched
          }
        }
      ])[0];
    });
    onLinesChange(normalized);
  };

  const resolveContextMenuItems = (ctx: LumoraGridContext): LumoraGridContextMenuItem[] => {
    const row = (ctx.row as ApuComponentLine | undefined) ?? null;
    const rowIndex = typeof ctx.rowIndex === 'number' ? ctx.rowIndex : -1;
    const base: LumoraGridContextMenuItem[] = [
      ...(onOpenLine && row
        ? [
            {
              id: 'open-details',
              label: 'Open details',
              onClick: () => onOpenLine(row.id)
            }
          ]
        : []),
      ...(row
        ? [
            {
              id: 'duplicate',
              label: 'Duplicate line',
              onClick: () => {
                const clone = {
                  ...row,
                  id: `${row.id}-dup-${Date.now()}`,
                  refId: row.refId ? `${row.refId}-dup` : `${groupKey}-${Date.now()}`
                };
                const next = [...normalizedLines];
                next.splice(Math.max(0, rowIndex) + 1, 0, recalcLines([clone])[0]);
                onLinesChange(next);
              }
            },
            {
              id: 'insert-above',
              label: 'Insert above',
              onClick: () => {
                const next = [...normalizedLines];
                next.splice(Math.max(0, rowIndex), 0, createMockLine(groupKey, normalizedLines.length));
                onLinesChange(recalcLines(next));
              }
            },
            {
              id: 'insert-below',
              label: 'Insert below',
              onClick: () => {
                const next = [...normalizedLines];
                next.splice(Math.max(0, rowIndex) + 1, 0, createMockLine(groupKey, normalizedLines.length));
                onLinesChange(recalcLines(next));
              }
            },
            {
              id: 'move-to',
              label: 'Move to...',
              disabled: true,
              onClick: () => undefined
            },
            {
              id: 'sep-1',
              separator: true as const
            },
            {
              id: 'delete',
              label: 'Delete line',
              danger: true,
              onClick: () => onLinesChange(normalizedLines.filter((line) => line.id !== row.id))
            }
          ]
        : []),
      ...(getContextMenuItems ? getContextMenuItems({ ...ctx, groupKey }) : [])
    ];
    return base;
  };

  return (
    <div
      className={[
        'lu-apu-grid-wrap',
        dropActive ? 'is-drop-active' : '',
        dropForbidden ? 'is-drop-forbidden' : ''
      ].join(' ')}
      onDragOver={(event) => {
        const hasPayload = event.dataTransfer.types.includes('application/x-lumora-resource');
        if (!hasPayload) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
        setDropForbidden(false);
        setDropActive(true);
      }}
      onDragLeave={() => {
        setDropActive(false);
        setDropForbidden(false);
      }}
      onDrop={async (event) => {
        event.preventDefault();
        setDropActive(false);
        const payload = event.dataTransfer.getData('application/x-lumora-resource');
        if (!payload) return;
        try {
          const parsed = JSON.parse(payload) as { resourceId?: string; group?: string };
          if (!parsed.resourceId) return;
          const resource = await provider.getById(parsed.resourceId);
          if (!resource) return;
          const compatible = resource.group === groupKey || (groupKey === 'SUB' && resource.group === 'OTH');
          if (!compatible) {
            setDropForbidden(true);
            window.setTimeout(() => setDropForbidden(false), 800);
            return;
          }
          const nextLine = recalcLines([
            {
              id: `${groupKey.toLowerCase()}-drop-${Date.now()}`,
              refId: resource.id,
              name: resource.name,
              unit: resource.unit,
              qty: 1,
              unitCost: resource.unitCost,
              subtotal: 0,
              meta: { resource }
            }
          ])[0];
          onLinesChange([...normalizedLines, nextLine]);
        } catch {
          setDropForbidden(true);
          window.setTimeout(() => setDropForbidden(false), 800);
        }
      }}
      style={{
        borderRadius: 10,
        padding: 4,
        border: dropActive
          ? `1px solid ${dropForbidden ? 'var(--danger)' : 'var(--accent)'}`
          : '1px solid transparent',
        boxShadow: dropActive
          ? dropForbidden
            ? '0 0 10px var(--danger-glow)'
            : '0 0 10px var(--glow)'
          : 'none',
        transition: 'border-color 120ms ease, box-shadow 120ms ease'
      }}
    >
      <div className="lu-apu-group-lines-head" style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '0 0 6px' }}>
        <span className="lu-apu-notice">Lines: {normalizedLines.length}</span>
        <button type="button" className="lu-button-base lu-focus lu-apu-mini-btn" onClick={onAddLine}>
          + Line
        </button>
      </div>
      <LumoraGrid<ApuComponentLine>
        title=""
        subtitle=""
        variant="panel"
        className="lu-apu-components-grid"
        columns={columns}
        rows={normalizedLines}
        getRowId={(row) => row.id}
        onRowsChange={handleRowsChange}
        currencyCode={currencyCode}
        rowHeight={36}
        height={300}
        aggregates={[
          {
            field: 'subtotal',
            type: 'sum',
            label: '',
            format: (value) =>
              value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          }
        ]}
        contextMenu={{
          enabled: true,
          getItems: resolveContextMenuItems
        }}
        onRowDoubleClick={(row) => onOpenLine?.(row.id)}
      />
      <div className="lu-apu-notice" style={{ marginTop: 6 }}>
        Group subtotal: {sumLines(normalizedLines).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
    </div>
  );
}
