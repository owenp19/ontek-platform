# PROJECT_CONTEXT.md - ONTEK (Memoria resumida)

> Fuente de verdad del contexto confirmado. No inventar decisiones. Última actualización: 2026-12-17.

## Identidad
- **Nombre comercial:** ONTEK (no usar "ONTEK Solutions").
- **Actividad (oferta comercial vigente):** Diseño gráfico (flyers, tarjetas, afiches, pendones, logotipo e identidad visual); portafolios y documentos PDF; diseño web informativo (sitio básico, landing, corporativo, rediseño y mantenimiento); desarrollo de software (automatización, sistemas administrativos, software a medida y aplicaciones móviles); soluciones tecnológicas para empresas; productos digitales y futuros servicios SaaS.
- **Servicios retirados de la oferta:** catálogo web interactivo, tiendas virtuales, comercio electrónico, plataformas web empresariales, desarrollo de chatbots con IA, diseño de piezas para redes sociales y paquetes de contenido para redes sociales. Se conservan ONTEK AI y los proyectos históricos del portafolio.
- **Ubicación inicial:** San Andrés Islas, Colombia.
- **Mercado objetivo:** San Andrés, Providencia, Colombia y clientes internacionales.
- **Idiomas:** Español de Colombia (`es-CO`, idioma original, predeterminado de la interfaz, fuente y respaldo), kriol de San Andrés (`icr`, opción secundaria traducible con traducción inicial pendiente de revisión por hablante nativo raizal) e inglés (`en`). Selector de idioma en Configuración (orden `es-CO`, `icr`, `en`); preferencia voluntaria en `localStorage['ontek.locale']`, sin activación automática de kriol. Los textos fuente, formularios, servicios, paquetes, metadatos y ONTEK AI se escriben primero en español.

## Objetivos (confirmados)
- Construir presencia digital profesional y confiable para ONTEK.
- Comunicar servicios con claridad, enfoque comercial y calidad premium.
- Base técnica nativa, ligera, segura, mantenible y escalable.
- Preparar SEO local (San Andrés/Providencia/Colombia) e internacional.

## Decisiones técnicas confirmadas
- Frontend: HTML5, CSS3, JavaScript moderno (ES Modules), SVG. Responsive mobile-first.
- Internacionalización nativa propia: diccionarios centrales (`src/i18n/`), sin frameworks ni dependencias nuevas; cambio inmediato sin recarga y metadatos localizados.
- Sistema de temas propio: tokens semánticos en `src/styles/themes.css`, preferencia en `localStorage['ontek.theme']`, aplicación anti-FOUC en `public/theme-init.js` y eventos `ontek:themechange`; sin dependencias nuevas.
- Transición global entre páginas: `src/scripts/core/page-transition.js` y `src/styles/components/page-transition.css`, overlay único para las cinco rutas internas con isotipo ONTEK y texto desde el español fuente; independiente del preloader de escenas 3D, sin porcentajes ficticios y sin dependencias nuevas (D-029).
- Backend: PHP moderno, API REST cuando sea necesario, Composer.
- BD: MySQL 8.4 LTS, PDO, consultas preparadas, migraciones versionadas.
- Herramientas: Node.js LTS, pnpm, Git, VS Code, Prettier, ESLint, Stylelint, Playwright, Lighthouse.
- **No** introducir Angular/React/Vue/Next.js/Laravel/Bootstrap sin justificación técnica y aprobación.
- Prioridad: tecnologías nativas, sencillas, modernas, ligeras, mantenibles. Equipo con recursos limitados.

## Estado
- **Fase:** Rediseño comercial de Servicios, internacionalización (es-CO predeterminado, kriol secundario, inglés), experiencia móvil tipo app, sistema global de tres temas (`ONTEK Original`, `Emerald`, `Black`) y transición global entre páginas implementados localmente. Catálogo centralizado de 22 servicios, precios COP, filtros, tres paquetes con ahorro calculado, precarga de cotización en Contacto, base de conocimiento de ONTEK AI actualizada, selector de idioma en Configuración, traducciones centrales y shell móvil (`<=900px`) con barra superior compacta, navegación inferior fija, bottom sheets y ONTEK AI adaptado sin interferir con la navegación; escritorio, heroes y escenas 3D intactos. Temas `ONTEK Original` (predeterminado), `Emerald` y `Black` con tokens semánticos, contraste WCAG 2.2 AA, preferencia aplicada antes del CSS, selector con vistas previas en `CONFIGURACIÓN` y tintado de escenas Three.js sin reconstruirlas; sin logotipos ni fotografías alterados. Home, Servicios, Portafolio, Contacto y Nosotros construidos. El asistente sigue con proveedor sin configurar.
- **Pendiente:** revisión de la traducción inicial al kriol por un hablante nativo raizal competente; confirmar condición tributaria y condiciones comerciales antes de publicar precios definitivos/desplegar; configurar proveedor de IA real cuando se autorice; política de privacidad revisada; MySQL 8.4.9 local, backend del formulario de contacto, dominio real y ajuste del script de despliegue para transferir solo archivos necesarios (requieren autorización). No publicar en Hostinger en esta fase: el propietario indicó esperar la siguiente fase.

## Restricciones
- No almacenar secretos en memoria/docs.
- No inventar direcciones, reseñas ni ubicaciones comerciales.
- Logotipo original intacto; isotipo reemplaza la "O" en ONTEK cuando corresponda; colores azul oscuro/azul eléctrico/cian/turquesa del logo aprobado.
- No alterar precios, alcances, condiciones comerciales, diseño visual ni escenas 3D sin autorización.
