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
