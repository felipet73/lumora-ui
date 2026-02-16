# RELEASE

## Estado
Changesets configurado en `.changeset/` (solo preparacion, sin publicar aun).

## Scripts
- `pnpm changeset`: crear un archivo de changeset.
- `pnpm version-packages`: aplicar versionado y changelogs con changesets pendientes.
- `pnpm release`: ejecuta build y luego publica (`changeset publish`).

## Tipos de version
- Patch: bugfix/estilo sin cambios de API.
- Minor: nueva funcionalidad backward-compatible.
- Major: breaking change.

## Flujo exacto
1) Crear cambios en codigo.
2) Crear changeset: `pnpm changeset`.
3) Commit de codigo + archivo en `.changeset/*.md`.
4) En rama de release, ejecutar: `pnpm version-packages`.
5) Commit de versiones/changelogs generados.
6) Publicar cuando corresponda: `pnpm release`.

## Validacion local (sin publicar)
1) `pnpm install`
2) `pnpm changeset --version`
3) Crear changeset de prueba en `.changeset/`
4) `pnpm changeset status`
