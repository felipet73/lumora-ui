# FLOATING-PANEL

## Proposito
`FloatingPanel` es una ventana flotante reutilizable estilo tool window/inspector para microfrontends y flujos BIM.

## Caracteristicas
- Drag por header (pointer events).
- Collapse/expand controlado o no controlado.
- Resize por handles configurables (edges/corners).
- Dock/Snap (`free`, `left`, `right`, `bottom`) con preview.
- Stacking con `PanelStackProvider` + `bring-to-front`.
- Persistencia opcional de layout por panel (`localStorage` o `sessionStorage`).
- Modal opcional con overlay y cierre por `Escape`.
- Contenedor agnostico para forms, listas, tabs, grids o charts.

## API
```ts
type FloatingPanelProps = {
  id: string;
  title: string;
  subtitle?: string;
  containerId?: string;

  open: boolean;
  onOpenChange(open: boolean): void;

  modal?: boolean;
  closeOnBackdrop?: boolean;

  defaultPosition?: { x: number; y: number };
  position?: { x: number; y: number };
  onPositionChange?(position: { x: number; y: number }): void;

  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?(collapsed: boolean): void;

  resizable?: boolean;
  resizeHandles?: Array<"n"|"s"|"e"|"w"|"ne"|"nw"|"se"|"sw">;
  defaultSize?: { width: number; height: number };
  size?: { width: number; height: number };
  onSizeChange?(size: { width: number; height: number }): void;

  dock?: "free"|"left"|"right"|"bottom";
  defaultDock?: "free"|"left"|"right"|"bottom";
  onDockChange?(dock: "free"|"left"|"right"|"bottom"): void;
  dockSize?: { width?: number; height?: number };
  snapThreshold?: number;
  snapEnabled?: boolean;
  snapDistance?: number;                 // default 12
  snapTargets?: Array<"panels"|"viewport">;
  snapLines?: boolean;                   // default true

  persist?: boolean;
  persistKey?: string; // default: lumora:panel:${id}
  storage?: "local"|"session";

  minWidth?: number;
  minHeight?: number;
  rightHeaderSlot?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
};
```

`PanelStackProvider` tambien acepta defaults globales de snapping:
```tsx
<PanelStackProvider
  snapEnabled
  snapDistance={12}
  snapTargets={["panels", "viewport"]}
  snapLines
>
  ...
</PanelStackProvider>
```

## Resize
- Handles invisibles con hit-area comoda.
- `minWidth` / `minHeight` siempre respetados.
- Si el panel esta colapsado o docked, resize queda deshabilitado.

## Dock / Snap
- En modo `free`, al acercarse al borde (umbral `snapThreshold`) aparece preview de dock.
- Al soltar, hace snap a `left`, `right` o `bottom`.
- Boton de undock en header para volver a `free`.

## Magnetic snapping
- Durante drag/resize el panel puede alinearse magneticamente con:
  - bordes del viewport/contenedor (`viewport`)
  - bordes de otros paneles (`panels`)
- `snapDistance` define la distancia maxima para capturar alineacion.
- El sistema permite snap por eje independiente (X/Y) con prioridad por menor delta.
- Las guias (`snapLines`) se renderizan en una capa global del `PanelStackProvider`.
- El panel reporta su `rect` al stack en drag/resize end (y durante movimiento via RAF) para mantener fluidez.

## Stacking
- Envolver paneles con `PanelStackProvider` para orden tipo editor (Unity/Blender).
- Al hacer pointer down sobre un panel/header se llama `bringToFront`.
- Los paneles modal elevan su z-index y el overlay se ajusta a `zIndex - 1`.

## Minimization
- `FloatingPanel` soporta:
  - `minimized?: boolean`
  - `defaultMinimized?: boolean`
  - `onMinimizedChange?(min: boolean): void`
- Boton `Minimize` en header envia el panel a barra de minimizados.
- `MinimizationBar` consume `PanelStackProvider` y muestra chips con restore rapido.
- Click en chip => restore (`open=true`, `minimized=false`).
- Accion close en item de barra para cerrar panel sin restaurar.

## Persist
Se guarda por `persistKey`:
- `position` (modo free)
- `size` (modo free)
- `dock`
- `collapsed`
- `lastFreePosition` / `lastFreeSize` (para restaurar al undock)

## Workspace presets
- `PanelStackProvider` expone layout manager para guardar/cargar presets completos.
- API:
  - `savePreset(name)`
  - `loadPreset(name, { merge?: boolean })`
  - `listPresets()`
  - `deletePreset(name)`
  - `exportLayout(name?)`
  - `applyLayout(layout, { merge?: boolean })`
- Los presets se guardan en `localStorage` bajo `lumora:workspaces`.
- Ver detalle en `docs/PANEL-LAYOUTS.md`.

## Recomendaciones de uso
- `modal=true`: tareas bloqueantes (confirmaciones, validaciones criticas).
- `modal=false`: inspector/panel lateral mientras el usuario sigue trabajando en el canvas.
- Si necesitas limitar render/drag a un contenedor, usa `containerId`.

## Estilo
Clases clave:
- `.lu-floating-panel`
- `.lu-floating-panel__header`
- `.lu-floating-panel__body`
- `.lu-floating-panel__collapsed`
- `.lu-floating-overlay`
- `.lu-panel-resize-handle`
- `.lu-dock-preview`
- `.lu-docked`

Regla: estilos token-only (`var(--*)`) con glow coherente de Lumora.
