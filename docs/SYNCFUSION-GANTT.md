# Syncfusion Gantt (Lumora Wrapper)

`LumoraGantt` envuelve `GanttComponent` con API Lumora MVP para tareas y dependencias.

## Props MVP
- `tasks: LumoraGanttTask[]`
- `timelineViewMode?: "Day" | "Week" | "Month"`
- `onTaskChange?(task)`
- `height`

## Next.js / SSR
Usar lazy wrapper:

```ts
import { LumoraGanttLazy } from '@lumora/ui-syncfusion/next';
```

## Advanced (S-SF-WRAPPERS-03)

- 	oolbarPreset: 
one | minimal | standard`r
- contextMenu: habilita menu contextual nativo
- columns[].cellTemplate: template por columna
- llowEditing: edicion basica + taskbar editing
- 	askbarTemplate: passthrough opcional

