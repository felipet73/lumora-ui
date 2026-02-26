# Syncfusion Kanban (LumoraKanban)

`LumoraKanban` es el wrapper oficial de `KanbanComponent` en `@lumora/ui-syncfusion`.

## Proposito

- Tableros Kanban para flujos de trabajo (APU, QA, Backlog, revisiones BIM)
- API Lumora simple (`cards`, `columns`)
- Templates Lumora por defecto (cards y headers)
- Drag and drop habilitado por defecto

## API principal

- `cards: LumoraKanbanCard[]`
- `columns: LumoraKanbanColumn[]`
- `keyField?: string` (default `status`)
- `height?`, `width?`
- `swimlaneKeyField?`
- `cardTemplate?`
- `columnTemplate?`
- `onCardDrop?`
- `onCardClick?`

## Notas

- No importar `@syncfusion/*` fuera de `@lumora/ui-syncfusion`.
- Estilos visuales se aplican por `syncfusion-overrides.css` (tokens-only).
- Si controlas estado en React, usa `onCardDrop` para persistir el cambio de columna.

## Ejemplo

- `cards` contiene `status` que debe coincidir con `columns[].key`.
- `onCardDrop` recibe `{ cardId, from, to, card }`.

