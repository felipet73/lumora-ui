import type { ReactNode } from 'react';
import {
  ColumnDirective,
  ColumnsDirective,
  ContextMenu,
  Edit,
  Filter,
  GanttComponent,
  Inject,
  Resize,
  Selection,
  Sort,
  Toolbar as GanttToolbar
} from '@syncfusion/ej2-react-gantt';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraGanttTask = {
  id: string | number;
  name: string;
  startDate?: Date;
  endDate?: Date;
  duration?: number;
  progress?: number;
  parentId?: string | number;
  resources?: unknown;
  dependencies?: string;
  subtasks?: LumoraGanttTask[];
  meta?: unknown;
};

export type LumoraGanttColumn = {
  field: string;
  header: string;
  width?: number;
  type?: string;
  cellTemplate?: (task: LumoraGanttTask) => ReactNode;
};

export type LumoraGanttContextMenu = {
  enabled: boolean;
  items?: unknown[];
};

export type LumoraGanttProps = LumoraSyncfusionBaseProps & {
  tasks: LumoraGanttTask[];
  height?: number | string;
  rowHeight?: number;
  taskbarHeight?: number;
  timelineViewMode?: 'Week' | 'Month' | 'Day';
  columns?: LumoraGanttColumn[];
  toolbarPreset?: 'none' | 'minimal' | 'standard';
  contextMenu?: LumoraGanttContextMenu;
  allowEditing?: boolean;
  taskbarTemplate?: (task: LumoraGanttTask) => ReactNode;
  onTaskChange?: (task: LumoraGanttTask) => void;
  onRowSelect?: (task: LumoraGanttTask) => void;
};

const DEFAULT_COLUMNS: LumoraGanttColumn[] = [
  { field: 'name', header: 'Task', width: 240 },
  { field: 'startDate', header: 'Start', width: 120 },
  { field: 'endDate', header: 'End', width: 120 },
  { field: 'duration', header: 'Duration', width: 100 },
  { field: 'progress', header: 'Progress', width: 100 }
];

function getGanttToolbarItems(preset: LumoraGanttProps['toolbarPreset']): unknown[] {
  switch (preset) {
    case 'none':
      return [];
    case 'minimal':
      return ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
    case 'standard':
    default:
      return ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ExpandAll', 'CollapseAll', 'Search', 'ZoomIn', 'ZoomOut', 'ZoomToFit'];
  }
}

export function LumoraGantt({
  className,
  title = 'LumoraGantt',
  subtitle,
  style,
  id,
  variant = 'panel',
  tasks,
  height = 420,
  rowHeight = 40,
  taskbarHeight = 22,
  timelineViewMode = 'Week',
  columns = DEFAULT_COLUMNS,
  toolbarPreset = 'standard',
  contextMenu = { enabled: true },
  allowEditing = true,
  taskbarTemplate,
  onTaskChange,
  onRowSelect
}: LumoraGanttProps) {
  initSyncfusion();

  const toolbar = getGanttToolbarItems(toolbarPreset);
  const contextMenuItems = contextMenu.items ?? ['AutoFit', 'AutoFitAll', 'TaskInformation', 'DeleteTask'];

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <GanttComponent
          className="e-control e-gantt lu-syncfusion-gantt"
          dataSource={tasks as any}
          height={typeof height === 'number' ? `${height}px` : String(height)}
          rowHeight={rowHeight as any}
          taskbarHeight={taskbarHeight as any}
          allowSelection={true}
          allowSorting={true}
          enableContextMenu={contextMenu.enabled}
          contextMenuItems={contextMenu.enabled ? (contextMenuItems as any) : ([] as any)}
          toolbar={toolbar as any}
          taskFields={{
            id: 'id',
            name: 'name',
            startDate: 'startDate',
            endDate: 'endDate',
            duration: 'duration',
            progress: 'progress',
            dependency: 'dependencies',
            parentID: 'parentId',
            child: 'subtasks'
          } as any}
          timelineSettings={{ timelineViewMode } as any}
          editSettings={{ allowEditing, allowTaskbarEditing: allowEditing, allowAdding: allowEditing, allowDeleting: allowEditing } as any}
          taskbarTemplate={taskbarTemplate as any}
          rowSelected={(args: unknown) => {
            const row = (args as { data?: LumoraGanttTask }).data;
            if (row) {
              onRowSelect?.(row);
              onTaskChange?.(row);
            }
          }}
          taskbarEdited={(args: unknown) => {
            const row = (args as { data?: LumoraGanttTask; taskBarEditRecord?: LumoraGanttTask }).taskBarEditRecord ?? (args as { data?: LumoraGanttTask }).data;
            if (row) onTaskChange?.(row);
          }}
          actionComplete={(args: unknown) => {
            const payload = args as { requestType?: string; data?: LumoraGanttTask };
            if (payload.requestType && payload.data) {
              onTaskChange?.(payload.data);
            }
          }}
        >
          <ColumnsDirective>
            {columns.map((col) => (
              <ColumnDirective
                key={col.field}
                field={col.field}
                headerText={col.header}
                width={col.width as any}
                type={col.type as any}
                template={col.cellTemplate as any}
              />
            ))}
          </ColumnsDirective>
          <Inject services={[Selection, Sort, Edit, GanttToolbar, ContextMenu, Filter, Resize]} />
        </GanttComponent>
      </div>
    </div>
  );
}
