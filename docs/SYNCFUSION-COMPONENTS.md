# Syncfusion Components (Lumora Wrappers)

Uso obligatorio: las apps consumen Syncfusion solo a traves de `@lumora/ui-syncfusion`.

## Inicializacion

Llamar `initSyncfusion()` una sola vez en el root de la app (shell / app entry). Esto registra licencia (si existe env) y carga CSS base + overrides Lumora.

## SSR / Next

Componentes pesados (`PdfViewer`, `DocumentEditor`, `Spreadsheet`, `Diagram`, `RichTextEditor`) pueden requerir import dinamico con `ssr: false` en Next.

## Wrappers (estado actual)

| Wrapper | Archivo | Estado | Notas |
|---|---|---:|---|
| `LumoraGrid` | `libs/ui-syncfusion/src/LumoraGrid.tsx` | real | Grid enterprise wrapper (context menu Lumora, editores, aggregates) |
| `ClassificationDropDownTree` | `libs/ui-syncfusion/src/ClassificationDropDownTree.tsx` | real | DropDownTree engine + templates/iconCss Lumora |
| `LumoraKanban` | `libs/ui-syncfusion/src/LumoraKanban.tsx` | real | Kanban Syncfusion con API Lumora (`cards`, `columns`) + templates |
| `LumoraChart` | `libs/ui-syncfusion/src/LumoraChart.tsx` | real | Wrapper charts/accumulation + presets declarativos |
| `LumoraScheduler` | `libs/ui-syncfusion/src/LumoraScheduler.tsx` | real | Scheduler Syncfusion con API Lumora (views + CRUD hooks + templates) |
| `LumoraRichTextEditor` | `libs/ui-syncfusion/src/LumoraRichTextEditor.tsx` | real | RTE Syncfusion con presets de toolbar Lumora |
| `LumoraPdfViewer` | `libs/ui-syncfusion/src/LumoraPdfViewer.tsx` | real | Wrapper Syncfusion + fallback si no hay `serviceUrl`; lazy en `@lumora/ui-syncfusion/next` |
| `LumoraDocumentEditor` | `libs/ui-syncfusion/src/LumoraDocumentEditor.tsx` | real | Wrapper Syncfusion con API `open/save/print`; lazy en `@lumora/ui-syncfusion/next` |
| `LumoraSpreadsheet` | `libs/ui-syncfusion/src/LumoraSpreadsheet.tsx` | real | Wrapper Syncfusion + lazy en `@lumora/ui-syncfusion/next` |
| `LumoraDiagram` | `libs/ui-syncfusion/src/LumoraDiagram.tsx` | real | Wrapper Syncfusion + lazy en `@lumora/ui-syncfusion/next` |

| LumoraCalendar | libs/ui-syncfusion/src/LumoraCalendar.tsx | real | Calendar Syncfusion con API simple (alue/onChange) |

## Convenciones

- No importar `@syncfusion/*` fuera de `@lumora/ui-syncfusion`.
- CSS base Syncfusion se importa solo en `syncfusion-theme.ts`.
- Overrides visuales en `syncfusion-overrides.css`, scope `.lu-syncfusion`, tokens only.
- Stories minimas por wrapper para validar montaje/runtime.



