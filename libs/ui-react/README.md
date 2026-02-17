# @lumora/ui-react

## Proposito
Componentes React base de Lumora alineados a tokens y estilos compartidos.

## Instalacion
```bash
pnpm add @lumora/ui-react @lumora/tokens @lumora/styles
```

## Estilos requeridos
```tsx
import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';
import '@lumora/ui-react/styles.css';
```

## API v1
- `ThemeProvider`
- `Button`, `IconButton`
- `Input`, `SearchInput`
- `Tabs`
- `Panel`, `SidebarShell`
- `ListRow`
- `TreeExplorer`
- `Tooltip`

## Dependencias permitidas (Nx boundaries)
- Puede depender de: `@lumora/tokens`, `@lumora/styles`.
- No puede depender de apps.

## Ejemplo
```tsx
import { ThemeProvider, Button, SearchInput } from '@lumora/ui-react';

export function Demo() {
  return (
    <ThemeProvider theme="dark">
      <Button variant="accent">Guardar</Button>
      <SearchInput placeholder="Buscar" />
    </ThemeProvider>
  );
}
```

## TreeExplorer (virtualizado)
```tsx
import { TreeExplorer, type TreeExplorerNode } from '@lumora/ui-react';

const nodesById: Record<string, TreeExplorerNode> = {
  scene: { id: 'scene', name: 'Main Scene', type: 'scene' },
  group: { id: 'group', name: 'Environment', type: 'group', parentId: 'scene' },
  mesh: { id: 'mesh', name: 'Floor', type: 'mesh', parentId: 'group' }
};

const childrenById = {
  scene: ['group'],
  group: ['mesh'],
  mesh: []
};

export function ExplorerDemo() {
  return (
    <TreeExplorer
      nodesById={nodesById}
      childrenById={childrenById}
      rootIds={['scene']}
      expandedIds={['scene', 'group']}
      selectedIds={['mesh']}
      onExpandedChange={(ids) => console.log(ids)}
      onSelectedChange={(ids) => console.log(ids)}
      onMoveNodes={(sourceIds, targetId) => console.log(sourceIds, targetId)}
      getItemIcons={(node) => (node.type === 'mesh' ? ['M', 'L'] : [])}
      getItemOptions={() => [{ id: 'rename', label: 'Rename' }]}
      onItemOptionSelect={(node, optionId) => console.log(node.id, optionId)}
    />
  );
}
```

Notas de rendimiento:
- Lista aplanada + virtualizacion (`@tanstack/react-virtual`).
- Altura de fila fija (34px) para calculo estable del viewport.
- Filas memoizadas (`React.memo`) para reducir re-render en scroll/seleccion.
- Search con debounce (200ms) y `reveal + focus` del item seleccionado.
- Teclas mantenidas (ArrowUp/ArrowDown) con loop controlado (`requestAnimationFrame`).
- Seleccion por rango (Shift) ejecutada en `startTransition` para mejor respuesta en listas grandes.
- Expand/collapse por doble click y por click en chevron (toggle explicito por fila).
- Recomendado iniciar con pocos nodos expandidos en datasets grandes.
- Soporta drag & drop (uno o varios seleccionados) via `onMoveNodes`.
- Soporta hasta 3 iconos adicionales por item (`getItemIcons`) y menu por fila (`getItemOptions`).
