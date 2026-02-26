# LUMORA-GRID

## Proposito
`LumoraGrid` es el wrapper enterprise de Grid para APUs y Presupuesto en Lumora.  
Las apps consumen solo `@lumora/ui-syncfusion` y no importan Syncfusion crudo.

## API principal
- `columns: LumoraGridColumn[]`
- `rows` / `dataSource`
- `onRowsChange(nextRows)`
- `selection: "single" | "multiple"`
- `contextMenu.enabled + contextMenu.getItems(ctx)`
- `aggregates`
- `onRowDoubleClick`

## Columnas
`LumoraGridColumn` soporta:
- Tipos visuales: `text`, `number`, `currency`, `badge`, `icon`, `actions`
- Templates:
  - `cellTemplate`
  - `headerTemplate`
- Editores:
  - `text`
  - `number`
  - `currency`
  - `dropdown`
  - `autocomplete` (via dropdown/edit params)
  - `custom` (via `editTemplate`)
- `format(value, row)` para display.

## Context menu
`contextMenu.getItems(ctx)` recibe:
- `kind: "cell" | "row" | "header"`
- `row`, `rowIndex`, `field`, `value`

Implementacion:
- `LumoraGrid` usa `ContextMenu` nativo de Syncfusion y traduce items Lumora a `contextMenuItems` runtime.
- El estilo visual se aplica por `syncfusion-overrides.css` (glass/tokens) sin hardcodes.

Cada item soporta:
- `label`, `icon`, `shortcut`
- `danger`, `disabled`
- `separator`
- `onClick(ctx)`

## Keyboard UX
Comportamiento base:
- `Enter`: iniciar edicion
- `Escape`: cancelar/cerrar edicion
- `Delete`: limpiar celda seleccionada

## Aggregates
`aggregates` permite `sum/avg/count` por campo y formato opcional.
Footer se muestra en estilo sticky y con truncado controlado + tooltip.

## Helpers
- `renderIconCell(icon, label?)`
- `renderBadgeCell(text, variant)`

## Performance tips
- Memoizar `columns` y handlers.
- Mantener `rows` estable (evitar recrear arrays sin cambios).
- Definir `height` y `rowHeight` consistentes para menor reflow.
