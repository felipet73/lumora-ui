# DECISIONS (ADR)

Formato:
- Fecha
- Decisión
- Motivo
- Consecuencias

## 2026-02-16
Decisión: Tokens como CSS variables + temas vía data-theme.
Motivo: Framework-agnostic para microfrontends (React/Angular) y fácil override.
Consecuencias: Todo componente debe consumir var(--token); no hardcode.

## 2026-02-16
Decisión: Monorepo con pnpm workspaces + Turborepo como task runner.
Motivo: Orquestación simple de scripts cross-package y escalabilidad para apps/packages.
Consecuencias: Los scripts raíz delegan en `turbo run`; cada workspace define scripts estándar (`dev`, `build`, `lint`, `typecheck`, `test`).
