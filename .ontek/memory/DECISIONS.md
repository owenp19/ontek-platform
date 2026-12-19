# DECISIONS.md (Apuntador)
Decisiones canónicas: ver `../../docs/DECISIONS.md`.
- D-026: i18n nativa con `es-CO` fuente/predeterminado/respaldo; `icr` secundario pendiente de revisión nativa raizal; `en` secundario; orden `es-CO`, `icr`, `en`; sin `hreflang`; COP intacto.
- D-027: shell móvil tipo app `<=900px` con barra superior, navegación inferior de cinco destinos, bottom sheets y áreas seguras; escritorio y 3D intactos.
- D-028: tres temas globales anteriores (`midnight`, `light`, `caribbean`), superado por D-030.
- D-029 (2026-12-18): preloader global de transición entre páginas, componente único e independiente del preloader 3D; solo enlaces internos de las cinco rutas; oculto en `pageshow`; ignora externos/WhatsApp/`mailto:`/`tel:`/descargas/anclas; respeta `prefers-reduced-motion`; texto desde el español fuente; sin dependencias nuevas.
- D-030 (2026-12-18): refactorización de temas: exclusivamente `ONTEK Original` (`original`, predeterminado), `Emerald` (`emerald`) y `Black` (`black`); tokens semánticos `--theme-*` centralizados, contraste WCAG 2.2 AA verificado, colores rígidos eliminados, selector con vistas previas, persistencia anti-FOUC e i18n conservada; sin dependencias nuevas.
