# NAVBAR-GLASS

## Proposito
Definir un patron de navegacion flotante estilo glass para flujos editoriales (BIM/IFC, scene editors) usando solo tokens Lumora.

## Composicion
- `FloatingGlassNavBar`: contenedor principal.
- `LumoraBreadcrumbs`: ubicacion jerarquica con colapso (`...`) cuando la ruta crece.
- `Tabs` (opcional): navegacion de secciones con `activeTabId` controlado o no controlado.
- `ToolbarStrip`: strip horizontal para acciones con overflow (`wheel => scroll-x`, grab cursor, fade edges, botones left/right).
- `DynamicToolbarSlot`: acciones configurables (`iconButton`, `button`, `toggle`, `dropdown`) y agrupacion opcional.
- `GlassSearch`: busqueda compacta con debounce de 200ms.
- `CollaboratorsAvatars`: stack de colaboradores online con max visible y `+N`.
- `ProfileMenu`: perfil final + dropdown accesible con acciones de cuenta.

## Layout 2-row
- `RowTop`: breadcrumbs compactos (contexto jerarquico).
- `RowBottom`: tabs + toolbar + search + collaborators + profile.
- Mantener breadcrumbs con tipografia menor (`--text2`) y nivel actual resaltado (`--text` + glow sutil).

## Guidelines
- Mostrar maximo 5-7 acciones en toolbar; mover el resto a dropdown.
- Limitar avatars visibles a 6; usar contador `+N` para evitar ruido visual.
- `ProfileChip` debe permanecer al extremo derecho para consistencia.
- Breadcrumbs deben representar contexto actual (workspace/proyecto/modulo).
- `onSearch` debe delegar al parent (sin logica de negocio en componente).
- `tabs` es opcional. Si se usa:
  - `activeTabId` y `onTabChange` pueden controlarse desde parent.
  - si no se pasa `activeTabId`, el componente maneja estado interno.
- `profileMenuItems` es opcional:
  - si se provee, `ProfileChip` abre dropdown de menu.
  - soporta `intent: "danger"` para acciones destructivas (ej. Sign out).
- `toolbarGroups` es opcional:
  - si se provee, renderiza grupos separados por `divider` vertical.
  - si no se provee, `toolbarActions` se renderiza como un grupo unico.
- Tooltips:
  - acciones `iconButton` muestran tooltip por label.
  - avatars muestran `name + status`.
  - profile muestra tooltip con nombre.

## Styling rules
- Todo color/sombra/foco usa tokens (`--glass-bg`, `--glass-border`, `--border`, `--text`, `--accent`, `--danger`, `--focus`, `--shadow`).
- El efecto glass usa blur (`backdrop-filter`) sin hardcodes de color.
- Hover: lift sutil (1px) + glow.
- Efecto especular: pseudo-elemento superior con gradiente tokenizado.
- Tabs activos: `ActivePill` absoluto con animacion (translate + width/height) usando `color-mix` con `--accent`.
- Avatar states:
  - `online`: `--accent`
  - `busy`: `--danger`
  - `away`: `color-mix(in oklab, var(--text2) 60%, var(--accent) 40%)`

## Toolbar overflow behavior
- `ToolbarStrip` detecta overflow y activa fade edges izquierda/derecha.
- Scroll horizontal:
  - rueda vertical del mouse desplaza horizontalmente.
  - drag con pointer (`grab/grabbing`) para scrubbing rapido.
  - botones de scroll laterales aparecen solo cuando hay overflow.
- Recomendacion: usar `iconButton` para toolbars densas y dejar el contexto en tooltip.

## Icon mapping (toolbar)
- Tamanio estandar: `16px` (stroke `1.9` desde `icons/config.ts`).
- Render centralizado via `UiIcon` para evitar variaciones entre toolbar/profile/panels.
- Fallback por `id/label` (si una accion no define icon):
  - Save, Snap, Create, Views, Filters, Isolation, Lock, Reset, Assist, Cleanup.
- `iconButton` debe incluir `aria-label` y tooltip.

## Profile avatar spec
- Avatar principal: `40px` con doble ring glass.
- Estado opcional (`profile.status`):
  - `online`: `--accent`
  - `busy`: `--danger`
  - `away`: `color-mix(in oklab, var(--text2) 60%, var(--accent) 40%)`
- Si el menu esta abierto, el profile chip entra en estado activo (tint + glow).

## Integracion
```tsx
<FloatingGlassNavBar
  breadcrumbs={[{ id: 'root', label: 'Workspace' }, { id: 'scene', label: 'Scene Editor' }]}
  toolbarActions={[{ id: 'save', type: 'button', label: 'Save', onClick: save, intent: 'primary' }]}
  onSearch={(query) => setSearch(query)}
  collaborators={[{ id: 'u1', name: 'Ana', status: 'online' }]}
  profile={{ name: 'Felipe Mora', onOpenMenu: openProfile }}
/>
```
