# SESSION_HANDOFF.md

## Última sesión
- **Fecha:** 2026-12-10
- **Tipo:** Preloader centralizado para las escenas 3D + despliegue automático SSH.
- **Resultado:** la imagen estática ya no actúa como placeholder; un único preloader de marca aparece mientras cada escena Three.js carga y se retira solo tras el primer fotograma. `lint`, `build` y **E2E 56/56** OK; producción publicada por SSH con backup remoto previo y verificada.

## Hechos verificados (esta sesión)
- `src/scripts/core/scene-preloader.js`: componente reutilizable inyectado por `hero3d.js`; estados `boot` → `loading` → `ready` | `error` en `data-hero-state`; aparición a los 140 ms, visibilidad mínima 320 ms, salida con fade y mensaje de error discreto.
- `src/styles/components/scene-preloader.css`: indicador circular turquesa/cian, núcleo luminoso, texto «Cargando escena 3D…», reduced motion sin giro/pulso y ocultado de la ilustración estática solo mientras carga; visible sin JavaScript y en error/software.
- `src/scripts/core/hero3d.js`: confirma `ready` tras dos `requestAnimationFrame` posteriores al render; fallback inmediato con renderizador software o WebGL no disponible; `dispose` al salir de la página.
- `index.html` y `pages/*/index.html`: heroes inician con `data-hero-state="boot"`. Sin cambios en composiciones 3D ni dependencias nuevas.
- Validación: `pnpm run lint` OK; `pnpm run build` OK; `pnpm run test:e2e` **56/56** (49 previas + 7 del preloader). Los specs del preloader se separaron por página y se ajustaron presupuestos por la lentitud real de SwiftShader (sin GPU).
- Despliegue: `deploy-hostinger.ps1 -SkipChecks` tras completar lint/build/E2E y escaneo de secretos. Backup remoto: `backups/ontek/ontek-public_html-20261210-190207.tar.gz`.
- Verificación de producción (HTTPS): las 5 páginas → 200; `data-hero-state="boot"` presente; CSS publicado con 22 reglas `scene-preloader` y selectores de estado; `/api/ai/chat.php?status=1` → 503 esperado.

## Pendiente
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
