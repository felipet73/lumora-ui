# TREE-EXPLORER-SPEC

## Objetivo
Definir un TreeExplorer de alto rendimiento para paneles tipo "Scenes / Objects", con interaccion de seleccion avanzada y soporte de temas via tokens.

## Arquitectura
- Estrategia: lista aplanada (`flat list`) con `depth` por nodo.
- Virtualizacion: `@tanstack/react-virtual` con `overscan` para scroll fluido.
- Renderizado: filas absolutas dentro de contenedor virtualizado, sin DOM anidado profundo.
- Cache de visibles: `visibleRows` se recalcula solo cuando cambia `data`, `expanded` o `search/tab`.
- Fila fija: `34px` por fila para mantener estimacion estable y evitar layout thrashing.
- Filas memoizadas: componente `Row` con `React.memo` y props minimas (`id`, `depth`, `selected`, `expanded`).
- Navegacion con teclas mantenidas: loop con `requestAnimationFrame` y throttling (~48ms) para evitar bursts de eventos.
- Rango (Shift) aplicado en `startTransition` para reducir bloqueos perceptibles en rangos grandes.

## Contrato de datos publico
- `nodesById: Record<string, { id, name, type, kind?, elementId?, parentId?, bim? }>`
  - `kind`: `scene | group | folder | element | class | system | layer | unknown`
  - `elementId`: id estable del objeto BIM/modelo (si aplica)
  - `bim`: `{ ifcClass?, ifcGuid?, ifcType?, spatialPath?, schema? }`
- `childrenById: Record<string, string[]>`
- `rootIds: string[]`
- `expandedIds?: string[]`
- `selectedIds?: string[]`
- Callbacks:
  - `onExpandedChange(ids: string[])`
  - `onSelectedChange(ids: string[])`
  - `onRename?(id: string, name: string)`
  - `onActivate?(id: string)`
- Renderers opcionales:
  - `getIcon(type)`
  - `renderIcon(node)`
  - `getItemIcons(node)` (hasta 3 iconos adicionales por row)
  - `getItemOptions(node)` + `onItemOptionSelect(node, optionId)` para dropdown por item
  - `renderRightSlot(node)`
- DnD:
  - `onMoveNodes(sourceIds, targetId)` para mover uno o varios items al destino.
- Estado de carga:
  - `isLoading?: boolean`
  - `loadingLabel?: string`
  - `skeletonRows?: number`
  - Muestra skeleton tokenizado y bloquea interaccion de lista mientras carga.

## Interaccion y estado
- `expanded`: `Set<string>` por ID.
- `selected`: `Set<string>` por seleccion real (`elementId` cuando existe; si no, `node.id`).
- Anchor de seleccion para rangos Shift.
- Estado inicial recomendado: colapsado, expandiendo solo escenas raiz para evitar costo inicial alto.
- Operaciones soportadas:
  - Click: seleccion unica.
  - Click en chevron: toggle expand/collapse sin alterar seleccion.
  - Ctrl/Cmd + click: toggle por fila.
  - Shift + click: seleccion de rango visible.
  - Drag & drop: arrastra seleccion actual (o item activo) y suelta sobre destino.
  - Doble click: expand/collapse + `onActivate`.
  - Teclado:
    - `ArrowUp/ArrowDown`: mover seleccion.
    - `ArrowLeft`: colapsar o ir a parent.
    - `ArrowRight`: expandir o ir al primer child.
    - `Ctrl/Cmd + A`: seleccionar visibles.

## Busqueda
- Flujo separado:
  - `searchText` (input inmediato, sin bloquear typing)
  - `appliedQuery` (debounced 250ms)
  - `deferredQuery` (`useDeferredValue`) para priorizar UI interactiva.
- Filtro en `startTransition` para que el trabajo pesado no bloquee el input.
- Indice precomputado por dataset (`Map<nodeId, searchableText>`), sin `toLowerCase` por keypress.
- Filtro por `name + type + bim.ifcClass + bim.ifcGuid`.
- Límite defensivo de matches directos (`5000`) + ancestros para contexto visual.
- En resultados se incluyen ancestros para preservar contexto visual.
- Al cambiar seleccion, el item se hace "reveal" via `scrollToIndex` y recibe focus programatico.

## BIM/IFC
- Soporta nodos de vista (spatial/by-class/by-system) que apuntan al mismo `elementId`.
- La seleccion emitida (`onSelectedChange`) usa ids de elementos reales para mantener coherencia entre vistas.
- Iconos base se resuelven por `kind`; para `kind="element"` se prioriza mapping por `bim.ifcClass`.

### node.id vs elementId
- `node.id`: identificador del nodo en una vista especifica (ej. `spatial:el-001`, `class:IfcWall:el-001`).
- `elementId`: identificador real del objeto del modelo (compartido entre vistas).
- Regla de seleccion: `resolveSelectableId(node)` usa `elementId` si existe; en caso contrario usa `node.id`.

Diagrama simple:
```text
Spatial view node id:   spatial:el-001  ----\
                                             > resolveSelectableId => el-001
By Class view node id:  class:IfcWall:el-001/
```

Impacto en DnD:
- El payload de DnD mantiene ids seleccionables coherentes entre vistas.
- `canDrop/onMove` siguen siendo controlados por el parent, evitando acoplar reglas BIM al componente base.

## Quick Actions (controlled)
- Toolbar contextual visible solo cuando existe seleccion.
- `TreeExplorer` no aplica logica BIM ni muta el arbol por estas acciones:
  - `onCreateGroup({ name, elementIds })`
  - `onMoveToGroup({ groupId, elementIds })`
  - `onVisibilityChange({ elementIds, mode })`
- `elementIds` siguen la regla de seleccion real: `elementId ?? node.id`.
- `availableGroups` es una lista opcional inyectada por parent para picker de movimiento.

## Complejidad esperada
- Aplanado: `O(n)` sobre nodos recorridos.
- Filtro: `O(n)` sobre candidatos.
- Seleccion rango: `O(k)` para el rango visible.
- Memoria: `O(n)` para estructuras `Map/Set` auxiliares.

## Limites esperados
- Target de trabajo: hasta 50k nodos.
- Con virtualizacion activa solo se renderiza la ventana visible + overscan.
- Condicion de aceptacion: scroll y seleccion sin freeze perceptible en entorno de desarrollo Storybook.
- UI editor-like:
  - Row ancha, tipografia compacta, lineas de nivel, icono expand `+/-`, transicion sutil en toggle.
  - Loading elegante con spinner + skeleton por filas (altura fija de 34px).
- Perf observability:
  - Story `TreeExplorer/50k` registra `performance.mark/measure` para commits de seleccion y expand/collapse.

## Performance considerations
- `Row` memoizado con props primitivas y referencias estables para minimizar re-renders fuera de la fila objetivo.
- Cache de busqueda (`Map<nodeId, searchableText>`) con `name + ifcClass + ifcGuid` en lowercase; evita `toLowerCase` por render.
- Cache por fila para iconos/opciones/slots de acciones, invalidado solo cuando cambian `nodesById` o renderers.
- `visibleRows` aplanado memoizado por `expanded/search/dataVersion`; cambios de hover/drag no recalculan el flatten completo.
- `pointermove` consolidado con `requestAnimationFrame`; `canDrop` se evalua solo para `hoverTarget` actual.
- Scroll virtual + fila fija (`34px`) para mantener costos de layout constantes en datasets grandes.
