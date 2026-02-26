---
'@lumora/ui-react': minor
---

feat: add IFC compatibility layer to TreeExplorer

- add explicit BIM node contracts (`BimMeta`, `TreeNode`, `LumoraNodeKind`) in TreeExplorer types
- enforce selection identity via `resolveSelectableId` (`elementId` first, fallback to `node.id`)
- document virtual-view semantics (`node.id` vs `elementId`) and DnD implications
- expand IFC story to show Spatial and By Class views with synchronized selection
