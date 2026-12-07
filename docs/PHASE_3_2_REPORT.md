# PHASE_3_2_REPORT.md — Hero 3D e ilustraciones de servicios

**Fecha:** 2026-12-05
**Fase:** FASE 3.2 — Universo 3D del hero e ilustraciones propias
**Estado:** Completada y validada localmente
**Base:** Home FASE 3.1 aprobada; sin rehacer la página ni alterar su estructura, textos o identidad

## 1. Alcance implementado

- **Hero 3D original construido con Three.js** a partir de la silueta del isotipo ONTEK:
  - Dos bandas hexagonales redondeadas con bisel, ensambladas como el isotipo.
  - Gradientes de vértices en azul eléctrico, azul real, cian y turquesa.
  - Tres cubos redondeados flotantes, órbitas, nodos, partículas y paneles HUD (`UI`, `API`, `</>`).
  - Iluminación ambiental, luces direccionales/puntuales y mapa de entorno generado en canvas.
  - Rotación y flotación lentas, paralaje discreto con el puntero y profundidad real.
- **Cuatro ilustraciones de servicios distintas**, en SVG inline propio:
  - Software: módulos de código conectados.
  - Web: navegador y dispositivos responsive.
  - Diseño gráfico: lienzo, curva, herramientas y paleta.
  - PDF: documentos apilados, portafolio y sello PDF.
  - Cada tarjeta conserva su título, texto, enlace y área táctil; la ilustración es decorativa (`aria-hidden`).
- **Integración sin rehacer la Home:** el canvas se monta antes de la composición orbital existente y la sustituye solo cuando WebGL está disponible.
- **Rendimiento y degradación:**
  - Carga diferida del módulo 3D tras el primer idle.
  - Pausa al salir del viewport, al ocultar la pestaña y limpieza en `pagehide`.
  - Resolución limitada por `devicePixelRatio` (1.5 escritorio, 1.25 móvil).
  - `prefers-reduced-motion`: renderiza un único fotograma estático, sin bucle.
  - Sin WebGL: se conserva la composición orbital CSS existente como fallback.
  - Renderizadores por software (SwiftShader/llvmpipe): se usa el fallback CSS y no se descarga el módulo 3D.

## 2. Archivos modificados

- `index.html` — montura `.hero-3d`, cuatro ilustraciones SVG de servicios y sprite Remix intacto.
- `src/scripts/three/isotipo-scene.js` — escena Three.js procedural (isotipo, cubos, órbitas, HUD, partículas, luces, entorno, resize, dispose).
- `src/scripts/core/hero3d.js` — detección de WebGL, carga diferida, reducción de movimiento, pausa/reanudación y fallback.
- `src/scripts/pages/home.js` — inicialización de `initHero3D()`.
- `src/styles/components/hero.css` — capa 3D, ocultación del orbital con `has-3d` y reglas de movimiento reducido.
- `src/styles/components/cards.css` — contenedor y tratamiento visual de las ilustraciones de servicios.
- `tests/e2e/home.spec.cjs` — 5 pruebas nuevas (3D, reduced motion, fallback WebGL, ilustraciones y móvil).
- `docs/assets/phase-3-2/` — capturas comparativas antes/después.
- Memoria y documentación: `docs/CURRENT_STATE.md`, `docs/SESSION_HANDOFF.md`, `docs/CHANGELOG.md`, `docs/DECISIONS.md`, `docs/PROJECT_CONTEXT.md`, `docs/ASSET_CREDITS.md`.

## 3. Decisiones técnicas

- **Geometría procedural, sin modelos externos:** la silueta se muestrea desde un hexágono regular redondeado en coordenadas polares; las bandas se extruyen con bisel. No se usaron mallas, texturas ni HDR descargados.
- **Three.js ya formaba parte de las dependencias del proyecto** (`three@0.187.0`); no se instalaron librerías adicionales.
- **Carga diferida con `import()` dinámico:** el chunk `isotipo-scene` no bloquea la carga inicial.
- **Un solo fotograma en modo estático:** reduced motion no ejecuta un bucle de animación.
- **Fallback real:** si WebGL no está disponible, la escena falla o el renderizador es por software, el hero mantiene la composición CSS/SVG aprobada en FASE 3.1 y no se descarga el módulo 3D.
- **Ilustraciones SVG propias:** sin bancos de imágenes, sin iconos genéricos como sustituto de las ilustraciones y con IDs de gradiente únicos.

## 4. Validación ejecutada

| Comando | Resultado |
|---|---|
| `pnpm run lint` | OK — ESLint + Stylelint + html-validate |
| `pnpm run build` | OK — 14 módulos transformados |
| `pnpm run test:e2e` | OK — 17/17 pruebas aprobadas (16 de Home + 1 smoke) |

### Build de producción

| Archivo | Tamaño | Gzip |
|---|---|---|
| `dist/index.html` | 36.29 kB | 8.85 kB |
| `dist/assets/index-*.css` | 23.33 kB | 5.49 kB |
| `dist/assets/index-*.js` | 6.66 kB | 2.74 kB |
| `dist/assets/isotipo-scene-*.js` (lazy) | 583.86 kB | 146.60 kB |

### Pruebas E2E añadidas

1. La escena 3D se inicializa o se usa el fallback según el entorno, con canvas de tamaño útil y modo coherente.
2. `prefers-reduced-motion` produce `data-mode="static"` (GPU) o mantiene el fallback CSS (software).
3. Sin WebGL se conserva el orbital CSS, `data-mode="fallback"` y no se crea canvas.
4. Las cuatro tarjetas de servicio contienen SVG propios y distintos.
5. En 375 px el hero se adapta sin desbordamiento horizontal, con canvas o con fallback.

La prueba de accesibilidad axe sigue sin violaciones. La prueba de consola no registra errores de JavaScript.

### Verificación del modo animado

En Chromium con GPU (D3D11) la escena arranca en `data-mode="animated"`, `data-running="true"`, se pausa al salir del hero (`false`) y se reanuda al volver (`true`), sin errores de página. En el entorno headless con SwiftShader se activa el fallback CSS; la suite acepta ambos entornos.

## 5. Capturas comparativas

Antes (FASE 3.1: orbital CSS e iconos Remix) y después (build FASE 3.2). Las capturas "después" se tomaron con GPU y `prefers-reduced-motion` para mostrar el fotograma 3D estático de forma determinista:

| Vista | Antes | Después |
|---|---|---|
| Hero escritorio | `docs/assets/phase-3-2/before-desktop-hero.png` | `docs/assets/phase-3-2/after-desktop-hero.png` |
| Servicios escritorio | `docs/assets/phase-3-2/before-desktop-services.png` | `docs/assets/phase-3-2/after-desktop-services.png` |
| Home completa escritorio | `docs/assets/phase-3-2/before-desktop-full.png` | `docs/assets/phase-3-2/after-desktop-full.png` |
| Hero móvil | `docs/assets/phase-3-2/before-mobile-hero.png` | `docs/assets/phase-3-2/after-mobile-hero.png` |
| Visual del hero móvil | `docs/assets/phase-3-2/before-mobile-visual.png` | `docs/assets/phase-3-2/after-mobile-visual.png` |
| Home completa móvil | `docs/assets/phase-3-2/before-mobile-full.png` | `docs/assets/phase-3-2/after-mobile-full.png` |

Capturas adicionales: `after-mobile-services.png` (servicios apilados en 375 px).

## 6. Rendimiento y accesibilidad

- El chunk 3D solo se descarga en equipos con WebGL y cuando el navegador está inactivo; la primera pantalla funciona sin él. En renderizadores por software no se descarga.
- El canvas se pausa fuera del viewport y al ocultar la pestaña; se destruye en `pagehide`.
- No hay postprocesado costoso, sombras dinámicas ni modelos pesados.
- La animación es decorativa y está dentro de un contenedor `aria-hidden="true"`; no introduce contenido ni controles nuevos.
- `prefers-reduced-motion` no elimina el hero: muestra un fotograma estático legible.
- Sin WebGL o con render por software, el fallback CSS conserva la identidad visual y el contenido del hero.
- Sin cambios de estructura, textos, navegación ni distribución de la Home.

## 7. Limitaciones y notas

- Vite advierte que el chunk diferido supera 500 kB minificado (Three.js). Es una advertencia no fatal y el chunk no forma parte de la carga inicial.
- No se ejecutó Lighthouse en esta fase; no se afirman puntuaciones de rendimiento.
- En renderizadores por software y en el Chromium headless de las pruebas se usa el fallback CSS, no la escena 3D.
- Chromium puede emitir `GPU stall due to ReadPixels` al capturar el canvas; es una advertencia del driver, no un error de la aplicación.
- No se usaron activos 3D externos ni se modificaron otras páginas.

## 8. Estado

FASE 3.2 completada y validada localmente. No se iniciaron backend, base de datos, despliegue ni nuevas páginas. Se requiere autorización para la siguiente fase.
