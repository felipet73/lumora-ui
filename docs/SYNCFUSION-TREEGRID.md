# Syncfusion TreeGrid (Lumora Wrapper)

`LumoraTreeGrid` envuelve `TreeGridComponent` con soporte MVP para `parentId` o `childMapping`.

## Props MVP
- `rows`
- `columns`
- `idField`, `parentIdField`, `childMapping?`
- `onRowSelect?(row)`

## Next.js / SSR
Si el runtime da problemas, usar lazy wrapper:

```ts
import { LumoraTreeGridLazy } from '@lumora/ui-syncfusion/next';
```

## Advanced (S-SF-WRAPPERS-03)

- 	oolbarPreset: 
one | minimal | standard`r
- contextMenu: menu contextual nativo
- llowEditing: edicion cell-mode
- columns[].cellTemplate: template por celda
- ggregates: footer wrapper-level (sum/count/avg)

