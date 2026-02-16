# LumoraNET UI (Monorepo)

Design system y librería de componentes para microfrontends (React/Next hoy, Angular futuro),
con tokens (CSS variables), temas (white/dark/dark-blue/dark-green) y adaptadores Syncfusion.

## Getting started (Punto 0)
1) Instala Node 20+ y pnpm.
2) Luego sigue los pasos en docs/PLANS.md.

## Objetivos
- Tokens y temas como “source of truth”
- UI React propia publicable a NPM
- Wrappers Syncfusion alineados visualmente
- Documentación viva (Storybook) + control (Changesets + ADR)

## Estructura
- packages/tokens: CSS vars y contrato de tokens
- packages/styles: estilos base (classes utilitarias Lumora)
- packages/ui-react: componentes propios
- packages/ui-syncfusion: wrappers Syncfusion
- apps/storybook: docs visuales
- apps/playground-next: integración real
- docs/: especificaciones y decisiones
- prompts/: prompts versionados para Codex
