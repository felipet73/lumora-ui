# PANEL-LAYOUTS

## Proposito
Guardar y restaurar workspaces de paneles flotantes (layout presets) para flujos BIM/editoriales.

## Que se guarda
Cada `PanelLayout` incluye:
- `id`
- `open`
- `dock`
- `collapsed`
- `position`
- `size`
- `zIndex`
- `lastFreePosition`
- `lastFreeSize`

`WorkspaceLayout`:
- `name`
- `updatedAt`
- `panels: PanelLayout[]`

## Storage
- Key base: `lumora:workspaces`
- Persistencia en `localStorage`.
- Soporta multiples presets por nombre.
- Escritura con debounce para evitar spam de I/O.

## API (PanelStackProvider)
- `exportLayout(name?)`
- `applyLayout(layout, { merge?: boolean })`
- `savePreset(name)`
- `loadPreset(name, { merge?: boolean })`
- `listPresets()`
- `deletePreset(name)`

## Merge vs Replace
- `merge: false` (default): aplica el preset como fuente de verdad y cierra paneles no incluidos.
- `merge: true`: solo pisa campos presentes en el preset y respeta el resto.

## Versionado futuro
Si evoluciona el contrato, agregar `version` a `WorkspaceLayout` y migradores al cargar desde storage.
