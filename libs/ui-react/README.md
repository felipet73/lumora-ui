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
- `FloatingGlassNavBar`
- `CommandPalette`
- `ClassificationTreeDropdown`

## Icons (internal contract)
- Modulo: `src/icons/`.
- Kinds soportados: `scene`, `group`, `folder`, `element`, `class`, `system`, `layer`, `unknown`.
- Para `kind="element"` existe mapping por `ifcClass` (IFC comun) con fallback generico.
- Helpers:
  - `getTypeIcon(type)` mantiene compatibilidad para tipos legacy.
  - `getIfcClassIcon(ifcClass)` resuelve icono para clases IFC.
  - `TypeIcon` renderiza por `kind`/`ifcClass` con tamanos `xs/sm/md` y clase base `lu-icon`.
- Estado visual:
  - default: `var(--text2)`
  - selected: `.is-selected` => `var(--accent)`
  - disabled: `.is-disabled` => `var(--muted)`
- Regla: el resto de componentes consume la capa Lumora (`TypeIcon`) y no depende directo del vendor de iconos.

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
      canDrop={({ draggedIds, targetId, position }) => !draggedIds.includes(targetId)}
      onMove={(payload) => console.log(payload)}
      isLoading={false}
      loadingLabel="Loading scene graph..."
      skeletonRows={12}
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
- Estado de carga elegante con spinner + skeleton (`isLoading`, `loadingLabel`, `skeletonRows`).
- Recomendado iniciar con pocos nodos expandidos en datasets grandes.
- Soporta drag & drop (uno o varios seleccionados) via `onMoveNodes`.
- DnD controlado por parent via `canDrop` y `onMove` con posiciones `before/inside/after`.
- Soporta hasta 3 iconos adicionales por item (`getItemIcons`) y menu por fila (`getItemOptions`).

Compatibilidad BIM/IFC:
- `TreeExplorerNode` soporta `kind`, `elementId` y `bim` metadata.
- Si `elementId` existe, `onSelectedChange` emite ese id real (no el id del nodo de vista).
- Esto permite multiples vistas (Spatial, By Class) apuntando a los mismos elementos sin perder coherencia de seleccion.

## FloatingGlassNavBar
```tsx
import { FloatingGlassNavBar } from '@lumora/ui-react';

export function HeaderDemo() {
  return (
    <FloatingGlassNavBar
      breadcrumbs={[
        { id: 'workspace', label: 'Workspace', href: '#' },
        { id: 'project', label: 'Airport BIM', href: '#' },
        { id: 'scene', label: 'Scene Editor' }
      ]}
      tabs={[
        { id: 'objects', label: 'Objects' },
        { id: 'assets', label: 'Assets' }
      ]}
      activeTabId="objects"
      onTabChange={(tabId) => console.log(tabId)}
      toolbarGroups={[
        {
          id: 'file',
          actions: [
            { id: 'save', type: 'iconButton', label: 'Save', onClick: () => {}, intent: 'primary' },
            { id: 'snap', type: 'iconButton', label: 'Snap', onClick: () => {} }
          ]
        },
        {
          id: 'view',
          actions: [{ id: 'filters', type: 'dropdown', label: 'Filters', items: [{ id: 'all', label: 'All', onClick: () => {} }] }]
        }
      ]}
      onSearch={(query) => console.log(query)}
      collaborators={[
        { id: 'u1', name: 'Ana Torres', status: 'online' },
        { id: 'u2', name: 'Bruno Diaz', status: 'busy' }
      ]}
      profile={{ name: 'Felipe Mora', status: 'online', onOpenMenu: () => {} }}
      profileMenuItems={[
        { id: 'profile', label: 'Profile', onClick: () => {} },
        { id: 'settings', label: 'Settings', onClick: () => {} },
        { id: 'logout', label: 'Sign out', onClick: () => {}, intent: 'danger' }
      ]}
    />
  );
}
```

Notas:
- `tabs` / `activeTabId` / `onTabChange` son opcionales.
- Si `activeTabId` no se pasa, `FloatingGlassNavBar` gestiona tab activo interno.

## Devtools (internal)
- Archivo interno: `libs/ui-react/src/devtools/mock-data.ts`.
- Incluye helpers deterministicos para stories:
  - `createSeededRandom`
  - `generateGridData`
  - `generateTreeData`
- Uso recomendado: Storybook y pruebas visuales locales.
- No forma parte del API publico principal de `@lumora/ui-react`.

## FloatingPanel
```tsx
import { FloatingPanel } from '@lumora/ui-react';
import { useState } from 'react';

export function Inspector() {
  const [open, setOpen] = useState(true);

  return (
    <FloatingPanel
      id="inspector"
      title="Inspector"
      subtitle="Properties"
      containerId="canvas-shell"
      open={open}
      onOpenChange={setOpen}
      modal={false}
      defaultPosition={{ x: 24, y: 90 }}
      defaultSize={{ width: 420, height: 360 }}
      resizable
      defaultDock="free"
      snapThreshold={18}
      persist
      persistKey="app:panels:inspector"
      collapsible
    >
      <div>Any UI can be hosted here: forms, lists, tabs, grids, charts.</div>
    </FloatingPanel>
  );
}
```

Notas:
- Drag solo desde header.
- Colapsado mantiene header visible y sigue siendo movible.
- `modal=true` habilita overlay + cierre por `Escape`.
- `containerId` renderiza el panel dentro del elemento padre indicado (portal), no en toda la ventana.
- Soporta resize por handles y snap dock (`left/right/bottom`) con restore a `free`.
- Puede persistir layout por panel (`persist`, `persistKey`, `storage`).
- Para stacking correcto entre paneles, envolver con `PanelStackProvider`.
- `PanelStackProvider` tambien expone layout manager para presets:
  - `savePreset(name)`
  - `loadPreset(name, { merge? })`
  - `listPresets()`
  - `deletePreset(name)`
  - `exportLayout(name?)`
  - `applyLayout(layout, { merge? })`

```tsx
import { FloatingPanel, PanelStackProvider } from '@lumora/ui-react';
```

## ApuInspectorTree
```tsx
import { ApuInspectorTree, type ApuItem } from '@lumora/ui-react';

const items: ApuItem[] = [];

export function ApuCatalog() {
  return (
    <ApuInspectorTree
      items={items}
      country="Ecuador"
      region="Sierra"
      currency="USD"
      countryContext={{ countryCode: 'EC', currency: 'USD', unitSystem: 'Metric' }}
      onAddToBudget={(apuId, versionId) => {
        console.log('add', apuId, versionId);
      }}
    />
  );
}
```

Notas:
- Lista principal virtualizada (APUs) con detalle expandible por grupos `EQ/MO/MAT/TR/SUB/OTH`.
- Search desacoplado (`searchText` inmediato + filtro debounced/indexado).
- Edicion inline para lineas (`qty`, `unitCost`) y acciones de duplicar/eliminar.
- Clasificacion dual:
  - `Standard` (MasterFormat/UniFormat/OmniClass) por `standardRefs`.
  - `Local` por pais/overlay (`localRefId`) con mapeo opcional `mapsTo`.
- Si falta ruta local para el APU seleccionado, el control puede hacer fallback a `Standard`.

## CommandPalette
```tsx
import { CommandPalette, type Command } from '@lumora/ui-react';
import { useState } from 'react';

const commands: Command[] = [
  { id: 'open-properties', title: 'Open Panels: Properties', group: 'Panels', run: () => {} },
  { id: 'dock-left', title: 'Toggle Dock Left', group: 'Views', run: () => {} }
];

export function CommandDemo() {
  const [open, setOpen] = useState(false);
  return <CommandPalette commands={commands} open={open} onOpenChange={setOpen} />;
}
```

Notas:
- Hotkeys globales: `Ctrl+K` / `Meta+K` para abrir/cerrar.
- Teclado: `ArrowUp`, `ArrowDown`, `Enter`, `Escape`.

## ClassificationTreeDropdown
```tsx
import { ClassificationTreeDropdown, type ClassificationFormat } from '@lumora/ui-react';

const formats: ClassificationFormat[] = [
  { id: 'MasterFormat', type: 'standard', label: 'MasterFormat', nodes: [] },
  { id: 'EC', type: 'custom', label: 'Ecuador Overlay', nodes: [] }
];

export function ClassificationDemo() {
  return <ClassificationTreeDropdown formats={formats} />;
}
```

Notas:
- Soporta formatos `standard` y `custom`.
- Search desacoplado (`searchText` inmediato + query debounced + transition).
- En nodos con hijos usa icono tipo carpeta; hojas usan icono tipo item.
- Enforza maximo 5 niveles (nodos invalidos se omiten y se reportan en `console.warn`).
