# MIGRATION-NX

## Objetivo
Migrar el monorepo actual (pnpm + turbo) hacia Nx sin cambiar la UI ni el output visual.

## Alcance
- Cambiar orquestacion/build graph a Nx.
- Mantener paquetes/apps/componentes, tokens y estilos sin cambios funcionales/visuales.
- Mantener scripts de CI equivalentes (install, build, typecheck, lint).

## Baseline funcional de referencia (pre-migracion)
Referencia de rollback: rama `pre-nx-migration` en commit `85275da`.

### Themes activos
- `white`
- `dark`
- `dark-blue`
- `dark-green`

### Componentes @lumora/ui-react v1
- `Button`, `IconButton`
- `Input`, `SearchInput`
- `Tabs`
- `Panel`, `SidebarShell`
- `ListRow`
- `Tooltip` (Radix)
- `ThemeProvider`

### Stories/paginas de referencia en apps/storybook
- `Button.stories.tsx`
- `Input.stories.tsx`
- `Tabs.stories.tsx`
- `Layout.stories.tsx`
- `ListRow.stories.tsx`
- `Tooltip.stories.tsx`
- Composicion: `AllStories.tsx`
- Entrada: `main.tsx`

## Riesgos
- Cambios en resolucion de modules/aliases (`@lumora/*`).
- Diferencias de cache/task graph entre Turbo y Nx.
- Cambios en scripts o targets que alteren orden de build.
- Integracion Vite/React en app storybook al mapear ejecutores Nx.

## Rollback
1) Validar estado actual: `git status`.
2) Volver al punto seguro:
   - `git checkout pre-nx-migration`
   - o `git checkout 85275da`
3) Reinstalar y validar:
   - `corepack pnpm install`
   - `corepack pnpm -r build`
   - `corepack pnpm -r typecheck`
   - `corepack pnpm -r lint`

## Criterio de exito de migracion
- Mismos themes y componentes renderizados en storybook.
- Sin diferencias visuales esperadas en stories.
- `install`, `build`, `typecheck`, `lint` pasan en Nx.