# SYNCFUSION-ADAPTERS

## Reglas
- Las apps no usan Syncfusion crudo.
- Todo componente Syncfusion se expone como wrapper `Lumora*` en `@lumora/ui-syncfusion`.
- Overlays/overrides se definen en `libs/ui-syncfusion/src/syncfusion-overrides.css`.
- Overrides usan solo tokens (`var(--bg)`, `var(--surface)`, `var(--border)`, `var(--text)`, `var(--accent)`, `var(--glow)`, `var(--focus)`).

## Mapeo wrappers
| Syncfusion base | Wrapper Lumora | Notas de overrides |
| --- | --- | --- |
| Grid | `LumoraGrid` | tabla, hover de filas, selection, focus ring |
| Scheduler | `LumoraScheduler` | appointments, hover, focus ring |
| Kanban | `LumoraKanban` | panel/card tokenizado |
| Chart | `LumoraChart` | superficie + color de texto/bordes |
| Spreadsheet | `LumoraSpreadsheet` | panel con borde/token surface |
| DocumentEditor | `LumoraDocumentEditor` | panel tokenizado |
| PdfViewer | `LumoraPdfViewer` | panel tokenizado |
| RichTextEditor | `LumoraRichTextEditor` | card tokenizada |
| Diagram | `LumoraDiagram` | panel tokenizado |

## Estrategia de estilos
- Scope principal: `.lu-syncfusion`.
- Estados cubiertos: background, text, border, hover, selection y focus-visible.
- Integracion de tema: depende de `data-theme` sobre `html`/`:root`.