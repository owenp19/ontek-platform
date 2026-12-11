# Preloader de escenas 3D

## Objetivo
Sustituir la imagen estática que aparecía como placeholder durante la carga de las
escenas Three.js por un preloader ligero, centralizado y coherente con la identidad
ONTEK. Las escenas 3D y sus composiciones no se modificaron.

## Componente
- `src/scripts/core/scene-preloader.js`: fábrica reutilizable que inyecta un único
  preloader dentro de `.hero-visual` y comunica estados al contenedor mediante
  `data-hero-state` (`boot` → `loading` → `ready` | `error`).
- `src/styles/components/scene-preloader.css`: indicador circular cyan/turquesa,
  núcleo luminoso, texto «Cargando escena 3D…», fondo con resplandor de marca,
  entrada/salida suave, versión móvil y `prefers-reduced-motion`.
- Integración central en `src/scripts/core/hero3d.js`, usado por Inicio, Servicios,
  Portafolio, Contacto y Nosotros.

## Comportamiento
- **LOADING:** el preloader aparece a los 140 ms; la imagen estática permanece oculta.
- **READY:** se oculta solo después de que la escena creó su canvas y renderizó el
  primer fotograma (doble `requestAnimationFrame`); duración mínima visible de 320 ms
  para evitar parpadeos.
- **ERROR:** mensaje discreto «No se pudo cargar la escena 3D» durante ~2.6 s y se
  muestra el fallback SVG propio de cada página.
- Sin porcentajes ficticios. Sin pantallas vacías: el preloader ocupa el área del
  hero visual y el contenido textual de la página sigue visible.
- WebGL no disponible o renderizador software: fallback inmediato, sin preloader.

## Accesibilidad y rendimiento
- Los heroes son decorativos (`aria-hidden`), por lo que el preloader no duplica
  anuncios para lectores de pantalla.
- `prefers-reduced-motion`: sin giro, sin pulso y sin transición de opacidad.
- Un solo preloader por página; se elimina del DOM al terminar o al salir de la
  página; sin listeners permanentes ni dependencias nuevas.

## Validación
- `tests/e2e/scene-preloader.spec.cjs`: carga real en las cinco páginas (imagen
  estática oculta, preloader visible y posterior `ready`), error de módulo con
  mensaje y fallback, y reduced motion.
- Cada página se prueba en un test independiente con presupuesto propio: en
  Chromium headless (SwiftShader) una escena puede tardar decenas de segundos y
  un único timeout acumulado generaba falsos fallos.
- Suite completa `pnpm run test:e2e` **56/56**, `pnpm run lint` y
  `pnpm run build` OK.
- Producción (2026-12-10): despliegue SSH con backup
  `backups/ontek/ontek-public_html-20261210-190207.tar.gz`; las cinco páginas
  responden 200 y publican el estado `boot` y los estilos del preloader.
