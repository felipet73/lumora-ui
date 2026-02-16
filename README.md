# LumoraNET UI (Monorepo)

Design system y libreria de componentes para microfrontends (React/Next hoy, Angular futuro),
con tokens (CSS variables), temas (white/dark/dark-blue/dark-green) y adaptadores Syncfusion.

## Getting Started
1) Instala Node.js 20+.
2) Habilita Corepack: `corepack enable`.
3) Instala dependencias: `corepack pnpm install`.

## Scripts de raiz
- `corepack pnpm dev`
- `corepack pnpm build`
- `corepack pnpm lint`
- `corepack pnpm typecheck`
- `corepack pnpm test`
- `corepack pnpm format`
- `corepack pnpm changeset`
- `corepack pnpm version-packages`

## Validacion reproducible
1) `corepack pnpm install`
2) `corepack pnpm -r build`
3) `corepack pnpm -r typecheck`
4) `corepack pnpm -r lint`

## Estructura
- `packages/tokens`: contrato de tokens y temas.
- `packages/styles`: estilos base Lumora.
- `packages/ui-react`: componentes React.
- `packages/ui-syncfusion`: wrappers Syncfusion.
- `apps/storybook`: placeholder de documentacion visual.
- `apps/playground-next`: placeholder de integracion real.