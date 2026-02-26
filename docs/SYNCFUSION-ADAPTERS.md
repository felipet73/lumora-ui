# SYNCFUSION-ADAPTERS

## Principios
- Las apps no usan Syncfusion crudo.
- Todo componente Syncfusion se expone via wrappers `Lumora*` en `@lumora/ui-syncfusion`.
- Todo override visual debe estar scoped bajo `.lu-syncfusion`.
- Los overrides usan solo tokens (`var(--bg)`, `var(--surface)`, `var(--surface2)`, `var(--border)`, `var(--text)`, `var(--text2)`, `var(--muted)`, `var(--accent)`, `var(--accent-strong)`, `var(--glow)`, `var(--glow-strong)`, `var(--focus)`, `var(--shadow)`).

## Mapeo Syncfusion -> Lumora
| Syncfusion base | Wrapper Lumora | Notas de overrides |
| --- | --- | --- |
| Grid (`e-grid`) | `LumoraGrid` | header, rows, hover, selection, focus ring |
| Scheduler (`e-schedule`) | `LumoraScheduler` | header cells, work cells, appointments, selection |
| Kanban (`e-kanban`) | `LumoraKanban` | board surface, card hover/selection, borders |
| Chart (`e-chart`) | `LumoraChart` | superficie y contraste de texto |
| Spreadsheet (`e-spreadsheet`) | `LumoraSpreadsheet` | toolbar + sheet basica tokenizada; `onSave` placeholder |
| DocumentEditor (`e-documenteditor`) | `LumoraDocumentEditor` | editable/readonly fallback; `documentUrl` opcional |
| PdfViewer (`e-pdfviewer`) | `LumoraPdfViewer` | frame de preview y toolbar opcional |
| RichTextEditor (`e-richtexteditor`) | `LumoraRichTextEditor` | textarea controlada con toolbar basica |
| Diagram (`e-diagram`) | `LumoraDiagram` | nodos/aristas mock con callback de seleccion |
| DropDownTree (`e-ddt`) | `ClassificationDropDownTree` | arbol de clasificacion con `nodeTemplate` para iconografia Lumora |

## Guia: agregar un nuevo wrapper
1. Crear `Lumora<Component>.tsx` con firma `Lumora*Props`.
2. Envolver siempre con:
   - `div` root `className={cx("lu-syncfusion", "lu-card|lu-panel", props.className)}`
3. Soportar API comun:
   - `className`, `style`, `variant?: "card" | "panel"`.
4. Exportar desde `libs/ui-syncfusion/src/index.ts`.
5. Agregar section dedicada en `syncfusion-overrides.css` scoped a `.lu-syncfusion`.
6. Agregar story minima en Storybook con data mock.

## Guia: override seguro por temas
1. Importar CSS base Syncfusion primero (solo lo necesario por control).
2. Importar `@lumora/ui-syncfusion/syncfusion-overrides.css` despues.
3. Evitar selectores globales; usar `.lu-syncfusion .e-*`.
4. No usar hex ni rgb hardcodeado en overrides; solo `var(--token)` y `color-mix(... var(--token) ...)`.
5. Validar en 4 temas (`white`, `dark`, `dark-blue`, `dark-green`).

## CSS base Syncfusion requerida
- Syncfusion suele requerir CSS base por control para runtime real.
- Orden recomendado:
1. CSS base Syncfusion minimo por componente (ejemplo `@syncfusion/ej2-base/styles/material.css` y CSS especifico del control).
2. `@lumora/ui-syncfusion/syncfusion-overrides.css`.
- Storybook puede usar fallback/mock sin runtime completo; aun asi mantener el mismo orden cuando se habilite runtime real.
