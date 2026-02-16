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
