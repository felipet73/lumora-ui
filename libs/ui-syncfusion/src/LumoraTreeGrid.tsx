import type { ReactNode } from 'react';
import {
  ColumnDirective,
  ColumnsDirective,
  ContextMenu,
  Edit,
  Filter,
  Inject,
  Page,
  Resize,
  Selection,
  Sort,
  Toolbar,
  TreeGridComponent
} from '@syncfusion/ej2-react-treegrid';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraTreeGridColumn = {
  field: string;
  header: string;
  width?: number;
  type?: string;
  editable?: boolean;
  cellTemplate?: (row: any) => ReactNode;
};

export type LumoraTreeGridAggregate = {
  field: string;
  type: 'sum' | 'count' | 'avg';
  label?: string;
  format?: (value: number) => string;
};

export type LumoraTreeGridContextMenu = {
  enabled: boolean;
  items?: unknown[];
};

export type LumoraTreeGridProps = LumoraSyncfusionBaseProps & {
  rows: any[];
  idField?: string;
  parentIdField?: string;
  childMapping?: string;
  columns: LumoraTreeGridColumn[];
  height?: number | string;
  rowHeight?: number;
  allowSelection?: boolean;
  allowEditing?: boolean;
  toolbarPreset?: 'none' | 'minimal' | 'standard';
  contextMenu?: LumoraTreeGridContextMenu;
  aggregates?: LumoraTreeGridAggregate[];
  onRowSelect?: (row: any) => void;
  onActionComplete?: (args: unknown) => void;
};

function getTreeGridToolbarItems(preset: LumoraTreeGridProps['toolbarPreset']): unknown[] {
  switch (preset) {
    case 'none':
      return [];
    case 'minimal':
      return ['Search', 'ExpandAll', 'CollapseAll'];
    case 'standard':
    default:
      return ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Search', 'ExpandAll', 'CollapseAll'];
  }
}

function computeAggregate(rows: any[], field: string, type: LumoraTreeGridAggregate['type']): number {
  const nums = rows.map((r) => Number(r?.[field])).filter((n) => Number.isFinite(n));
  if (type === 'count') return rows.length;
  if (!nums.length) return 0;
  if (type === 'avg') return nums.reduce((a, b) => a + b, 0) / nums.length;
  return nums.reduce((a, b) => a + b, 0);
}

export function LumoraTreeGrid({
  className,
  title = 'LumoraTreeGrid',
  subtitle,
  style,
  id,
  variant = 'panel',
  rows,
  idField = 'id',
  parentIdField = 'parentId',
  childMapping,
  columns,
  height = 360,
  rowHeight = 40,
  allowSelection = true,
  allowEditing = false,
  toolbarPreset = 'minimal',
  contextMenu = { enabled: true },
  aggregates = [],
  onRowSelect,
  onActionComplete
}: LumoraTreeGridProps) {
  initSyncfusion();

  const treeProps = childMapping
    ? ({ childMapping } as any)
    : ({ idMapping: idField, parentIdMapping: parentIdField } as any);
  const toolbarItems = getTreeGridToolbarItems(toolbarPreset);
  const contextMenuItems = contextMenu.items ?? ['AutoFit', 'AutoFitAll', 'SortAscending', 'SortDescending', 'Edit', 'Delete'];

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <TreeGridComponent
          className="e-control e-treegrid lu-syncfusion-treegrid"
          dataSource={rows as any}
          height={typeof height === 'number' ? `${height}px` : String(height)}
          rowHeight={rowHeight as any}
          treeColumnIndex={0}
          allowSelection={allowSelection}
          allowSorting={true}
          contextMenuItems={contextMenu.enabled ? (contextMenuItems as any) : ([] as any)}
          toolbar={toolbarItems as any}
          editSettings={{ allowEditing, allowAdding: allowEditing, allowDeleting: allowEditing, mode: 'Cell' } as any}
          {...treeProps}
          rowSelected={(args: unknown) => {
            const row = (args as { data?: any }).data;
            if (row) onRowSelect?.(row);
          }}
          actionComplete={(args: unknown) => onActionComplete?.(args)}
        >
          <ColumnsDirective>
            {columns.map((col) => (
              <ColumnDirective
                key={col.field}
                field={col.field}
                headerText={col.header}
                width={col.width as any}
                type={col.type as any}
                allowEditing={col.editable as any}
                template={col.cellTemplate as any}
              />
            ))}
          </ColumnsDirective>
          <Inject services={[Selection, Sort, Page, Toolbar, Edit, ContextMenu, Filter, Resize]} />
        </TreeGridComponent>

        {aggregates.length ? (
          <div className="lu-treegrid-aggregates" role="status" aria-label="TreeGrid aggregates">
            {aggregates.map((agg) => {
              const value = computeAggregate(rows, agg.field, agg.type);
              const text = agg.format ? agg.format(value) : Number.isFinite(value) ? value.toFixed(agg.type === 'avg' ? 2 : 0) : String(value);
              return (
                <span key={`${agg.field}-${agg.type}`} className="lu-treegrid-aggregate-chip">
                  <strong>{agg.label ?? `${agg.type}:${agg.field}`}</strong>
                  <span>{text}</span>
                </span>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
