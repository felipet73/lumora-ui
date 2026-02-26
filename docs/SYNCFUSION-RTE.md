# Syncfusion RichTextEditor (LumoraRichTextEditor)

`LumoraRichTextEditor` envuelve `RichTextEditorComponent` de Syncfusion con API Lumora simple.

## API

- `value: string`
- `onChange(value: string)`
- `placeholder?`
- `height?`
- `readOnly?`
- `toolbarPreset?: "minimal" | "standard" | "full"`
- `customToolbarItems?`
- `onBlur?`, `onFocus?`
- `inline?`

## Toolbar presets

- `minimal`: texto + listas + link
- `standard`: preset recomendado para notas/bitacoras
- `full`: incluye imagen, tabla, source/code

## Seguridad / sanitizacion

El editor entrega HTML. El backend debe sanitizar y validar contenido antes de persistir/renderizar en contextos sensibles.

