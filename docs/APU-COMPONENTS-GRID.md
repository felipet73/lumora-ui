# APU COMPONENTS GRID

## Proposito
Editor de componentes APU (MO/EQ/MAT/TR/SUB/OTH) sobre `LumoraGrid` (`@lumora/ui-syncfusion`) sin crear ciclo entre `ui-react` y `ui-syncfusion`.

La integracion vive en `@lumora/ui-apu`.

## Arquitectura
- `@lumora/ui-react`: primitives y UI de dominio base (inspector/listas/collapsibles)
- `@lumora/ui-syncfusion`: wrappers vendor (Grid, adapters)
- `@lumora/ui-apu`: composicion APU + Grid (esta capa)

## Columnas estandar (MVP)
- Icon (grupo MO/EQ/MAT/TR/SUB/OTH)
- Nombre (ellipsis + tooltip)
- Unidad (chip / dropdown)
- Cant. (number editor)
- P.Unit (currency editor)
- Subtotal (read-only)

## Reglas de calculo (UI)
- `line.subtotal = qty * unitCost`
- `groupSubtotal = sum(line.subtotal)`
- `apuPU = sum(groupSubtotal)` (extras/indirectos quedan para una fase posterior)

## Context menu (default)
- Open details (si `onOpenLine`)
- Duplicate line
- Insert above / below
- Move to... (placeholder disabled MVP)
- Delete line (danger)

## Integracion actual
- `ApuComponentsGrid`: editor por grupo con `LumoraGrid`
- `ApuInspectorWithGrid`: wrapper de integracion para demo/workbench (recalculo de subtotales + PU)

## Proximos pasos
- ResourcePicker real (reemplazar stub `New item`)
- Reglas de pais (Ecuador MO, tarifas oficiales, cuadrillas)
- Acciones cross-group (Move to...)
- Persistencia/callbacks hacia backend de presupuesto
