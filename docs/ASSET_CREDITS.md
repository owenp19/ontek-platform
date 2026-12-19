# ASSET_CREDITS.md — Créditos y licencias de activos

**Proyecto:** ONTEK
**Última actualización:** 2026-12-05
**Alcance:** activos usados en la página principal (FASE 3.2).

## Activos propios de ONTEK

| Activo | Ubicación | Uso | Licencia / permiso |
|---|---|---|---|
| Logotipo horizontal (color, blanco, negro) | `public/assets/brand/ontek-logo-horizontal-*.png` | Cabecera y pie de página | Propiedad de ONTEK. Originales sin modificar. |
| Isotipo (color, blanco, negro) | `public/assets/brand/ontek-isotipo-color.png` y variantes | Favicon, fallback orbital del hero, iconos PWA | Propiedad de ONTEK. Originales sin modificar. |
| Logotipo vertical | `public/assets/brand/ontek-logo-vertical-*.png` | Reservado para otras páginas | Propiedad de ONTEK. Originales sin modificar. |

### Derivados generados (sin alterar los originales)

- `public/assets/brand/web/ontek-logo-horizontal-blanco-320.png`
- `public/assets/brand/web/ontek-logo-horizontal-color-320.png`
- `public/assets/brand/web/ontek-isotipo-color-64.png`
- `public/assets/brand/web/ontek-isotipo-color-128.png`
- `public/assets/brand/web/ontek-isotipo-color-192.png`
- `public/assets/brand/web/ontek-isotipo-color-512.png`
- `public/assets/brand/web/ontek-og-1200x630.png`

Generados por redimensionado proporcional y composición sobre fondo de marca. No deforman, recolorean ni reinterpretan el logotipo.

## Tipografía

| Activo | Autor / origen | Licencia | Ubicación |
|---|---|---|---|
| Poppins 400, 500, 600, 700, 800 (subconjunto latin, WOFF2) | Google Fonts / Indian Type Foundry | SIL Open Font License 1.1 | `public/assets/fonts/poppins/` |

- Descargados desde la distribución oficial de Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`).
- Texto completo de la licencia: `public/assets/fonts/poppins/OFL.txt`.
- Se autoalojan para evitar dependencias externas en tiempo de ejecución.

## Iconografía

| Activo | Versión | Autor | Licencia | Uso |
|---|---|---|---|---|
| Remix Icon | 4.9.1 | Remix Design | Remix Icon License v1.0 (uso comercial permitido; atribución opcional) | 12 iconos convertidos a símbolos SVG inline |

Iconos usados: `code-s-slash-line`, `window-line`, `file-pdf-2-line`, `palette-line`, `global-line`, `arrow-right-line`, `layout-4-line`, `terminal-box-line`, `sparkling-2-line`, `user-heart-line`, `magic-line`, `route-line`.

- Navegación inferior móvil (`src/scripts/core/header.js`, trazos SVG inline): `service-bell-line` (Servicios), `gallery-line` (Portafolio), `team-line` (Nosotros), `contacts-line` (Contacto) y `dashboard-line` (Inicio; el paquete instalado no incluye la categoría de iconos de vivienda/hogar).

- Los trazos SVG provienen del paquete oficial `remixicon@4.9.1` (`node_modules/remixicon/icons/`).
- Se incorporan como símbolos SVG inline para evitar cargar la fuente de iconos completa (CSS de ~150 kB y fuentes de hasta ~3 MB).
- No se usa ninguna otra librería de iconos ni emojis como iconos.

## Ilustraciones de servicios

| Activo | Ubicación | Uso | Licencia |
|---|---|---|---|
| Cuatro ilustraciones SVG (software, web, diseño gráfico y PDF) | `index.html`, contenedores `.service-visual` | Tarjetas de servicios de la Home | Propiedad de ONTEK; creadas para este proyecto. |

- Son SVG inline originales, con gradientes e identificadores únicos.
- No se usaron ilustraciones, iconos ni imágenes de bancos externos.
- Las ilustraciones son decorativas (`aria-hidden="true"`); el título, el texto y el enlace de cada tarjeta siguen siendo accesibles.

## Animaciones y elementos 3D

| Activo | Versión | Autor | Licencia | Uso |
|---|---|---|---|---|
| Three.js | 0.187.0 | three.js authors | MIT | Motor de la escena 3D del hero |

- Three.js ya estaba declarado en `package.json`; no se instalaron librerías nuevas en esta fase.
- La escena del hero es procedural: el isotipo, las bandas biseladas, los cubos, las órbitas, los paneles HUD, las partículas y el mapa de entorno se generan en tiempo de ejecución.
- No se descargaron modelos 3D, texturas, HDR ni animaciones externas.
- **No se usaron activos de Spline, LottieFiles ni bancos de animaciones.**
- La composición orbital CSS de FASE 3.1 se conserva como fallback sin WebGL.
- Las microanimaciones respetan `prefers-reduced-motion`; en ese caso la escena 3D muestra un único fotograma estático.
- Sin WebGL o con renderizador por software se usa el orbital CSS de FASE 3.1 y no se descarga el módulo 3D.
- No hay imágenes, videos, testimonios, clientes ni proyectos de terceros.

## Recursos no utilizados

- No se usaron fotografías de stock, ilustraciones externas, modelos/texturas 3D, tipografías adicionales ni frameworks de UI.
- `public/robots.txt` y `public/sitemap.xml` conservan el dominio de ejemplo; no se inventó un dominio real.
