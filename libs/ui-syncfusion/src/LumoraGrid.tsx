import {
  Aggregate,
  AggregateColumnDirective,
  AggregateColumnsDirective,
  AggregateDirective,
  AggregatesDirective,
  ColumnDirective,
  ColumnsDirective,
  ContextMenu,
  Edit,
  GridComponent,
  Inject,
  Resize,
  Reorder,
  Selection,
  Sort,
  type ActionEventArgs,
  type AggregateType,
  type ColumnModel,
  type ContextMenuClickEventArgs,
  type ContextMenuOpenEventArgs,
  type EditSettingsModel
} from '@syncfusion/ej2-react-grids';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

type RowRecord = Record<string, unknown>;

export type LumoraGridColumn<T extends RowRecord = RowRecord> = {
  id: string;
  header: string;
  field?: keyof T & string;
  width?: number;
  minWidth?: number;
  type?: 'text' | 'number' | 'currency' | 'badge' | 'icon' | 'actions';
  align?: 'left' | 'right' | 'center';
  sortable?: boolean;
  editable?: boolean;
  cellTemplate?: (ctx: { row: T; value: unknown; rowIndex: number }) => ReactNode;
  headerTemplate?: ReactNode;
  editor?: 'text' | 'number' | 'currency' | 'dropdown' | 'autocomplete' | 'custom';
  editorOptions?: Record<string, unknown>;
  editTemplate?: (ctx: { row: T; value: unknown; setValue: (value: unknown) => void }) => ReactNode;
  format?: (value: unknown, row: T) => string;
};

export type LumoraGridContext = {
  kind: 'cell' | 'row' | 'header';
  row?: RowRecord;
  rowIndex?: number;
  field?: string;
  value?: unknown;
};

export type LumoraGridContextMenuItem =
  | {
      id: string;
      separator: true;
      label?: string;
      icon?: ReactNode;
      danger?: boolean;
      disabled?: boolean;
      shortcut?: string;
      onClick?: (ctx: LumoraGridContext) => void;
    }
  | {
      id: string;
      separator?: false;
      label: string;
      icon?: ReactNode;
      danger?: boolean;
      disabled?: boolean;
      shortcut?: string;
      onClick: (ctx: LumoraGridContext) => void;
    };

export type LumoraGridAggregate = {
  field: string;
  type: 'sum' | 'avg' | 'count';
  label?: string;
  format?: (value: number) => string;
};

export type LumoraGridProps<T extends RowRecord = RowRecord> = LumoraSyncfusionBaseProps & {
  columns: LumoraGridColumn<T>[];
  rows?: T[];
  dataSource?: T[];
  onRowsChange?: (next: T[]) => void;
  getRowId?: (row: T) => string;
  selectedRowIndex?: number;
  editSettings?: EditSettingsModel;
  aggregates?: LumoraGridAggregate[];
  height?: string | number;
  rowHeight?: number;
  selection?: 'single' | 'multiple';
  currencyCode?: string;
  contextMenu?: {
    enabled: boolean;
    getItems: (ctx: LumoraGridContext) => LumoraGridContextMenuItem[];
  };
  onRowDoubleClick?: (row: T) => void;
};

type MenuState = {
  open: boolean;
  x: number;
  y: number;
  ctx: LumoraGridContext;
  items: LumoraGridContextMenuItem[];
};

const DEFAULT_EDIT_SETTINGS: EditSettingsModel = {
  allowEditing: true,
  allowAdding: true,
  allowDeleting: true,
  mode: 'Normal'
};
const INTERNAL_PRIMARY_KEY = '__lu_grid_pk';

export function renderIconCell(icon: ReactNode, label?: string) {
  return (
    <span className="lu-grid-icon-cell">
      <span className="lu-grid-icon">{icon}</span>
      {label ? <span className="lu-grid-icon-label">{label}</span> : null}
    </span>
  );
}

export function renderBadgeCell(text: string, variant: 'default' | 'accent' | 'danger' = 'default') {
  return <span className={['lu-grid-badge', `is-${variant}`].join(' ')}>{text}</span>;
}

function toAggregateType(type: LumoraGridAggregate['type']): AggregateType {
  switch (type) {
    case 'avg':
      return 'Average';
    case 'count':
      return 'Count';
    default:
      return 'Sum';
  }
}

export function LumoraGrid<T extends RowRecord = RowRecord>({
  columns,
  rows,
  dataSource,
  onRowsChange,
  className,
  title = 'LumoraGrid',
  subtitle,
  style,
  id,
  variant = 'card',
  selectedRowIndex = 0,
  editSettings = DEFAULT_EDIT_SETTINGS,
  height = '100%',
  rowHeight = 36,
  selection = 'single',
  aggregates,
  currencyCode = 'USD',
  contextMenu,
  getRowId,
  onRowDoubleClick
}: LumoraGridProps<T>) {
  initSyncfusion();

  const gridRef = useRef<GridComponent | null>(null);
  const contextRef = useRef<LumoraGridContext>({ kind: 'row' });
  const contextHandlerMapRef = useRef<Map<string, LumoraGridContextMenuItem>>(new Map());
  const [menuState, setMenuState] = useState<MenuState>({
    open: false,
    x: 0,
    y: 0,
    ctx: { kind: 'row' },
    items: []
  });

  const normalizedData = (rows ?? dataSource ?? []) as T[];
  const dataWithPrimaryKey = useMemo(
    () =>
      normalizedData.map((row, index) => ({
        ...row,
        [INTERNAL_PRIMARY_KEY]:
          getRowId?.(row) ??
          (typeof (row as RowRecord).id === 'string' || typeof (row as RowRecord).id === 'number'
            ? String((row as RowRecord).id)
            : `row-${index}`)
      })),
    [getRowId, normalizedData]
  );

  const normalizedColumns = useMemo<ColumnModel[]>(() => {
    return columns.map((column) => {
      const col: ColumnModel = {
        field: column.field,
        headerText: column.header,
        width: column.width,
        minWidth: column.minWidth,
        allowSorting: column.sortable ?? true,
        allowEditing: column.editable ?? true,
        clipMode: 'EllipsisWithTooltip',
        textAlign:
          column.align === 'right' ? 'Right' : column.align === 'center' ? 'Center' : ('Left' as ColumnModel['textAlign'])
      };

      if (column.cellTemplate) {
        col.template = (props: T) => {
          const field = column.field;
          const value = field ? (props as RowRecord)[field] : undefined;
          return column.cellTemplate?.({
            row: props,
            value,
            rowIndex: 0
          });
        };
      } else if (column.format && column.field) {
        const field = column.field;
        col.template = (props: T) => column.format?.((props as RowRecord)[field], props) ?? '';
      }

      if (column.headerTemplate) {
        col.headerTemplate = column.headerTemplate as string;
      }

      if (column.editor === 'number' || column.editor === 'currency') {
        col.editType = 'numericedit';
        col.edit = {
          params: {
            ...(column.editorOptions ?? {}),
            min: 0,
            format: column.editor === 'currency' ? `C2` : undefined,
            currency: currencyCode
          }
        };
      } else if (column.editor === 'dropdown' || column.editor === 'autocomplete') {
        col.editType = 'dropdownedit';
        col.edit = {
          params: {
            ...(column.editorOptions ?? {}),
            ...(column.editor === 'autocomplete'
              ? {
                  allowFiltering: true,
                  filterType: 'Contains'
                }
              : {})
          }
        };
      } else if (column.editor === 'custom' && column.editTemplate) {
        col.editTemplate = column.editTemplate as unknown as string;
      }

      return col;
    });
  }, [columns, currencyCode]);

  const resolvedAggregates = useMemo(() => {
    if (!aggregates?.length) {
      return undefined;
    }
    return [
      {
        columns: aggregates.map((entry) => ({
          field: entry.field,
          type: toAggregateType(entry.type),
          footerTemplate: (props: Record<string, number>) => {
            const key = entry.type === 'avg' ? 'Average' : entry.type === 'count' ? 'Count' : 'Sum';
            const rawValue = Number(props[key] ?? 0);
            const formatted = entry.format ? entry.format(rawValue) : rawValue.toLocaleString();
            return (
              <span className="lu-grid-footer-value" title={`${entry.label ?? entry.field}: ${formatted}`} aria-label={`${entry.label ?? entry.field}: ${formatted}`}>
                {entry.label ? `${entry.label}: ` : ''}
                {formatted}
              </span>
            );
          }
        }))
      }
    ];
  }, [aggregates]);

  const contextMenuSeedItems = useMemo(() => undefined, []);

  const pushRowsChange = () => {
    const grid = gridRef.current;
    if (!grid || !onRowsChange) {
      return;
    }
    const nextRows = [...(grid.dataSource as Array<T & Record<string, unknown>>)].map((row) => {
      const clone = { ...row } as RowRecord;
      delete clone[INTERNAL_PRIMARY_KEY];
      return clone as T;
    });
    onRowsChange(nextRows);
  };

  const resolveContextFromTarget = (target: HTMLElement | null): LumoraGridContext | null => {
    const grid = gridRef.current;
    if (!grid || !target) {
      return null;
    }
    const cell = target.closest('.e-rowcell') as HTMLElement | null;
    const rowEl = target.closest('.e-row') as HTMLElement | null;
    const header = target.closest('.e-headercell') as HTMLElement | null;

    if (header) {
      const field = header.getAttribute('data-field') ?? undefined;
      return { kind: 'header', field };
    }

    if (cell) {
      const rowInfo = grid.getRowInfo(cell);
      const row = rowInfo?.rowData as RowRecord | undefined;
      const field = (rowInfo?.column as { field?: string } | undefined)?.field;
      return {
        kind: 'cell',
        row,
        rowIndex: typeof rowInfo?.rowIndex === 'number' ? rowInfo.rowIndex : undefined,
        field,
        value: field && row ? row[field] : undefined
      };
    }

    if (rowEl) {
      const rowIndex = Number(rowEl.getAttribute('aria-rowindex') ?? '-1');
      const normalizedRowIndex = Number.isNaN(rowIndex) ? undefined : Math.max(0, rowIndex - 1);
      const row = typeof normalizedRowIndex === 'number' ? (grid.dataSource as RowRecord[])[normalizedRowIndex] : undefined;
      return {
        kind: 'row',
        row,
        rowIndex: normalizedRowIndex
      };
    }

    return null;
  };

  const toSyncfusionMenuItems = (items: LumoraGridContextMenuItem[]) => {
    const prefixed = items.map((item) => [`lu-grid-menu-${item.id}`, item] as const);
    contextHandlerMapRef.current = new Map(prefixed);
    return items.map((item) => ({
      id: `lu-grid-menu-${item.id}`,
      text: item.separator ? 'Separator' : item.label,
      separator: item.separator ?? false,
      disabled: item.disabled ?? false,
      cssClass: item.danger ? 'lu-grid-menu-danger' : ''
    }));
  };

  const openCustomContextMenu = (event: { target: EventTarget | null; clientX: number; clientY: number }) => {
    if (!contextMenu?.enabled) {
      return;
    }
    const ctx = resolveContextFromTarget(event.target as HTMLElement | null);
    if (!ctx) {
      return;
    }
    contextRef.current = ctx;
    const items = contextMenu.getItems(ctx);
    if (!items.length) {
      return;
    }
    setMenuState({
      open: true,
      x: event.clientX,
      y: event.clientY,
      ctx,
      items
    });
  };

  return (
    <div
      id={id}
      style={style}
      className={[wrapperShellClass(variant, className), height === '100%' ? 'lu-grid-fill-height' : ''].filter(Boolean).join(' ')}
      onClick={() => {
        if (menuState.open) {
          setMenuState((prev) => ({ ...prev, open: false }));
        }
      }}
      onContextMenuCapture={(event) => {
        if (contextMenu?.enabled) {
          event.preventDefault();
          event.stopPropagation();
          openCustomContextMenu(event);
        }
      }}
      onKeyDown={(event) => {
        const grid = gridRef.current;
        if (!grid) {
          return;
        }
        if (event.key === 'Enter') {
          event.preventDefault();
          grid.startEdit();
        } else if (event.key === 'Escape') {
          grid.closeEdit();
        } else if (event.key === 'Delete') {
          const rowIndex = grid.getSelectedRowIndexes()?.[0];
          if (typeof rowIndex !== 'number') {
            return;
          }
          const cellIndexes = grid.getSelectedRowCellIndexes()?.[0]?.cellIndexes;
          const colIndex = cellIndexes?.[0];
          if (typeof colIndex !== 'number') {
            return;
          }
          const column = grid.getColumnByIndex(colIndex);
          const field = column?.field;
          if (!field) {
            return;
          }
          const data = [...(grid.dataSource as T[])];
          const row = data[rowIndex] as T & Record<string, unknown>;
          if (!row) {
            return;
          }
          data[rowIndex] = { ...row, [field]: null } as T;
          grid.dataSource = data as Array<T & Record<string, unknown>>;
          const cleanRows = (data as Array<T & Record<string, unknown>>).map((entry) => {
            const clone = { ...entry } as RowRecord;
            delete clone[INTERNAL_PRIMARY_KEY];
            return clone as T;
          });
          onRowsChange?.(cleanRows);
        }
      }}
    >
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <GridComponent
          ref={gridRef}
          className="e-control e-grid lu-grid-enterprise"
          dataSource={dataWithPrimaryKey}
          enableHover={true}
          allowTextWrap={false}
          selectedRowIndex={selectedRowIndex}
          selectionSettings={{ type: selection === 'multiple' ? 'Multiple' : 'Single', mode: 'Row' }}
          editSettings={editSettings}
          allowSelection={true}
          allowPaging={false}
          allowSorting={true}
          allowResizing={true}
          allowReordering={true}
          contextMenuItems={contextMenuSeedItems}
          height={height}
          rowHeight={rowHeight}
          contextMenuOpen={(args: ContextMenuOpenEventArgs) => {
            args.cancel = true;
          }}
          contextMenuClick={(args: ContextMenuClickEventArgs) => {
            const nativeEvent = (args as unknown as { event?: Event }).event;
            nativeEvent?.preventDefault?.();
            nativeEvent?.stopPropagation?.();
          }}
          actionComplete={(args: ActionEventArgs) => {
            if (args.requestType === 'save' || args.requestType === 'delete' || args.requestType === 'add') {
              pushRowsChange();
            }
          }}
          recordDoubleClick={(args) => {
            onRowDoubleClick?.(args.rowData as T);
          }}
        >
          <ColumnsDirective>
            <ColumnDirective field={INTERNAL_PRIMARY_KEY} isPrimaryKey={true} visible={false} width={0} />
            {normalizedColumns.map((column) => (
              <ColumnDirective key={column.field ?? String(column.headerText)} {...column} />
            ))}
          </ColumnsDirective>

          {resolvedAggregates ? (
            <AggregatesDirective>
              {resolvedAggregates.map((row, rowIndex) => (
                <AggregateDirective key={`aggregate-${rowIndex}`}>
                  <AggregateColumnsDirective>
                    {(row.columns ?? []).map((column, colIndex) => (
                      <AggregateColumnDirective key={`aggregate-col-${rowIndex}-${colIndex}`} {...column} />
                    ))}
                  </AggregateColumnsDirective>
                </AggregateDirective>
              ))}
            </AggregatesDirective>
          ) : null}

          <Inject services={[Selection, Edit, ContextMenu, Aggregate, Sort, Resize, Reorder]} />
        </GridComponent>
      </div>

      {menuState.open && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="lu-grid-context-menu"
              style={{ left: `${menuState.x}px`, top: `${menuState.y}px` }}
              onClick={(event) => event.stopPropagation()}
            >
              {menuState.items.map((item) =>
                item.separator ? (
                  <div key={item.id} className="lu-grid-context-separator" />
                ) : (
                  <button
                    key={item.id}
                    type="button"
                    className={['lu-grid-context-item', item.danger ? 'is-danger' : '', item.disabled ? 'is-disabled' : '']
                      .filter(Boolean)
                      .join(' ')}
                    disabled={item.disabled}
                    onClick={() => {
                      item.onClick(contextRef.current);
                      setMenuState((prev) => ({ ...prev, open: false }));
                    }}
                  >
                    <span className="lu-grid-context-main">
                      {item.icon ? <span className="lu-grid-context-icon">{item.icon}</span> : null}
                      <span>{item.label}</span>
                    </span>
                    {item.shortcut ? <span className="lu-grid-context-shortcut">{item.shortcut}</span> : null}
                  </button>
                )
              )}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
