# PLANS (LumoraNET UI)

## Iteracion 0 - Bootstrap del repo
- [x] Crear estructura base del monorepo
- [x] Definir tooling (pnpm + turbo + changesets)
- [x] Definir contrato de tokens y 4 temas
- [x] Montar Storybook
- [x] Crear UI core React
- [x] Crear wrappers Syncfusion
- [x] Implementar TreeExplorer virtualizado
- [ ] CI + release

## Iteracion 1 - Tooling baseline funcional
- [x] Configurar monorepo funcional con pnpm-workspace + turbo
- [x] Configurar TypeScript base + tsconfig por workspace
- [x] Configurar ESLint + Prettier en toda la base
- [x] Preparar paquetes publicables con build placeholder (`tsup`)
- [x] Preparar apps placeholder (`storybook`, `playground-next`)
- [x] Registrar changeset minimo para baseline de tooling
- [x] Integrar Storybook real
- [ ] Integrar Next real

## Migracion a Nx
- [x] Crear punto de rollback pre-migracion (`pre-nx-migration`)
- [x] Capturar baseline funcional en `docs/MIGRATION-NX.md`
- [x] Validar estado actual (`install`, `build`, `typecheck`, `lint`)
- [x] Introducir configuracion Nx sin cambiar output visual
- [x] Mapear targets Nx equivalentes a scripts actuales
- [x] Revalidar baseline visual/funcional post-migracion

## M2 - Nx libs/apps alignment
- [x] Mover `packages/*` a `libs/*`
- [x] Mantener `apps/storybook` y `apps/playground-next`
- [x] Crear/ajustar `project.json` por app/lib con targets `build/lint/typecheck/test`
- [x] Ajustar imports/paths para compilar
- [x] Mantener README por libreria
- [x] Crear changeset de refactor de estructura

## Iteracion 2 - TreeExplorer virtualizado
- [x] Implementar `TreeExplorer` en `libs/ui-react` con lista aplanada + virtualizacion
- [x] Soportar seleccion avanzada (single, Ctrl/Cmd toggle, Shift rango)
- [x] Soportar expand/collapse por ID y navegacion por teclado
- [x] Agregar busqueda con debounce (200ms) y filtro por nombre/tipo
- [x] Estilizar con tokens y clases Lumora sin hardcodes
- [x] Documentar arquitectura y limites en `docs/TREE-EXPLORER-SPEC.md`
- [x] Actualizar `docs/COMPONENT-STANDARDS.md` con estados del explorer
- [x] Crear stories `TreeExplorer/50k` y `TreeExplorer/ScenePanel`
- [x] Registrar ADR y changeset del paso

## Iteracion 3 - Floating Glass Navigation
- [x] Crear `FloatingGlassNavBar` reutilizable en `@lumora/ui-react`
- [x] Implementar subcomponentes (`Breadcrumbs`, `DynamicToolbarSlot`, `GlassSearch`, `Collaborators`, `ProfileChip`)
- [x] Estilizar patron glass con tokens-only y micro-interacciones
- [x] Introducir tokens `--glass-bg` y `--glass-border` en 4 temas
- [x] Agregar stories de navegacion (default / collaborators / toolbar variants)
- [x] Documentar uso en `docs/NAVBAR-GLASS.md` y `libs/ui-react/README.md`
- [x] Registrar ADR + changeset de la iteracion

## Registro de iteraciones
### Iteracion 0
Alcance:
- Repo inicial + docs + prompts + configs base

Entregables:
- Estructura de carpetas
- Documentos en docs/
- Prompts en prompts/
- README + configs

### Iteracion 1
Alcance:
- Monorepo funcional para build/lint/typecheck/test en workspaces

Entregables:
- Tooling baseline (pnpm, turbo, TypeScript, ESLint, Prettier)
- Paquetes y apps en modo placeholder ejecutable
- Changeset inicial de baseline

### Migracion a Nx
Alcance:
- Preparacion y ejecucion de migracion a Nx sin cambios visuales.

Entregables:
- Estructura `apps/` y `libs/` con proyectos Nx.
- Targets Nx equivalentes para build/lint/typecheck/test.
- Validacion end-to-end del baseline visual y tecnico.

## Iteracion 4 - FloatingPanel (tool window)
- [x] Crear `FloatingPanel` en `libs/ui-react/src/panels`
- [x] Implementar drag por header + clamp al viewport
- [x] Implementar collapse/expand movible aun colapsado
- [x] Implementar close `X` + estado modal opcional (overlay/backdrop/escape)
- [x] Agregar estilos token-only para panel/overlay
- [x] Crear stories (basic/collapsed/modal/tabs-list/grid-mock)
- [x] Documentar en `docs/FLOATING-PANEL.md`
- [x] Registrar ADR + changeset minor

## Iteracion 5 - FloatingPanel layout system (FP-02)
- [x] Agregar resize con handles (edges/corners) y min sizes
- [x] Agregar dock/snap (`left/right/bottom/free`) con preview
- [x] Persistir layout por `id` en storage (position/size/dock/collapsed)
- [x] Mantener soporte controlled/uncontrolled para `size` y `dock`
- [x] Crear stories de resizable/dock/persist/multi-panels
- [x] Actualizar docs `FLOATING-PANEL.md`
- [x] Registrar ADR + changeset minor

## Iteracion 6 - FloatingPanel stacking + icon polish
- [x] Implementar `PanelStackProvider` + `usePanelZIndex`
- [x] Integrar bring-to-front en `FloatingPanel`
- [x] Crear story de stacking multi-panel
- [x] Estandarizar icon config (`16px`, stroke global) con `UiIcon`
- [x] Aplicar polish visual de iconos en navbar/panel controls
- [x] Registrar changesets patch (stacking + icon refinement)

## Iteracion 7 - FloatingPanel minimization bar (FP-06)
- [x] Agregar estado `minimized` controlled/uncontrolled en `FloatingPanel`
- [x] Extender `PanelStackProvider` con acciones `minimize/restore/close`
- [x] Crear `MinimizationBar` con chips y overflow horizontal
- [x] Integrar boton minimize en header de panel
- [x] Crear story `Panels/MinimizationBar demo`
- [x] Actualizar docs `FLOATING-PANEL.md`
- [x] Registrar changeset minor

## Iteracion 8 - Command Palette (CMD-01)
- [x] Crear modulo `commands` (`types`, `useCommandPalette`, `CommandPalette`)
- [x] Implementar hotkey global `Ctrl+K` / `Meta+K` y cierre con `Escape`
- [x] Implementar busqueda fuzzy simple + ranking por title/keywords
- [x] Implementar navegacion teclado (`ArrowUp/ArrowDown/Enter`)
- [x] Estilo glass modal + overlay + resultados agrupados por group
- [x] Agregar story `Commands/CommandPalette` (30 comandos demo)
- [x] Crear docs `COMMAND-PALETTE.md`
- [x] Registrar ADR + changeset minor

## Iteracion 9 - FloatingPanel magnetic snapping
- [x] Agregar config de snapping (`snapEnabled`, `snapDistance`, `snapTargets`, `snapLines`) en `FloatingPanel`
- [x] Extender `PanelStackProvider` con registro de rects por panel y calculo de snap
- [x] Integrar snapping en drag y resize con procesamiento RAF
- [x] Renderizar guias globales de snap (vertical/horizontal) token-only
- [x] Crear story `Panels/Snapping demo` con toggles
- [x] Actualizar `docs/FLOATING-PANEL.md`
- [x] Registrar changeset minor de la iteracion

## Iteracion 10 - Workspace layout manager (FP-05)
- [x] Definir `PanelLayout` y `WorkspaceLayout`
- [x] Extender `PanelStackProvider` con `exportLayout/applyLayout`
- [x] Agregar presets (`savePreset/loadPreset/listPresets/deletePreset`) en localStorage
- [x] Integrar `FloatingPanel` con `getLayout/applyLayout`
- [x] Crear story `Panels/LayoutManager`
- [x] Documentar en `docs/PANEL-LAYOUTS.md`
- [x] Registrar ADR + changeset minor

## Iteracion 11 - APU Inspector Tree (MVP)
- [x] Crear modulo `apu/` con componentes y tipos base
- [x] Implementar lista virtualizada de APUs con expand/collapse inline
- [x] Implementar grupos EQ/MO/MAT/TR/SUB/OTH con lineas editables
- [x] Implementar busqueda rapida con debounce + index cache
- [x] Agregar stories (basic / 5k / expanded groups)
- [x] Documentar en `docs/APU-INSPECTOR-TREE.md`
- [x] Registrar ADR + changeset minor

## Iteracion 12 - APU clasificacion dual (Standard + Local Overlay)
- [x] Extender tipos APU con `standardRefs` + `localRefId` y contexto de pais
- [x] Agregar modelo `StandardNode` / `LocalNode` (max 5 niveles) y seeds iniciales
- [x] Implementar selector dual en `ApuInspectorTree` (`Standard` | `Local`)
- [x] Filtrar APUs por nodo de clasificacion activo (standard/local)
- [x] Sincronizar seleccion de APU con auto-ruta/fallback entre vistas
- [x] Agregar story `APU/Workbench (Standard vs Local)`
- [x] Documentar en `docs/APU-CLASSIFICATION-STANDARDS.md`
- [x] Registrar ADR + changeset minor

## Iteracion 13 - ClassificationTreeDropdown multi-format (S-CLASS-02)
- [x] Crear tipos de clasificacion (`ClassificationFormat`, `ClassificationNode`, `ClassificationValue`)
- [x] Crear wrapper `ClassificationDropDownTree` en `ui-syncfusion` con `nodeTemplate`
- [x] Crear control compuesto en `ui-react` (format selector + search + results + tree)
- [x] Implementar busqueda debounced + index cache + transition
- [x] Aplicar iconografia folder/leaf con estilos Lumora tokens-only
- [x] Enforzar maximo 5 niveles (warn dev en datos invalidos)
- [x] Agregar story `Classification/Dropdown (Standard + Custom)`
- [x] Documentar en `docs/CLASSIFICATION-DROPDOWN.md`
- [x] Registrar ADR + changeset minor

## Iteracion 14 - Syncfusion runtime real + licencia (SETUP-SF-01)
- [x] Instalar paquetes `@syncfusion/ej2-react-*` requeridos por wrappers actuales
- [x] Crear `syncfusion-theme.ts` para cargar CSS base bootstrap5 + overrides Lumora
- [x] Crear `license.ts` + `init.ts` con registro de licencia idempotente
- [x] Exportar `initSyncfusion` y documentar uso en shell de microfrontends
- [x] Conectar `ClassificationDropDownTree` a `DropDownTreeComponent` real
- [x] Conectar `LumoraGrid` a `GridComponent` real manteniendo API Lumora
- [x] Validar `nx build ui-syncfusion`, `nx build ui-react`, `nx build storybook`

## Iteracion 15 - LumoraGrid enterprise (S-GRID-03)
- [x] Extender API de columnas (`icon`, `badge`, `actions`, templates y editores)
- [x] Implementar context menu configurable por fila/celda
- [x] Implementar editores por tipo (`number`, `currency`, `dropdown`, `text`, `custom`)
- [x] Agregar keyboard UX base (Enter/Escape/Delete)
- [x] Mejorar aggregates/footer para legibilidad
- [x] Agregar stories: basic, icons+badges, context-menu, cell-editors, aggregates
- [x] Crear docs `docs/LUMORA-GRID.md`
- [x] Registrar changeset minor

## Iteracion 16 - ui-apu integration (APU-Grid-01)
- [x] Crear `libs/ui-apu` (Nx lib) sin ciclos con `ui-react`/`ui-syncfusion`
- [x] Implementar `ApuComponentsGrid` usando `LumoraGrid`
- [x] Implementar `ApuInspectorWithGrid` (integracion de grupos APU con grids)
- [x] Agregar stories `APU/ComponentsGrid/*` y `APU/InspectorWithGrid`
- [x] Crear docs `docs/APU-COMPONENTS-GRID.md`
- [x] Registrar changeset minor
