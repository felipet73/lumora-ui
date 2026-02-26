# Syncfusion PdfViewer (Lumora Wrapper)

Usar `LumoraPdfViewer` desde `@lumora/ui-syncfusion` para visualizacion PDF con estilo Lumora.

## API basica

Props principales:
- `url?: string`
- `serviceUrl?: string`
- `enableToolbar?: boolean`
- `toolbarPreset?: "minimal" | "standard" | "full"`
- `onDocumentLoad?()`
- `onPageChange?(pageNumber)`

## serviceUrl

El runtime de Syncfusion PDF Viewer normalmente requiere `serviceUrl` para habilitar funcionalidad completa.

Si no se provee `serviceUrl`, el wrapper usa un fallback visual para Storybook/demo y no rompe la UI.

## Next.js (SSR)

Para evitar errores SSR, usar:

```ts
import { LumoraPdfViewerLazy } from '@lumora/ui-syncfusion/next';
```

## Toolbar presets

- `minimal`: navegacion + zoom
- `standard`: + search + print + download
- `full`: agrega herramientas avanzadas (si runtime/service lo soporta)
