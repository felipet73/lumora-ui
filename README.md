# LumoraNET UI (Monorepo)

Design system y librería de componentes para microfrontends (React/Next hoy, Angular futuro),
con tokens (CSS variables), temas (white/dark/dark-blue/dark-green) y adaptadores Syncfusion.

## Getting Started
1) Instala Node 20+ y pnpm 9+.
2) Desde la raíz del repo, ejecuta `pnpm install`.
3) Ejecuta scripts del monorepo según necesidad.

## Scripts raíz
- `pnpm dev`: ejecuta `turbo run dev --parallel`
- `pnpm build`: ejecuta `turbo run build`
- `pnpm lint`: ejecuta `turbo run lint`
- `pnpm typecheck`: ejecuta `turbo run typecheck`
- `pnpm test`: ejecuta `turbo run test`

## Validación rápida
- `pnpm install`
- `pnpm -r build`

## Estructura
- `apps/storybook`: placeholder de documentación visual.
- `apps/playground-next`: placeholder de integración real.
- `packages/tokens`: contrato de tokens y temas.
- `packages/styles`: estilos base Lumora.
- `packages/ui-react`: componentes React.
- `packages/ui-syncfusion`: wrappers Syncfusion.
- `docs/`: especificaciones y decisiones.
- `prompts/`: prompts versionados para Codex.
