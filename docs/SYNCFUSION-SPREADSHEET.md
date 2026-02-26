# Syncfusion Spreadsheet (Lumora Wrapper)

`LumoraSpreadsheet` envuelve `SpreadsheetComponent` con estilo Lumora.

## Props MVP
- `data?: Record<string, unknown>[]` (se mapea a una hoja simple)
- `sheets?: unknown[]` (passthrough)
- `height`, `width`
- `onCreated?(api)`

## Next.js / SSR
Usar lazy wrapper:

```ts
import { LumoraSpreadsheetLazy } from '@lumora/ui-syncfusion/next';
```
