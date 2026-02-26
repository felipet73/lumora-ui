# DECISIONS (ADR)

Formato:
- Fecha
- Decision
- Motivo
- Consecuencias

## 2026-02-16
Decision: Tokens como CSS variables + temas via data-theme.
Motivo: Framework-agnostic para microfrontends (React/Angular) y facil override.
Consecuencias: Todo componente debe consumir var(--token); no hardcode.

## 2026-02-16
Decision: Monorepo con pnpm workspaces + Turborepo como task runner.
Motivo: Orquestacion simple de scripts cross-package y escalabilidad para apps/packages.
Consecuencias: Los scripts raiz delegan en `turbo run`; cada workspace define scripts estandar (`dev`, `build`, `lint`, `typecheck`, `test`).

## 2026-02-16
Decision: Versionado y publicacion con Changesets (`@changesets/cli`).
Motivo: Control explicito de versiones por paquete, changelogs y releases reproducibles en monorepo.
Consecuencias: Cada cambio publicable debe incluir archivo en `.changeset/`; la publicacion se ejecuta manualmente con `pnpm changeset publish`.

## 2026-02-16
Decision: Bundling por paquete con `tsup` y estrategia de exports dual (ESM+CJS+types).
Motivo: Entregables publicables desde el inicio con consumo amplio (toolchains ESM y CJS).
Consecuencias: Cada paquete publica `dist/index.js`, `dist/index.cjs` y `dist/index.d.ts` mediante `exports` en `package.json`.

## 2026-02-16
Decision: Tooltip en `@lumora/ui-react` implementado con primitives de Radix.
Motivo: Accesibilidad y comportamiento de overlay consistente sin reimplementar primitives complejas.
Consecuencias: `@lumora/ui-react` depende de `@radix-ui/react-tooltip`; estilos visuales permanecen tokenizados en CSS propio.

## 2026-02-16
Decision: Module boundaries con tagging Nx (`scope:*`, `type:*`) y regla `@nx/enforce-module-boundaries`.
Motivo: Evitar deuda arquitectonica y acoplamientos entre apps/libs durante crecimiento del monorepo.
Consecuencias:
- Apps (`scope:app`, `type:app`) solo pueden depender de libs (`type:lib`).
- `scope:ui-react` solo puede depender de `scope:tokens` y `scope:styles`.
- `scope:ui-syncfusion` solo puede depender de `scope:ui-react`, `scope:tokens`, `scope:styles`.

## 2026-02-16
Decision: Syncfusion adapters strategy (wrappers + scoped overrides).
Motivo: Garantizar integracion consistente por tema y evitar uso crudo de Syncfusion en apps.
Consecuencias:
- Las apps consumen solo wrappers `Lumora*` de `@lumora/ui-syncfusion`.
- Overrides visuales van en `syncfusion-overrides.css` bajo scope `.lu-syncfusion`.
- Overrides usan exclusivamente tokens (`var(--*)`) para preservar coherencia entre temas.
## 2026-02-16
Decision: TreeExplorer architecture con lista aplanada + virtualizacion.
Motivo: Sostener rendimiento estable para datasets grandes (hasta 50k nodos) sin freeze por profundidad/volumen.
Consecuencias:
- El render usa estructura flattened (`id`, `depth`) en lugar de DOM anidado.
- La seleccion por rango y la navegacion de teclado operan sobre indices visibles.
- La busqueda conserva contexto incluyendo ancestros y aplica reveal con scroll virtualizado.

## 2026-02-16
Decision: Storybook resuelve `@lumora/*` por alias a `libs/*/src` en desarrollo.
Motivo: Evitar errores por `dist` desactualizado (por ejemplo exports nuevos no presentes en hot reload).
Consecuencias:
- Storybook consume codigo fuente de libs para feedback inmediato en UI.
- Los subpaths CSS (`@lumora/ui-react/styles.css`, `@lumora/ui-syncfusion/syncfusion-overrides.css`) se mantienen via `exports`.

## 2026-02-16
Decision: TreeExplorer inicia colapsado (solo roots minimos expandidos en stories de stress).
Motivo: Evitar costo inicial de render y percepcion de freeze en datasets grandes.
Consecuencias:
- El usuario expande nodos bajo demanda.
- Las demos de 50k priorizan interaccion fluida desde el primer frame.

## 2026-02-16
Decision: TreeExplorer adopta interaccion editor-like (lineas de nivel, +/-, multi-icon, menu por item, drag&drop multi-seleccion).
Motivo: Acercar UX a exploradores de escena 3D sin romper contrato virtualizado.
Consecuencias:
- Se amplian props publicas con `onMoveNodes`, `getItemIcons`, `getItemOptions`, `onItemOptionSelect`.
- El estilo de fila prioriza densidad visual y jerarquia (tipografia compacta + niveles).
- El movimiento de nodos queda controlado externamente por el consumidor.

### 2026-02-16 â€” Syncfusion via wrappers + scoped overrides
- DecisiÃ³n: Consumir Syncfusion solo mediante wrappers @lumora/ui-syncfusion y aplicar overrides CSS scoped (.lu-syncfusion) basados en tokens.
- Motivo: Identidad visual consistente (4 temas) y desacoplar apps del vendor.
- Alternativas: Theme builder por componente; usar Syncfusion â€œcrudoâ€.
- Consecuencias: Prohibido importar componentes Syncfusion directo en apps; siempre wrapper Lumora.

### 2026-02-17 â€” Estrategia de wrappers Syncfusion: MVP funcional + fallback/mock en Storybook si el runtime lo exige
- DecisiÃ³n: Implementar wrappers funcionales para Spreadsheet, DocumentEditor, PdfViewer, RichTextEditor y Diagram con modo fallback/mock en Storybook.
- Motivo: Mantener flujo de desarrollo sin bloquear por licencias/assets/workers mientras se preserva el contrato de consumo via `@lumora/ui-syncfusion`.
- Alternativas: Bloquear stories hasta integrar runtime completo de cada control.
- Consecuencias: Las apps siguen consumiendo solo wrappers Lumora; cuando se requiera runtime completo se conecta dentro de la libreria sin exponer Syncfusion crudo.

## 2026-02-18
Decision: Icon system abstraction (avoid coupling to lucide).
Motivo: Mantener contrato visual consistente en UI React y evitar acoplar componentes a una libreria de iconos concreta.
Consecuencias:
- Se define capa `src/icons` con `TypeIcon` y `getTypeIcon`.
- TreeExplorer usa `TypeIcon` por defecto cuando no se provee `renderIcon`.
- Si cambia el vendor de iconos, el impacto queda encapsulado en la capa de iconos.

## 2026-02-18
Decision: TreeExplorer DnD is controlled via onMove/canDrop (parent applies changes).
Motivo: Mantener DnD estable en lista virtualizada y evitar reglas de negocio acopladas al componente.
Consecuencias:
- TreeExplorer solo emite payload (`draggedIds`, `targetId`, `position`).
- El parent valida/aplica el movimiento en su propio modelo de datos.
- El componente provee solo feedback visual y estado minimo de drag.

## 2026-02-18
Decision: DnD pro behaviors: forbidden indicator + hover expand + auto-scroll.
Motivo: Mejorar UX en arboles BIM grandes sin romper virtualizacion ni delegar reglas de negocio al componente.
Consecuencias:
- El componente aplica feedback `forbidden` basado en `canDrop` y no emite `onMove` cuando es invalido.
- Hover `inside` estable por 700ms puede expandir contenedores colapsados durante drag.
- Auto-scroll por bordes (40px) corre en RAF con velocidad proporcional a cercania.

## 2026-02-18
Decision: Introduce semantic state tokens (danger) for system-wide consistency.
Motivo: Unificar estados de error/prohibido/permisos/form validation bajo un contrato semantico comun entre componentes.
Consecuencias:
- Se incorporan `--danger`, `--danger-strong`, `--danger-glow` en todos los temas.
- Estilos base exponen utilidades `.lu-danger-text`, `.lu-danger-border`, `.lu-danger-glow`.
- Componentes y features (ej. DnD forbidden) consumen tokens semanticos en lugar de colores ad hoc.

## 2026-02-18
Decision: TreeExplorer supports BIM/IFC via elementId + bim metadata; views are virtual nodes.
Motivo: Permitir multiples vistas (Spatial, By Class, etc.) sin duplicar logica de seleccion ni romper virtualizacion.
Consecuencias:
- Los nodos pueden representar vistas y compartir `elementId` del objeto real.
- La seleccion emitida usa `elementId` cuando existe para mantener coherencia entre vistas.
- El mapping visual de iconos se basa en `kind` y en `ifcClass` para elementos BIM.

## 2026-02-19
Decision: Icon system abstraction to avoid coupling + IFC mapping.
Motivo: Centralizar iconografia por `kind` e IFC (`ifcClass`) en una capa interna para mantener consistencia y desacoplar al resto de componentes del vendor.
Consecuencias:
- Solo `src/icons` importa `lucide-react`; el resto consume `TypeIcon`.
- `TreeExplorer` usa `TypeIcon` por defecto y soporta estado `selected` sin hardcodes de color.
- Nuevas clases IFC se agregan en `ifc-icons.ts` sin tocar componentes consumidores.

## 2026-02-19
Decision: Icon system abstraction + IFC class mapping.
Motivo: Definir un contrato de iconos por `kind` y `ifcClass` para TreeExplorer y otros componentes sin acoplar la UI al proveedor de iconos.
Consecuencias:
- El vendor (`lucide-react`) queda encapsulado en `libs/ui-react/src/icons`.
- El resto del codigo consume solo `TypeIcon` y tipos del modulo de iconos.
- Nuevas clases IFC se incorporan extendiendo el mapping y conservando fallback.

## 2026-02-19
Decision: TreeExplorer supports BIM/IFC via elementId + virtual views.
Motivo: Soportar vistas multiples (Spatial / By Class) sin duplicar estado de seleccion ni perder rendimiento en virtualizacion.
Consecuencias:
- Los nodos representan vistas virtuales y pueden compartir el mismo `elementId`.
- La seleccion de TreeExplorer opera por `elementId` cuando existe (`resolveSelectableId`).
- Search e iconografia priorizan `bim.ifcClass/ifcGuid` para integracion BIM consistente.

## 2026-02-19
Decision: TREE DnD pro: forbidden + hover expand + auto-scroll.
Motivo: Mejorar ergonomia de drag&drop en exploradores BIM grandes manteniendo fluidez en listas virtualizadas.
Consecuencias:
- Feedback de drop invalido usa `--danger`, `--danger-strong`, `--danger-glow` y bloquea `onMove`.
- Hover `inside` estable por 700ms expande solo nodos contenedores (`scene/group/folder`).
- Auto-scroll por borde (40px) corre en RAF con velocidad proporcional y sin setState continuo.

## 2026-02-19
Decision: Floating glass navigation: component composition + tokens-only glass styling.
Motivo: Estandarizar una barra de navegacion premium para apps editoriales manteniendo consistencia visual entre temas y desacoplando la UI de cada app.
Consecuencias:
- `@lumora/ui-react` expone `FloatingGlassNavBar` y subcomponentes (`LumoraBreadcrumbs`, `DynamicToolbarSlot`, `GlassSearch`, `CollaboratorsAvatars`, `ProfileChip`).
- Se agregan tokens semanticos de glass (`--glass-bg`, `--glass-border`) en los 4 temas.
- Apps consumen una API declarativa (`breadcrumbs`, `toolbarActions`, `collaborators`, `profile`) sin hardcodes ni estilos locales ad hoc.

## 2026-02-19
Decision: BIM DnD ruleset: group-only reparenting + anti-cycles by elementId.
Motivo: Evitar movimientos invalidos en IFC y en vistas virtuales del explorer manteniendo seguridad por defecto.
Consecuencias:
- Reparent `inside` solo permitido en `scene/group/folder`.
- Vistas virtuales (`class/system/layer`) y `element` no aceptan `inside`.
- Anti-cycles valida por subtree (node ids) y por identidad real (`elementId ?? node.id`).
- `before/after` solo se permite cuando parentId de dragged y target coincide con certeza en la vista actual.

## 2026-02-20
Decision: FloatingPanel as reusable tool window (draggable + collapsible + optional modal).
Motivo: Unificar una ventana flotante reutilizable para inspectores/propiedades en workflows BIM y microfrontends sin duplicar logica de drag/collapse por app.
Consecuencias:
- `@lumora/ui-react` expone `FloatingPanel` con modos modal/no modal.
- El panel soporta posicion y colapso controlado o no controlado.
- El estilo sigue contrato token-only para mantener consistencia en los 4 temas.

## 2026-02-20
Decision: FloatingPanel layout system with resize + dock/snap + storage persistence.
Motivo: Soportar flujos tipo editor BIM con ventanas flotantes productivas (tool windows) y recuperar estado por panel entre sesiones.
Consecuencias:
- `FloatingPanel` incorpora contrato de `size`, `dock` y `persist` (controlled/uncontrolled).
- El layout se guarda por `persistKey` (`local` o `session`) incluyendo estado de undock (`lastFreePosition/lastFreeSize`).
- El panel mantiene estilos tokens-only para preview de dock, resize handles y estados interactivos.

## 2026-02-20
Decision: FloatingPanel stacking handled by `PanelStackProvider` with bring-to-front semantics.
Motivo: Alinear comportamiento de ventanas flotantes con editores profesionales (orden consistente y foco visual).
Consecuencias:
- `FloatingPanel` integra `usePanelZIndex(id)` y sube al frente en `pointerdown`.
- Modo modal eleva z-index y mantiene overlay inmediatamente debajo.

## 2026-02-20
Decision: Centralizar icon rendering en `UiIcon` + config compartida (`size/stroke`).
Motivo: Garantizar consistencia visual y reducir variaciones de iconos entre navbar/panels.
Consecuencias:
- Icon buttons usan tamaño `16px` y stroke uniforme desde `icons/config.ts`.
- Estados hover/active/disabled quedan tokenizados y homogéneos.

## 2026-02-20
Decision: Command palette for navigation/actions via command registry.
Motivo: Mejorar productividad con acceso unificado a acciones globales (paneles, navegacion y presets) via teclado.
Consecuencias:
- `CommandPalette` consume lista de comandos desacoplada (`id/title/keywords/run/group`).
- Hotkey global `Ctrl+K`/`Meta+K` y navegacion teclado se estandarizan en `ui-react`.
- Las apps inyectan callbacks de negocio sin acoplar componentes base.

## 2026-02-21
Decision: FloatingPanel snapping centralizado en PanelStackProvider con registro de rects por panel.
Motivo: Permitir alineacion magnetica consistente entre paneles y viewport sin acoplar logica de geometria a cada instancia.
Consecuencias:
- PanelStackProvider mantiene rectById y resuelve snapping por eje (menor delta).
- FloatingPanel hereda defaults globales de snapping, con override por props.
- Guias de snap se renderizan en una capa global para minimizar re-renders por panel.

## 2026-02-21
Decision: Workspace presets guardados en localStorage y aplicados por PanelStackProvider.
Motivo: Permitir recuperar configuraciones de trabajo completas (paneles abiertos, docking, tamano, posicion y orden) en flujos BIM.
Consecuencias:
- `PanelStackProvider` expone `savePreset/loadPreset/listPresets/deletePreset` y `exportLayout/applyLayout`.
- Cada `FloatingPanel` registra callbacks `getLayout/applyLayout` para que el manager aplique estado sin acoplar apps.
- Presets se almacenan bajo `lumora:workspaces` con `updatedAt`.

## 2026-02-21
Decision: TreeExplorer search usa `searchText` + `appliedQuery` + `deferredQuery` con filtro en `startTransition`.
Motivo: Evitar perdida de foco y bloqueos al tipear sobre datasets grandes (50k+ nodos).
Consecuencias:
- El input permanece inmediato y estable mientras el filtro corre diferido.
- El indice de busqueda se precomputa por dataset y no por keypress.
- El filtro limita matches directos para proteger rendimiento en escenarios extremos.

## 2026-02-21
Decision: APU Inspector Tree implementado como lista expandible virtualizada (APU row + group sections inline).
Motivo: Entregar un control usable para APUs con UX tipo inspector, evitando grids pesados en la primera iteracion.
Consecuencias:
- La lista principal es virtualizada para escalar a miles de APUs.
- El detalle de cada APU se organiza por grupos (`EQ/MO/MAT/TR/SUB/OTH`) con edicion inline.
- La busqueda se desacopla (debounce + index cache) para mantener typing fluido.

## 2026-02-21
Decision: Dual classification para APUs (Standard reference + Local overlay por pais).
Motivo: Mantener interoperabilidad internacional (MasterFormat/UniFormat/OmniClass) sin sacrificar navegacion local por pais/cliente.
Consecuencias:
- `ApuItem` conserva `standardRefs` como referencia canonica exportable.
- El overlay local (`localRefId`) puede evolucionar por pais sin romper compatibilidad.
- El inspector soporta fallback de vista local a standard cuando falta mapeo local.

## 2026-02-21
Decision: Classification dropdown usa estrategia Syncfusion engine + composicion Lumora con node templates e iconos propios.
Motivo: Combinar estabilidad/a11y del patron dropdown-tree con UX y branding Lumora (tokens, glass, iconografia consistente).
Consecuencias:
- `ui-syncfusion` expone `ClassificationDropDownTree` con `nodeTemplate` para personalizar render.
- `ui-react` expone `ClassificationTreeDropdown` multi-format desacoplado y orientado a API de producto.
- El value canonico se maneja como `{ formatId, nodeId }` para evitar inconsistencias al cambiar formato.

## 2026-02-21
Decision: Separar capa de iconos por dominio (IFC + Classification + APU + Recursos) con normalizacion robusta IFC.
Motivo: Evitar que el sistema de iconos quede acoplado solo a clases IFC y soportar UX consistente en arboles de clasificacion/APU.
Consecuencias:
- `normalizeIfcClass` soporta variantes (`StandardCase`, `Type`) y fallback por prefijos (`ifcflow*`, `ifcduct*`, etc.).
- Se agregan helpers de dominio (`getClassificationIconName`, `getApuIconName`, `getResourceGroupIconName`).
- Componentes consumen iconos semanticos y mantienen color/tamano via tokens y `UiIcon`.

## 2026-02-21
Decision: Bootstrap de Syncfusion centralizado via `initSyncfusion()` (licencia + theme + overrides).
Motivo: Evitar imports CSS duplicados y registros de licencia repetidos en microfrontends.
Consecuencias:
- `@lumora/ui-syncfusion` expone `initSyncfusion`/`ensureSyncfusionLicenseRegistered`.
- La licencia se inyecta por env (`NEXT_PUBLIC_SYNCFUSION_LICENSE` / `VITE_SYNCFUSION_LICENSE`) y no se guarda en repo.
- Los wrappers no deben importar CSS individuales; el theme vive en `syncfusion-theme.ts`.

## 2026-02-21
Decision: Integraciones de dominio APU + vendor adapters viven en `@lumora/ui-apu` para evitar ciclo `ui-react <-> ui-syncfusion`.
Motivo: `ui-react` debe seguir como capa base (primitives/domain UI) y `ui-syncfusion` como adapters; la composicion de ambos requiere una capa de integracion separada.
Consecuencias:
- `@lumora/ui-react` no depende de `@lumora/ui-syncfusion`.
- `@lumora/ui-apu` puede depender de `@lumora/ui-react`, `@lumora/ui-syncfusion`, `@lumora/tokens` y `@lumora/styles`.
- El editor de componentes APU con `LumoraGrid` se implementa en `ui-apu`, no dentro de `ui-react`.

## 2026-02-21
Decision: `LumoraGrid` evoluciona a wrapper enterprise declarativo (column types, context menu y editores tipados).
Motivo: Cubrir flujos APU/Presupuesto sin exponer Syncfusion crudo y con una API estable para apps.
Consecuencias:
- `LumoraGrid` soporta `icon/badge/actions`, `cellTemplate/headerTemplate`, editores (`text/number/currency/dropdown/autocomplete/custom`) y `aggregates`.
- El menu contextual se define por `contextMenu.getItems(ctx)` y opera por contexto (`cell/row/header`).
- Keyboard base (`Enter`, `Escape`, `Delete`) y estilos tokens-only quedan centralizados en `@lumora/ui-syncfusion`.

