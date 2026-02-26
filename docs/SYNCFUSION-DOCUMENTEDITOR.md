# Syncfusion DocumentEditor (Lumora Wrapper)

Usar `LumoraDocumentEditor` desde `@lumora/ui-syncfusion` para integracion de editor de documentos con estilo Lumora.

## API basica

Props principales:
- `sfdt?: object | string`
- `readOnly?: boolean`
- `enableToolbar?: boolean`
- `enableTrackChanges?: boolean`
- `documentName?: string`
- `onCreated?(api)`
- `onChange?(payload)`

## API expuesta en `onCreated`

- `open(sfdt)`
- `saveAsBlob(format)`
- `print()`
- `getContent()`

## Next.js (SSR)

Para evitar errores SSR, usar el subpath lazy:

```ts
import { LumoraDocumentEditorLazy } from '@lumora/ui-syncfusion/next';
```

O usar `next/dynamic` directamente con `ssr:false`.

## Notas

- `sfdt` puede ser objeto o string JSON.
- Si `sfdt` cambia, el wrapper intenta abrir el nuevo documento evitando loops por serializacion repetida.
