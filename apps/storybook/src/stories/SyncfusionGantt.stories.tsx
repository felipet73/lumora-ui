import { useState } from 'react';
import { LumoraGantt, type LumoraGanttTask } from '@lumora/ui-syncfusion';

const tasks: LumoraGanttTask[] = [
  { id: 1, name: 'Proyecto APU', startDate: new Date('2026-02-23'), endDate: new Date('2026-03-14'), progress: 35 },
  { id: 10, parentId: 1, name: 'Planificacion', startDate: new Date('2026-02-23'), duration: 2, progress: 90 },
  { id: 20, parentId: 1, name: 'Clasificacion', startDate: new Date('2026-02-24'), duration: 3, progress: 80, dependencies: '10FS' },
  { id: 30, parentId: 1, name: 'Componentes MO/EQ/MAT', startDate: new Date('2026-02-27'), duration: 6, progress: 45, dependencies: '20FS' },
  { id: 31, parentId: 30, name: 'MO y cuadrillas', startDate: new Date('2026-02-27'), duration: 2, progress: 60 },
  { id: 32, parentId: 30, name: 'EQ/MAT costeo base', startDate: new Date('2026-03-01'), duration: 3, progress: 30, dependencies: '31FS' },
  { id: 40, parentId: 1, name: 'Revision y QA', startDate: new Date('2026-03-06'), duration: 3, progress: 10, dependencies: '30FS' }
];

export function SyncfusionGanttStory() {
  const [lastTask, setLastTask] = useState<string>('none');

  return (
    <LumoraGantt
      title="LumoraGantt"
      subtitle={`Toolbar + context menu + templates (last: ${lastTask})`}
      tasks={tasks}
      height={460}
      rowHeight={42}
      taskbarHeight={24}
      style={{ maxWidth: 1360, margin: '0 auto' }}
      toolbarPreset="standard"
      contextMenu={{ enabled: true }}
      columns={[
        { field: 'name', header: 'Task', width: 300 },
        { field: 'startDate', header: 'Start', width: 120 },
        { field: 'duration', header: 'Dur', width: 90 },
        { field: 'progress', header: 'Prog%', width: 90 }
      ]}
      onTaskChange={(task) => setLastTask(String(task.name))}
      onRowSelect={(task) => setLastTask(String(task.name))}
    />
  );
}
