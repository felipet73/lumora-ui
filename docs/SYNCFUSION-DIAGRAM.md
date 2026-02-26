# Syncfusion Diagram (Lumora Wrapper)

`LumoraDiagram` envuelve `DiagramComponent` con API MVP (`nodes`, `connectors`, `onSelectionChange`).

## Props MVP
- `nodes?: any[]`
- `connectors?: any[]`
- `height`, `width`
- `onSelectionChange?(selection)`

## Next.js / SSR
Usar lazy wrapper:

```ts
import { LumoraDiagramLazy } from '@lumora/ui-syncfusion/next';
```
