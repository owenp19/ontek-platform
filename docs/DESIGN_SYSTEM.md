# DESIGN_SYSTEM.md - Sistema de diseño ONTEK (FASE 2)

## Fuente de verdad
- `docs/brand/VISUAL_IDENTITY_SYSTEM.md` (definición completa).
- `docs/brand/BRAND_GUIDELINES.md` (uso de marca).

## Identidad
- Nombre: **ONTEK**. Logotipo original intacto; isotipo reemplaza la "O" cuando corresponda.
- Activos: `public/assets/brand/`.

## Paleta oficial (tokens)
- Marca: `#03153D #052A7F #0D52E2 #0A6CF4 #00AFE1 #07CCBA #24E9AF #049999`.
- Neutros: `#FFFFFF #F5F8FC #E7EEF5 #64748B #17243B`.
- Gradientes: institucional `120deg #0A6CF4->#00AFE1->#07CCBA`; oscuro `135deg #03153D->#052A7F`.

## Tipografía
- Poppins 400/500/600/700/800. WOFF2 local + `font-display: swap`. Fallback sistema.

## Iconografía
- Remix Icon (`remixicon`, devDependency). Line por defecto; Fill activo. Sin mezclar librerías.

## Tokens base (futura implementación CSS)
- Colores semánticos, spacing 4px, radios, sombras, contenedor 1200px, transición 180ms, focus visible.

## Componentes base (especificados)
- Botones, links, inputs/labels/errores, cards, header/nav, footer, secciones/CTA. Estados: hover/focus-visible/active/disabled/loading.

## Responsive / accesibilidad
- Mobile-first (480/768/1024/1280). WCAG 2.2 AA, teclado, 44px targets, reduced-motion.

## Pendientes (propietario/fase UI)
- Archivos WOFF2 Poppins locales. Favicon/app icons derivados del isotipo. Implementación de `src/styles/tokens/` cuando se autorice UI.
