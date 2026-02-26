# Syncfusion Next Lazy Wrappers

## Por que usar `ssr:false`

Componentes pesados de Syncfusion (`PdfViewer`, `DocumentEditor`) pueden acceder a `window`/DOM durante inicializacion.

En Next.js, usa lazy wrappers para evitar SSR crash.

## Import recomendado

```ts
import { LumoraDocumentEditorLazy, LumoraPdfViewerLazy } from '@lumora/ui-syncfusion/next';
```

## Alternativa directa con `next/dynamic`

```ts
import dynamic from 'next/dynamic';
const LumoraPdfViewer = dynamic(
  () => import('@lumora/ui-syncfusion').then((m) => m.LumoraPdfViewer),
  { ssr: false }
);
```

## Checklist

- `initSyncfusion()` llamado una vez en el root de la app
- licencia disponible en env (`NEXT_PUBLIC_SYNCFUSION_LICENSE` o `VITE_SYNCFUSION_LICENSE`)
- `serviceUrl` configurado si el viewer lo requiere
