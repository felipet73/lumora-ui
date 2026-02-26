---
'@lumora/ui-react': minor
---

feat: add icon system and IFC mappings

- add internal `ifc-icons` mapping module with 20+ common IFC classes and fallback
- extend `TypeIcon` to support `kind` + `ifcClass` + `selected` state
- integrate selected icon state in `TreeExplorer` default renderer
- add Storybook coverage for `Icons/TypeIcons` and `Icons/IfcIcons`
