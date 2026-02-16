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

### Efectos
- `--glow`: glow base.
- `--glow-strong`: glow intensificado para hover.
- `--shadow`: sombra base.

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