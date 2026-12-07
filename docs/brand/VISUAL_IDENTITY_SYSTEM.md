# VISUAL_IDENTITY_SYSTEM.md — ONTEK (FASE 2, fuente de verdad visual)

> Estado: DOCUMENTADO (sin implementación CSS/HTML funcional en esta fase). Última verificación: 2026-12-05.

## 1. Marca
- **Nombre único:** `ONTEK`. Prohibido: ONTEK Solutions / ONTEK Software Solutions / sufijos no autorizados.
- **Logotipo:** referencia oficial en `public/assets/brand/`. No rediseñar, no deformar, no cambiar proporciones/colores, no filtros, no alterar transparencias.
- **Uso de variantes:**
  - Horizontal: encabezados/navegación.
  - Vertical: composiciones con espacio vertical.
  - Isotipo (`ontek-isotipo-color.png`): favicon/app icon/espacios pequeños. Puede reemplazar la "O" en ONTEK cuando corresponda.
- **Área de respeto:** mínimo `0.5x` altura del isotipo alrededor. Tamaño mínimo digital: isotipo 24px; logo horizontal 120px ancho.

## 2. Paleta oficial (única)
| Token | Hex | Uso |
|---|---|---|
| `--color-midnight-navy` | `#03153D` | Fondo oscuro, texto fuerte, footer |
| `--color-deep-blue` | `#052A7F` | Profundidad, secciones dark |
| `--color-royal-blue` | `#0D52E2` | Acciones secundarias/links destacados |
| `--color-electric-blue` | `#0A6CF4` | CTA primario, énfasis interactivo |
| `--color-cyan` | `#00AFE1` | Acento, iconos, detalles |
| `--color-turquoise` | `#07CCBA` | Acento secundario, gradientes |
| `--color-mint-green` | `#24E9AF` | Acento puntual (uso limitado) |
| `--color-teal` | `#049999` | Soporte gráfico/estados informativos |

Neutros:
| Token | Hex | Uso |
|---|---|---|
| `--color-white` | `#FFFFFF` | Superficies |
| `--color-snow` | `#F5F8FC` | Fondo suave |
| `--color-light-gray` | `#E7EEF5` | Bordes/superficies alternas |
| `--color-slate` | `#64748B` | Texto secundario (validar contraste por tamaño) |
| `--color-charcoal` | `#17243B` | Texto principal sobre fondo claro |

Degradados (uso selectivo):
- Institucional: `linear-gradient(120deg, #0A6CF4 0%, #00AFE1 48%, #07CCBA 100%)`
- Oscuro: `linear-gradient(135deg, #03153D 0%, #052A7F 100%)`

Reglas: no inventar paletas; no sustituir identidad por defaults de UI UX Pro Max. Contraste WCAG 2.2 AA mínimo (texto normal 4.5:1, UI/texto grande 3:1).

## 3. Tipografía
- **Única familia:** Poppins (400, 500, 600, 700, 800). Fallback: `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`.
- **Carga:** WOFF2 local prioritaria; `font-display: swap`; sólo pesos usados.
- **Escala base (rem, mobile-first):** `--text-xs:.75rem`, `--text-sm:.875rem`, `--text-base:1rem`, `--text-lg:1.125rem`, `--text-xl:1.25rem`, `--text-2xl:1.5rem`, `--text-3xl:1.875rem`, `--text-4xl:2.25rem`, `--text-5xl:3rem`.
- **Uso:** 700-800 héroe/títulos; 600 subtítulos/botones/nav; 500 labels; 400 cuerpo.

## 4. Iconografía (Remix Icon)
- **Paquete oficial:** `remixicon` (ya en devDependencies; ver `docs/development/DEPENDENCIES.md`). No mezclar librerías. No emojis como iconos.
- **Estilo:** Line por defecto; Fill para estado activo/seleccionado.
- **Tamaños tokens:** 16/20/24/32px (`--icon-sm/md/lg/xl`). Stroke/visual consistente.
- **Accesibilidad:** icono decorativo `aria-hidden="true"`; botón solo-icono requiere `aria-label`; mantener target >=44px.

## 5. Tokens de diseño (base para futura implementación)
```css
:root {
  /* Brand */
  --color-midnight-navy:#03153D; --color-deep-blue:#052A7F; --color-royal-blue:#0D52E2;
  --color-electric-blue:#0A6CF4; --color-cyan:#00AFE1; --color-turquoise:#07CCBA;
  --color-mint-green:#24E9AF; --color-teal:#049999;
  /* Neutral */
  --color-white:#FFFFFF; --color-snow:#F5F8FC; --color-light-gray:#E7EEF5; --color-slate:#64748B; --color-charcoal:#17243B;
  /* Semantic */
  --color-bg:var(--color-white); --color-bg-alt:var(--color-snow); --color-surface:var(--color-white);
  --color-text:var(--color-charcoal); --color-text-muted:#475569; --color-border:var(--color-light-gray);
  --color-primary:var(--color-electric-blue); --color-primary-hover:var(--color-royal-blue);
  --color-focus:var(--color-cyan); --color-danger:#DC2626; --color-success:#059669;
  /* Gradients */
  --gradient-brand:linear-gradient(120deg,#0A6CF4 0%,#00AFE1 48%,#07CCBA 100%);
  --gradient-dark:linear-gradient(135deg,#03153D 0%,#052A7F 100%);
  /* Type */
  --font-sans:'Poppins',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;
  /* Spacing (4px base) */
  --space-1:0.25rem; --space-2:0.5rem; --space-3:0.75rem; --space-4:1rem; --space-6:1.5rem; --space-8:2rem; --space-12:3rem; --space-16:4rem;
  /* Radius / shadow */
  --radius-sm:0.375rem; --radius-md:0.75rem; --radius-lg:1rem; --radius-pill:999px;
  --shadow-sm:0 1px 2px rgba(3,21,61,.06); --shadow-md:0 8px 24px rgba(3,21,61,.10);
  /* Layout */
  --container:1200px; --transition:180ms cubic-bezier(.2,.8,.2,1);
}
```

## 6. Componentes base (especificación)
- **Botón:** primario (fondo `--color-primary`, texto blanco), secundario (borde primary), ghost. Estados: hover (primary-hover), focus-visible (outline 3px `--color-focus` offset 2px), disabled (opacidad .5, no pointer), loading.
- **Links:** color primary, subrayado en hover/focus; no depender solo de color.
- **Inputs:** label visible, ayuda/error textual, borde `--color-border`, focus ring accesible, min height 44px.
- **Cards:** superficie blanca, borde sutil, radio md/lg, sombra suave, hover discreto.
- **Header/Nav:** logo horizontal, nav clara, CTA "Solicitar cotización", menú móvil accesible.
- **Secciones:** contenedor máx 1200px, paddings verticales responsivos, jerarquía H1-H2-H3.

## 7. Responsive y accesibilidad
- Mobile-first. Breakpoints guía: 480/768/1024/1280px.
- WCAG 2.2 AA: contraste, foco visible, teclado, labels, errores claros, target 44x44, `prefers-reduced-motion`.
- Imágenes: dimensiones explícitas, `loading="lazy"` fuera de LCP, formatos modernos cuando se implementen.

## 8. Aplicación por canal
- Web: tokens CSS + componentes consistentes.
- PDF/portafolio/flyer/redes: misma paleta, Poppins (o fallback corporativo si el canal no soporta fuente), logo intacto.

## 9. Pendientes de activos (propietario)
- Fuentes Poppins WOFF2 locales (no incluidas en repo). Favicon set final (derivado del isotipo) al implementar.
