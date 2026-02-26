# APU-INSPECTOR-TREE

## Proposito
`ApuInspectorTree` es un control tipo inspector expandible para APUs/Rubros/Partidas con enfoque en flujos de presupuesto y catalogo.

## Capacidades MVP
- Lista principal virtualizada de APUs.
- Expand/collapse inline por APU.
- Grupos colapsables por APU: `EQ`, `MO`, `MAT`, `TR`, `SUB`, `OTH`.
- Busqueda rapida con debounce (`250ms`) + indice cacheado.
- Edicion inline de lineas (qty, unitCost), duplicar y eliminar.
- Accion por APU: `Add to budget`.
- Selector de clasificacion dual: `Standard` (MasterFormat/UniFormat/OmniClass) y `Local (Country)`.

## API base
- `items: ApuItem[]`
- `country?`, `region?`, `currency?`
- `countryContext?: { countryCode, currency, unitSystem }`
- `sourceMode?` + `onSourceModeChange?`
- `classificationView?` + `onClassificationViewChange?`
- `standardNodes?`, `localNodes?`
- `expandedApuIds?` + `onExpandedApuIdsChange?`
- `onAddToBudget?(apuId, versionId)`
- `onCreateApu?`, `onDuplicateApu?`, `onVersionApu?`

## Clasificacion dual (Standard + Local overlay)
- `ApuItem.standardRefs` guarda referencias estandar (`system + code`).
- `ApuItem.localRefId` guarda la ubicacion del overlay local por pais/organizacion.
- En vista `Local`, el inspector muestra chips `Mapped to` cuando el nodo local tiene mapeo estandar.
- Si el APU seleccionado no tiene ruta local pero si `standardRefs`, se aplica fallback automatico a vista `Standard` con aviso sutil.

## Keyboard interactions
- Input search mantiene foco mientras se filtra.
- Enter en celdas inline hace blur/commit rapido.

## Notas de performance
- Virtualizacion con `@tanstack/react-virtual`.
- Search desacoplado: `searchText` (inmediato) vs `appliedQuery` (debounced).
- Indice precomputado para evitar normalizacion por keypress.

## Siguiente iteracion sugerida
- Reglas pais (Ecuador MO oficial, cuadrillas y comparativo real vs ofertado).
- DnD para subpartidas.
- Diff de versiones por grupo.
