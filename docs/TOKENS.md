# TOKENS

## Principios
- Un token = una intencion semantica.
- Ningun componente debe usar color hardcodeado.
- Los temas implementan el contrato, no el componente.

## Contrato v1
### Superficies
- `--bg`: fondo global.
- `--surface`: fondo principal de componentes.
- `--surface2`: fondo secundario para subpaneles.

### Bordes y texto
- `--border`: borde base.
- `--text`: texto principal.
- `--text2`: texto secundario.
- `--muted`: texto/indicador atenuado.

### Interaccion
- `--accent`: color de accion primaria.
- `--accent-strong`: variante fuerte para hover/active.
- `--focus`: anillo de foco accesible.
- `--danger`: estado de error/prohibido (linea o texto).
- `--danger-strong`: variante fuerte para estado prohibido/critico.

### Efectos
- `--glow`: glow base.
- `--glow-strong`: glow intensificado para hover.
- `--danger-glow`: glow para feedback de error/prohibido.
- `--shadow`: sombra base.
- `--glass-bg`: superficie translucida para patrones glass/floating.
- `--glass-border`: borde semitransparente para componentes glass.

## Tokens de forma (apoyo)
- `--radius-default`
- `--radius-compact`
- `--control-sm`
- `--control-md`
- `--control-lg`

## Uso recomendado
```css
.button {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent-strong);
}
```

## Patron base de componentes
```css
.lu-card {
  background: color-mix(in oklab, var(--surface) 88%, transparent);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  color: var(--text);
  border-radius: 12px;
}

.lu-card:hover {
  box-shadow: 0 0 12px var(--glow-strong);
  border-color: color-mix(in oklab, var(--border) 30%, var(--accent) 70%);
}

.lu-focus:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
```

## Foundations en Storybook
- Ruta tecnica: `apps/storybook/src/stories/Foundations.stories.tsx`.
- Incluye:
  - visualizacion de tokens base,
  - ejemplo de `.lu-card`,
  - ejemplo de foco accesible con `.lu-focus`.
