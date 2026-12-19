# SESSION_HANDOFF.md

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
