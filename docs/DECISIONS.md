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

## 2026-02-16
Decisión: Versionado y publicación con Changesets (`@changesets/cli`).
Motivo: Control explícito de versiones por paquete, changelogs y releases reproducibles en monorepo.
Consecuencias: Cada cambio publicable debe incluir archivo en `.changeset/`; la publicación se hace vía `pnpm release`.

## 2026-02-16
Decisión: Tooling baseline con ESLint Flat Config + Prettier + builds placeholder con `tsup` para paquetes publicables.
Motivo: Validar calidad mínima (lint/typecheck) y distribución básica (`dist` + tipos) desde Iteración 1.
Consecuencias: Cada workspace ejecuta `lint` y `typecheck`; los paquetes `tokens/styles/ui-react/ui-syncfusion` publican artefactos desde `dist/`.
