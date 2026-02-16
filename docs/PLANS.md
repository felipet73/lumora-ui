# PLANS (LumoraNET UI)

## Iteracion 0 - Bootstrap del repo
- [x] Crear estructura base del monorepo
- [x] Definir tooling (pnpm + turbo + changesets)
- [ ] Definir contrato de tokens y 4 temas
- [ ] Montar Storybook
- [ ] Crear UI core React
- [ ] Crear wrappers Syncfusion
- [ ] Implementar TreeExplorer virtualizado
- [ ] CI + release

## Iteracion 1 - Tooling baseline funcional
- [x] Configurar monorepo funcional con pnpm-workspace + turbo
- [x] Configurar TypeScript base + tsconfig por workspace
- [x] Configurar ESLint + Prettier en toda la base
- [x] Preparar paquetes publicables con build placeholder (`tsup`)
- [x] Preparar apps placeholder (`storybook`, `playground-next`)
- [x] Registrar changeset minimo para baseline de tooling
- [ ] Integrar Storybook real
- [ ] Integrar Next real

## Migracion a Nx
- [x] Crear punto de rollback pre-migracion (`pre-nx-migration`)
- [x] Capturar baseline funcional en `docs/MIGRATION-NX.md`
- [x] Validar estado actual (`install`, `build`, `typecheck`, `lint`)
- [ ] Introducir configuracion Nx sin cambiar output visual
- [ ] Mapear targets Nx equivalentes a scripts actuales
- [ ] Revalidar baseline visual/funcional post-migracion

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
- Cambioset inicial de baseline

### Migracion a Nx
Alcance:
- Preparacion de migracion sin cambios en UI ni estilos.

Entregables:
- Documento de baseline + riesgos + rollback.
- Punto seguro pre-migracion.
- Checklist de ejecucion para migracion controlada.
