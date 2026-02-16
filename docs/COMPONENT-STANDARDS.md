# COMPONENT STANDARDS (v1)

## Layout & densidad
- Alturas: sm 36px / md 40px / lg 44px
- Radius: 12px (default), 10px (compact)
- Border: 1px var(--border)
- Focus: outline 2px var(--focus) con offset 2px

## Estados
- Hover: aumenta glow + borde hacia accent
- Active: leve “press” (transform translateY(1px)) opcional
- Disabled: baja opacidad y deshabilita interacciones

## Shadows / Glow
- Base: var(--shadow)
- Hover: 0 0 12px var(--glow-strong)

## Accesibilidad
- focus-visible obligatorio
- navegación teclado en componentes interactivos
