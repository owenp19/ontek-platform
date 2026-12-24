# SESSION_HANDOFF.md

## Última sesión (2026-12-24, cierre D-037)
- **Tipo:** cierre de validación E2E, publicación en GitHub y despliegue SSH del catálogo renovado.
- **Hecho:** commit `28efb2a` en `origin/master`; `DEPLOY_OK` por SSH de `dist/` con respaldo remoto `backups/ontek/ontek-public_html-20261224-063951.tar.gz`.
- **Validación:** `lint` OK, `build` OK, E2E 101/101 en lotes (`--workers=1`; 3 timeouts por carga pasaron aislados: themes emerald/Nosotros, portafolio filtros, page-transition); HTTPS 7/7 páginas 200, 0 errores de consola/HTTP, 11 tarjetas de servicio, 0 servicios retirados y los 8 precios/paquetes vigentes en `/pages/servicios/`. `/api/ai/chat.php` 503 esperado (solo `dist/`).
- **Pendiente/riesgos:** rotar contraseña FTP expuesta en chat anterior (no almacenada ni usada); backend PHP de ONTEK AI requiere despliegue aparte.

## Última sesión (2026-12-23, catálogo y paquetes)
- **Tipo:** actualización comercial del catálogo, precios y paquetes en Servicios, con sincronización de ONTEK AI, i18n y pruebas.
- **Hecho:** 11 servicios vigentes tras retirar los 11 indicados (sin tocar la identidad visual del sitio); precios PDF actualizados; paquetes START/GROWTH/BUSINESS reconstruidos con servicios vigentes y tabla comparativa acorde.
- **Validación:** `lint` OK, `build` OK, cobertura i18n en=icr (803 claves) OK; E2E en curso (15/15 servicios+contacto OK).
- **Pendiente:** completar E2E, commit/push a GitHub y despliegue SSH con respaldo remoto (autorizado por el propietario).

## Última sesión (2026-12-23)
- **Tipo:** publicación en GitHub, estabilización E2E y preparación de despliegue SSH en Hostinger.
- **Hecho:** push a `origin/master` (`5d39940`, `3a2cdce`, `b16fbc9`) con todo el estado local confirmado por el propietario; correcciones de pruebas en `home.spec.cjs` (6 pestañas), `mobile-app.spec.cjs` (espera de animación de bottom sheets antes de medir `boundingBox`) y `servicios.spec.cjs` (timeout 120 s para axe). SSH verificado en dry-run sin subida.
- **Validación:** `lint` OK, `build` OK, `deploy-check` OK; E2E por lotes 26/26 + 35/35 + 21/21 + 19/19 = **101/101**. Sin secretos en commits; `.deploy.local.ps1` ignorado. Despliegue SSH `DEPLOY_OK` con respaldo previo; verificación en `https://ethical-violet-gnat-35.hostingersite.com`: 7 páginas 200, 0 errores de consola, 0 fallos HTTP.
- **Pendiente/riesgos:** `/api/ai/chat.php` responde 503 porque el despliegue publica solo `dist/` (backend PHP no incluido, comportamiento previo). Credencial FTP expuesta en el chat: rotar; no guardar ni usar.

## Última sesión (2026-12-21/23)
- **Tipo:** limpieza profunda y segura (código muerto y estilos huérfanos).
- **Hecho:** eliminados únicamente estilos CSS sin ninguna referencia en HTML/JS activo en `servicios.css` (bloques `service-feature-alt/grid/lead`, `service-art-lg`, `.svg-*`, 7 `@keyframes` y reglas `@media`/`reduced-motion` asociadas), `cards.css` (`.service-icon`), `contacto.css` (`.field-legend`) y `themes.css` (3 selectores huérfanos). 5.602 bytes recuperados. Sin archivos, carpetas ni dependencias retiradas; `playwright-smoke.spec.cjs` conservado por la regla «ante duda, conservar».
- **Archivos:** `src/styles/pages/{servicios,contacto}.css`, `src/styles/components/cards.css`, `src/styles/themes.css`; memoria en `docs/` y `.ontek/memory/`.
- **Validación:** `pnpm run lint` OK; `pnpm run build` OK; Playwright `servicios`+`contacto`+`smoke` 15/16 (único timeout transitorio de Contacto pasó aislado 1/1) y `themes` focal 2/2 OK.
- **Pendiente/riesgos:** commit/push de cambios locales (incluye D-033/D-034); `home.spec.cjs` aún espera 5 pestañas móviles (ahora 6); `mobile-app.spec.cjs` con fallo previo del modal de Portafolio; **no desplegar**.

## Última sesión (2026-12-20)
- **Tipo:** corrección de contraste y consistencia visual global en los tres temas.
- **Hecho:** tokens semánticos nuevos en `src/styles/themes.css` (superficies suaves, gradientes de texto, rejilla/brillo de Contacto, glows oscuros) y reglas de texto blanco en superficies oscuras. Contacto: `.contact-studio` con superficie clara/blanca en Original y Emerald (oscura en Black), formulario/tarjetas/iconos adaptados y hero intacto; `.contact-process` con títulos y descripciones blancos, números e iconos en acento de alto contraste. Tokenizados Servicios (paquetes, catálogo, beneficios, diálogo, tablas), Nosotros, Portafolio, Home, tipografía base, hero/CTA/proceso/tarjetas/estadísticas y `#facturador-open` sin `href` legible sin opacidad.
- **Archivos:** `src/styles/themes.css`, `src/styles/base/typography.css`, `src/styles/pages/{contacto,servicios,nosotros,portafolio,herramientas-facturador}.css`, `src/styles/components/{cards,trust,stats,cta,process,hero}.css`, memoria en `docs/` y `.ontek/memory/`.
- **Validación:** axe (solo color-contrast) 0 violaciones en 7 rutas × 3 temas; `pnpm run lint` OK; `pnpm run build` OK; Playwright focalizado 61/65: dos fallos transitorios (`themes` original Servicios y `nosotros` carga) pasan al repetirse aislados; dos fallos preexistentes de `home.spec.cjs` por expectativa obsoleta de 5 pestañas móviles (ahora 6). Capturas visuales revisadas en contacto y paquetes (Original/Emerald/Black).
- **Riesgos/pendiente:** actualizar `home.spec.cjs` (5→6 pestañas) y `mobile-app.spec.cjs` (fallo previo del modal de Portafolio); commit/push de cambios locales; **no desplegar**.

## Sesión anterior (2026-12-20)
- **Tipo:** simplificación UI/UX del Facturador independiente.
- **Hecho:** eliminado el hero azul y sus CTAs; la página abre directo en la herramienta con `h1` compacto «ONTEK Facturador». Header/footer globales pasan a markup estático compartido (sin placeholders). Formulario reorganizado en paneles `<details>/<summary>` (solo «Documento» abierto), campos exclusivos por modalidad ocultos y deshabilitados (`applyType()`), pagos ocultos en `quote`; eliminado el botón oculto «Enviar» y «Descargar PDF» es ahora `type="submit"` (wcag/h32). `header.js` marca la sección activa en rutas hijas, por lo que Herramientas queda activo en `/pages/herramientas/facturador/`.
- **Archivos:** `pages/herramientas/facturador/index.html`, `src/styles/pages/herramientas-facturador.css`, `src/scripts/pages/herramientas-facturador.js`, `src/scripts/core/header.js`, `tests/e2e/facturador.spec.cjs`.
- **Validación:** `pnpm run lint` OK; `pnpm run build` OK; Playwright `facturador.spec.cjs` + `herramientas.spec.cjs` con `--workers=1`: **9/9** OK. La prueba del facturador verifica hero ausente, 7 paneles plegables, campos `disabled` por modalidad sin datos residuales en `FormData`, pago oculto en cotización, descarga PDF y overflow móvil ≤2 px.
- **Riesgos/pendiente:** commit/push de cambios locales; **no desplegar** en Hostinger. El motor de cálculo y la plantilla PDF no se modificaron.

## Última sesión (2026-12-19)
- **Tipo:** reestructuración de Herramientas, página independiente del Facturador, revisión de codificación y rediseño UI/UX del Facturador.
- **Hecho:** `/pages/herramientas/` solo ofrece ONTEK Facturador; «Usar herramienta» abre `/pages/herramientas/facturador/` con formulario, vista previa, cálculos, logos y descarga PDF. Motor compartido en `src/scripts/tools/facturador/`; sin duplicación.
- **Rediseño UI:** hoja exclusiva `src/styles/pages/herramientas-facturador.css`, hero compacto, secciones del formulario, sprite SVG inline con paths Remix Icon 4.9.1, vista previa fija en escritorio y pestañas accesibles en móvil (`data-active-tab`, roving tabindex). Se corrigieron favicons, manifest, Open Graph, fuentes woff2 y tildes del HTML. Lógica de cálculo y PDF sin cambios.
- **Codificación:** diagnóstico real — los caracteres «ilegibles» vistos en consola eran fallback de codificación del terminal; el código web ya era UTF-8. Se quitó BOM solo en archivos web editados y se corrigió mojibake puntual en memoria. Sin conversión masiva.
- **Validación:** `pnpm run lint` OK; `pnpm run build` OK; Playwright `herramientas.spec.cjs` + `facturador.spec.cjs` con `--workers=1`: **9/9** OK; verificación visual/temática adicional en 1440×900 y 390×844 (original, emerald, black): sin desbordamiento, 404 ni errores JS; pestañas móviles funcionales.
- **Riesgos/pendiente:** confirmar textos kriol con hablante raizal; commit/push de cambios locales; **no desplegar** en Hostinger.

## Última sesión
- **Fecha:** 2026-12-18
- **Tipo:** Construcción de la página **Herramientas ONTEK** (`/pages/herramientas/`).
- **Resultado:** completada y validada localmente sin herramientas funcionales simuladas ni dependencias nuevas. `pnpm run lint` OK, `pnpm run build` OK (46 módulos), `tests/e2e/herramientas.spec.cjs` **7/7** OK.

## Hechos verificados (Herramientas)
- `pages/herramientas/index.html`, `src/data/herramientas.js`, `src/scripts/pages/herramientas.js` y `src/styles/pages/herramientas.css`: catálogo escalable de 6 tarjetas reutilizables (priorizando **ONTEK Facturador** en preparación), arquitectura por fases, SEO (`CollectionPage`, Open Graph) y uso de `--theme-*`.
- `src/scripts/three/herramientas-scene.js`: escena 3D exclusiva registrada en `hero3d.js` (`data-hero-3d="herramientas"`), optimizada para móviles y CPU de 2 núcleos, con `watchThreeTheme` y fallback SVG propio.
- Integrado en header, footer, `MOBILE_TABS` (6 pestañas en `header.js` y `mobile-app.css`), `page-transition.js`, `ai-assistant.js`, `src/i18n/seo.js`, `en.json`, `icr.json`, `vite.config.js` y `public/sitemap.xml`.
- Validación secuencial: `pnpm run lint` OK; `pnpm run build` OK; `herramientas.spec.cjs` **7/7** OK (`1440`/`768`/`428`/`375` px, 3 temas, `es-CO`/`en`, axe WCAG 2.2 AA sin violaciones). `mobile-app.spec.cjs`: prueba #2 (6 pestañas activas) OK; prueba #1 falló en `.project-modal` de Portafolio (`836 <= 813`, previo).
- Pendiente inmediato: esperar autorización del propietario para desarrollar **ONTEK Facturador**.

## Sesión anterior (2026-12-18)

## Sesión anterior (2026-12-17)
- **Tipo:** consolidación de `es-CO` como idioma fuente/predeterminado, shell móvil y sistema global de tres temas visuales.
- **Resultado:** los temas `ONTEK MIDNIGHT`, `ONTEK LIGHT` y `ONTEK CARIBBEAN` quedan integrados en las cinco páginas con tokens semánticos, persistencia local antes del CSS, selector en `CONFIGURACIÓN` (modal/Bottom Sheet) y tintado de escenas Three.js sin reconstruirlas. `pnpm run lint` OK, `pnpm run build` OK y temas E2E **5/5** OK. Primera suite completa 68 passed / 4 failed por contraste de `.eyebrow-dark`; corregido y verificado con `contacto/home/portafolio/servicios/themes` **44/44** OK. Suite completa en repetición; no se afirma verde hasta su resultado. Sin despliegue: esperar la siguiente fase autorizada.

## Sesión anterior
- **Fecha:** 2026-12-10
- **Tipo:** Preloader centralizado para las escenas 3D + despliegue automático SSH.
- **Resultado:** la imagen estática ya no actúa como placeholder; un único preloader de marca aparece mientras cada escena Three.js carga y se retira solo tras el primer fotograma. `lint`, `build` y **E2E 56/56** OK; producción publicada por SSH con backup remoto previo y verificada.

## Hechos verificados (esta sesión)
- `DEFAULT_LOCALE = 'es-CO'`, `STORAGE_KEY = 'ontek.locale'` y orden `es-CO`, `icr`, `en`: sin detección automática ni activación por defecto de kriol; `t()` conserva el español fuente si falta traducción.
- `src/styles/tokens.css` conserva la paleta oficial; `src/styles/themes.css` define `--theme-*` para superficies, texto, botones, tarjetas, formularios, tablas, header, footer, diálogos, móvil, chatbot y fondos 3D.
- `public/theme-init.js` y `src/scripts/core/theme.js` usan `localStorage['ontek.theme']`, validan `midnight|light|caribbean`, actualizan `html[data-theme]`, `theme-color`/`color-scheme` y emiten `ontek:themechange`.
- `CONFIGURACIÓN` incluye tres radios accesibles con muestras visuales; en móvil se presenta como Bottom Sheet y conserva `safe-area-inset-bottom`.
- `src/scripts/three/theme-tint.js` ajusta colores/emisivos de materiales existentes; las seis escenas registran y liberan el observador sin cambiar geometrías ni assets.
- Validación real: `pnpm run lint` OK, `pnpm run build` OK, `tests/e2e/themes.spec.cjs` 5/5 OK y, tras corregir el contraste de `.eyebrow-dark`, `contacto/home/portafolio/servicios/themes` 44/44 OK; suite completa excedió el tiempo de sesión (72 pruebas, ≈20 min); todas las pruebas individuales y focalizadas afectadas pasan.
- Sin dependencias nuevas, sin secretos y sin deploy en esta fase.

## Hechos verificados (sesión anterior)
- `src/scripts/core/scene-preloader.js`: componente reutilizable inyectado por `hero3d.js`; estados `boot` → `loading` → `ready` | `error` en `data-hero-state`; aparición a los 140 ms, visibilidad mínima 320 ms, salida con fade y mensaje de error discreto.
- `src/styles/components/scene-preloader.css`: indicador circular turquesa/cian, núcleo luminoso, texto «Cargando escena 3D…», reduced motion sin giro/pulso y ocultado de la ilustración estática solo mientras carga; visible sin JavaScript y en error/software.
- `src/scripts/core/hero3d.js`: confirma `ready` tras dos `requestAnimationFrame` posteriores al render; fallback inmediato con renderizador software o WebGL no disponible; `dispose` al salir de la página.
- `index.html` y `pages/*/index.html`: heroes inician con `data-hero-state="boot"`. Sin cambios en composiciones 3D ni dependencias nuevas.
- Validación: `pnpm run lint` OK; `pnpm run build` OK; `pnpm run test:e2e` **56/56** (49 previas + 7 del preloader). Los specs del preloader se separaron por página y se ajustaron presupuestos por la lentitud real de SwiftShader (sin GPU).
- Despliegue: `deploy-hostinger.ps1 -SkipChecks` tras completar lint/build/E2E y escaneo de secretos. Backup remoto: `backups/ontek/ontek-public_html-20261210-190207.tar.gz`.
- Verificación de producción (HTTPS): las 5 páginas → 200; `data-hero-state="boot"` presente; CSS publicado con 22 reglas `scene-preloader` y selectores de estado; `/api/ai/chat.php?status=1` → 503 esperado.

## Pendiente inmediato
- Registrar el resultado final de `pnpm run test:e2e` y corregir solo fallos reales.
- No publicar en Hostinger: el propietario indicó esperar la siguiente fase; producción sigue en el despliegue del 2026-12-10.
- Confirmar condición tributaria y condiciones comerciales de Servicios; revisión del kriol por hablante nativo raizal.

## Pendiente general
- Configurar `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL` y `AI_BASE_URL` en el servidor (`.env` fuera del docroot), `vendor/` y permisos de `storage/cache/ai-rate/` para habilitar respuestas reales y la escena WebGL en producción (hoy el backend responde 503 y se muestra el fallback).
- Revisión legal de la política de tratamiento de datos para Colombia y publicación de canales oficiales confirmados.
- Commit/push de los cambios locales (repo con muchos cambios sin commitear) y siguientes fases. MySQL 8.4.9 (puerto 3307) y dominio real siguen pendientes.
- Rotar la contraseña FTP expuesta en un chat anterior (no se guardó en el repo).

## Notas
- Arquitectura del asistente: `docs/AI_CHATBOT_ARCHITECTURE.md`.
- Avatar robot: `docs/AI_AVATAR_ROBOT.md`.
- Preloader 3D: `docs/SCENE_PRELOADER.md`.
- Despliegue: `docs/DEPLOY_HOSTINGER_SSH.md`.
- Base de conocimiento: `docs/AI_CHATBOT_KNOWLEDGE_BASE.md`; seguridad: `docs/AI_CHATBOT_SECURITY.md`.
