# RELEASE

## Estado
Changesets configurado desde el dia 1 en `.changeset/`.
En este paso no se publica nada en npm.

## Scripts de release
- `pnpm changeset`: crea un changeset.
- `pnpm version-packages`: aplica versiones y genera changelogs.
- `pnpm release`: ejecuta build y deja mensaje de publicacion manual.

## Flujo exacto (sin publicar)
1) Implementar cambios.
2) Crear changeset: `pnpm changeset`.
3) Commit de codigo + `.changeset/*.md`.
4) Ejecutar `pnpm version-packages`.
5) Commit de versiones/changelogs generados.
6) Crear tag/release notes (si aplica).

## Publicacion manual (cuando se habilite)
1) Verificar que `main` este verde en CI.
2) Ejecutar `pnpm changeset publish`.

## Tipos de version
- Patch: bugfix/estilo sin cambios de API.
- Minor: nueva funcionalidad backward-compatible.
- Major: breaking change.