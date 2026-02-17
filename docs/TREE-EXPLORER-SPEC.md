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
- `nodesById: Record<string, { id, name, type, parentId? }>`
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

## Interaccion y estado
- `expanded`: `Set<string>` por ID.
- `selected`: `Set<string>` por ID.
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
- Debounce de `200ms`.
- Filtro por nombre + tipo.
- En resultados se incluyen ancestros para preservar contexto visual.
- Al cambiar seleccion, el item se hace "reveal" via `scrollToIndex` y recibe focus programatico.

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
- Perf observability:
  - Story `TreeExplorer/50k` registra `performance.mark/measure` para commits de seleccion y expand/collapse.
