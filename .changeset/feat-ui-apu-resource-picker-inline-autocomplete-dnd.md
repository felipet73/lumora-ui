---
'@lumora/ui-apu': minor
---

feat: APU resource picker inline autocomplete + dnd to grid

- agrega modelo de recursos (`ResourceItem`) y `ResourceProvider` con implementacion `InMemoryResourceProvider`
- agrega `ResourceCatalogPanel` con tabs por grupo, search debounced y drag payload para recursos
- integra `ApuComponentsGrid` con picker inline (autocomplete-like) + autofill de unidad/costo por catalogo
- agrega soporte de drag & drop desde catalogo hacia grid (append line + feedback visual)
- agrega stories de picker inline, catalog panel y grid con dnd
