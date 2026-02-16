# @lumora/styles

## Proposito
Define clases base de UI reutilizables consumiendo solo `var(--token)`.

## Clases incluidas
- `.lu-card`
- `.lu-focus`
- `.lu-button-base`
- `.lu-button-accent`
- `.lu-input-base`
- `.lu-tag`
- `.lu-panel`

## Dependencias permitidas (Nx boundaries)
- Puede depender de: `@lumora/tokens`.
- No puede depender de apps ni de otras libs de UI.

## Ejemplo
```tsx
import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';

export function Card() {
  return (
    <section className="lu-card" style={{ padding: 16 }}>
      <button className="lu-button-base lu-focus">Accion</button>
    </section>
  );
}
```
