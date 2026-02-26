---
'@lumora/ui-react': minor
---

feat: BIM canDrop ruleset + anti-cycles for TreeExplorer

- add reusable `createBimCanDrop` helper for Pro BIM DnD validation
- enforce group-only reparenting (`scene/group/folder`) and forbid virtual-view inside drops
- add anti-cycle checks by subtree and real identity (`elementId ?? node.id`)
- require safe same-parent conditions for `before/after` reordering
