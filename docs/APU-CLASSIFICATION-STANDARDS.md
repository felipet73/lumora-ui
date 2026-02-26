# APU CLASSIFICATION STANDARDS

## Objetivo
Definir una clasificacion dual para catalogo APU que combine estandares internacionales con navegacion local por pais.

## Modelo dual
- `Standard`: referencia base interoperable (`MasterFormat`, `UniFormat`, `OmniClass`).
- `Local overlay`: arbol por pais/organizacion que mapea a codigos standard cuando aplica.

## Principio de interoperabilidad
- El APU guarda `standardRefs` como referencia canonica.
- El overlay local (`localRefId`) optimiza UX regional sin perder compatibilidad global.
- Un nodo local puede mapear a multiples codigos standard (`mapsTo[]`).

## Nivelado UI (max 5)
1. Division / dominio
2. Grupo
3. Subgrupo
4. Work result
5. APU

## Ecuador (overlay v0)
- Nivel 1 local: `Viales`, `Edificacion`, `Hidrosanitarias`, `Electricas`, `Urbanizacion`.
- Cada nodo local intenta mapear a `MasterFormat`.
- Si no hay mapeo claro, se permite `mapsTo` vacio temporalmente.

## Comportamiento de sincronizacion
- Vista activa `Standard`: filtra APUs por `standardRefs`.
- Vista activa `Local`: filtra APUs por `localRefId` (incluye descendencia del nodo).
- Al seleccionar un APU:
  - si tiene ruta en la vista activa, se navega/selecciona esa ruta;
  - si no tiene ruta local pero si `standardRefs`, se usa fallback a `Standard`.

## Notas de implementacion
- Seeds iniciales son navegables pero resumidos (no catalogo completo).
- La expansion futura se realiza agregando nodos standard/local sin romper contrato de APU.
