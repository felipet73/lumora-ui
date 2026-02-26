# TREE-EXPLORER-DND

## Contrato (Fase 1)
- `canDrop?(payload: { draggedIds: string[]; targetId: string; position: "inside" | "before" | "after" }): boolean`
- `onMove?(payload: { draggedIds: string[]; targetId: string; position: "inside" | "before" | "after" }): void`

`TreeExplorer` emite `onMove` al finalizar pointer drag si `canDrop` permite el payload.

## Modelo controlado
- El componente no aplica reordenamiento interno definitivo.
- El parent recibe `onMove` y decide mutar `nodesById/childrenById/rootIds`.
- Esto mantiene desacople con reglas de dominio (BIM/3D).

## Integracion BIM/3D
- `inside`: mover objetos a un grupo/escena.
- `before/after`: reordenar hermanos.
- Validaciones de negocio recomendadas en `canDrop`:
  - evitar ciclos (nodo dentro de su descendencia)
  - restringir tipos destino (ej. `light` no puede contener hijos)
  - bloquear nodos protegidos

## Rendimiento en virtualizacion
- Pointer DnD usa estado minimo:
  - `dragging`, `dragIds`, `hoverTarget`.
- `hoverTarget` actualiza solo fila destino y posicion (`before|inside|after`).
- El indicador visual usa clases y tokens; no obliga render anidado ni relayout profundo.

## Feedback visual
- `before/after`: linea de insercion con `var(--accent)` + glow suave.
- `inside`: highlight de fila con mix de `var(--accent)`.
- `invalid`: usa tokens semanticos `var(--danger)`, `var(--danger-strong)` y glow `var(--danger-glow)`.
- Todos los estilos de drop se aplican solo dentro del componente (`.lu-tree-row...`) sin contaminar estilos globales.

## Comportamientos Pro (Fase 2)
- forbidden indicator:
  - `canDrop` se evalua solo para el `hoverTarget` actual.
  - si devuelve `false`, el drop no emite `onMove` y el indicador pasa a estado danger.
- auto-expand on hover:
  - si `position="inside"` y el target esta colapsado con hijos, se inicia timer de `700ms`.
  - aplica solo a targets con `kind` contenedor: `scene | group | folder`.
  - se cancela al cambiar hover o terminar drag.
  - se evita re-expansion repetida por target durante el mismo drag con `expandedDuringDrag`.
- auto-scroll near edge:
  - zona superior/inferior de `40px` en el viewport de lista virtualizada.
  - velocidad proporcional a cercania al borde (clamp).
  - loop `requestAnimationFrame` que se detiene al salir de zona o terminar drag.
- pointermove throttling:
  - procesamiento de hover/payload en RAF para evitar saturacion durante drag continuo.

## Reglas BIM sugeridas para canDrop
- `inside` permitido solo en nodos contenedores (`scene`, `group`, `folder`).
- prohibir `inside` sobre nodos no contenedores (`element`, `class`, etc.).
- prohibir mover un nodo dentro de su descendencia (anti-cycles).
- para `before/after`, permitir solo si comparten parent real en la misma vista.
- mantener validacion de dominio en parent antes de mutar el arbol.

## BIM ruleset v1
Implementacion reusable en `createBimCanDrop(...)`:
- `inside` en vistas virtuales (`class/system/layer`) => `forbidden`.
- `inside` solo en contenedores reales (`scene/group/folder`).
- `inside` en `element` => `forbidden`.
- anti-cycles:
  - por node ids (subtree en la vista actual),
  - y por identidad real (`elementId ?? node.id`) para evitar inconsistencias multi-vista.
- `before/after`:
  - permitido solo cuando todos los dragged comparten el mismo `parentId` del `target` en esa vista.
  - si el mapping draggedId->nodeId no es seguro (ambiguo o inexistente), se marca `forbidden` por seguridad.

Razon de diseño:
- `class/system/layer` son vistas virtuales; no representan contenedores reales del modelo BIM.
- Reparenting real se limita a `scene/group/folder` para evitar estructuras invalidas.
