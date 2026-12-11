# FASE NOSOTROS — PÁGINA CORPORATIVA

- **Fecha:** 2026-12-08
- **Alcance:** página `/nosotros/` completa: hero 3D, contenido corporativo, SEO, navegación y validación.
- **No modificado:** diseño de Home, Servicios, Portafolio ni el contenido/Hero de Contacto; escenas 3D existentes intactas; header/footer compartidos (solo enlaces de navegación).
- **Estado:** completado y validado (`lint`, `build`, E2E **42/42**).

## 1. Objetivo

Construir una página Nosotros premium que comunique la identidad de ONTEK, genere confianza y explique su enfoque de trabajo, con una escena tridimensional exclusiva y sin inventar datos institucionales.

## 2. Escena 3D — ONTEK Digital Ecosystem

- Archivo: `src/scripts/three/nosotros-scene.js`.
- Concepto: ecosistema digital que conecta creatividad, ideas, personas y tecnología.
- Elementos:
  - Núcleo de cristal (icosaedro con núcleo luminoso).
  - Seis esferas conectadas con halos.
  - Tres anillos orbitales con inclinaciones distintas.
  - Cuatro módulos digitales flotantes texturizados (IDEA, DISEÑO, CÓDIGO, ENTREGA).
  - Líneas luminosas de conexión y partículas ambientales.
  - Luz ambiental, direccional y dos luces de borde cian/menta; materiales de cristal y metálicos.
- Movimiento: entrada ensamblada desde el núcleo, flotación independiente, rotación orbital y parallax moderado de puntero.
- Integración: `data-hero-3d="nosotros"` registrado en `src/scripts/core/hero3d.js`; un renderizador por escena, carga diferida, pausa fuera de viewport/pestaña oculta, `dispose` en `pagehide`.
- Rendimiento: geometrías simples y reutilización de Three.js 0.187.0 ya instalado; sin dependencias nuevas.
- Accesibilidad/robustez: `prefers-reduced-motion` deja la escena estática; fallback SVG propio si no hay WebGL o si se detecta render por software.
- No se reutilizó el isotipo de Inicio, los dispositivos de Servicios, la galería de Portafolio ni el sobre de Contacto.

## 3. Contenido implementado

### Hero
- Título: «Somos ONTEK. Conectamos ideas con tecnología.»
- Descripción de ONTEK como empresa de soluciones digitales, diseño y tecnología.
- CTAs: «Hablemos de tu proyecto» → `/contacto/` y «Explorar servicios» → `/servicios/`.

### Quiénes somos
- Sección editorial de dos columnas: qué es ONTEK, a qué se dedica, qué soluciones desarrolla, a qué clientes se dirige y su enfoque de transformación digital.
- Tarjeta «Enfoque ONTEK» con ubicación (San Andrés), experiencia del equipo fundador (4 años, aclarando que no es antigüedad de la empresa) y cuatro líneas de servicio.

### Nuestra esencia
- Tres pilares: Creatividad, Tecnología e Innovación.
- Tarjetas diferenciadas con icono Remix, numeración, microanimaciones, etiquetas y una ilustración SVG propia por pilar.

### Misión y visión
- Dos tarjetas con textos propuestos.
- Identificadas explícitamente como **«Borrador para aprobación»**, con nota de que no constituyen declaraciones institucionales aprobadas.

### Nuestros valores
- Compromiso, Creatividad, Innovación, Calidad y Cercanía con el cliente.
- Composición editorial con numeración, tarjetas y descripciones breves.

### Cómo trabajamos
- Cuatro etapas: 01 Escuchamos tu idea, 02 Analizamos tus necesidades, 03 Diseñamos y desarrollamos, 04 Entregamos y acompañamos.
- Línea de progreso visual (horizontal en desktop, vertical en móvil) y animaciones de revelado.

### Qué nos diferencia
- Soluciones adaptadas a cada proyecto, atención a los detalles, diseño y tecnología integrados, experiencias digitales modernas y comunicación cercana.
- Composición dividida con panel visual animado y lista de cinco puntos.

### CTA final
- Título: «Las grandes ideas merecen soluciones extraordinarias.»
- Botón: «Hablemos de tu proyecto» → `/contacto/`.

## 4. Reglas de contenido respetadas

- Sin nombres de fundadores, cantidad de empleados, clientes, alianzas, certificaciones, premios, oficinas físicas, trayectoria de empresa ni resultados comerciales inventados.
- Sin fotografías ficticias de empleados.
- Los «4 años» se comunican como experiencia del equipo fundador (dato ya publicado en Home y respaldado por D-018), diferenciados de la antigüedad de la empresa.
- Misión y visión no se presentan como oficiales.

## 5. SEO

- Title: «Nosotros | Tecnología y software en San Andrés | ONTEK».
- Meta description con servicios y ubicación.
- Open Graph y Twitter Card con la imagen corporativa existente.
- JSON-LD `AboutPage` + `Organization` (sin direcciones ni datos no confirmados).
- Una sola H1, jerarquía de encabezados, textos ALT en imágenes, migas de pan y enlaces internos a Servicios y Contacto.
- Página añadida a `public/sitemap.xml`; el dominio real sigue pendiente en el placeholder existente.

## 6. Navegación

- Header y footer de todas las páginas enlazan «Nosotros» a `/nosotros/`.
- En `/nosotros/`, el enlace queda con `aria-current="page"` y `.is-active` (línea inferior cyan mediante el estilo compartido del header).
- El CTA «Conocer ONTEK» de Servicios apunta a `/nosotros/`.

## 7. Archivos modificados

- `nosotros/index.html` — página completa, sprite de iconos Remix y fallback SVG.
- `src/styles/pages/nosotros.css` — estilos de todas las secciones, responsive y reduced motion.
- `src/scripts/pages/nosotros.js` — inicialización de header, footer, motion y hero 3D.
- `src/scripts/three/nosotros-scene.js` — escena 3D exclusiva.
- `src/scripts/core/hero3d.js` — registro de la escena `nosotros`.
- `src/scripts/core/motion.js` — selectores de revelado.
- `src/styles/main.css` — importación de `nosotros.css`.
- `vite.config.js` — entrada `nosotros`.
- `package.json` — glob de `html-validate` para `nosotros/**/*.html`.
- `public/sitemap.xml` — URL de Nosotros.
- `index.html`, `servicios/index.html`, `portafolio/index.html`, `contacto/index.html` — enlaces de navegación a `/nosotros/`.
- `tests/e2e/nosotros.spec.cjs` — 5 pruebas E2E.
- `tests/visual/capture-nosotros.cjs` — utilidad de captura visual.
- `docs/CURRENT_STATE.md`, `docs/SESSION_HANDOFF.md`, `docs/CHANGELOG.md`, `docs/DECISIONS.md` (D-020) y este informe.

## 8. Validación ejecutada

| Prueba | Resultado |
| --- | --- |
| `pnpm run lint` | OK (ESLint + Stylelint + html-validate) |
| `pnpm run build` | OK — 30 módulos; `dist/nosotros/index.html` 45.68 kB (11.70 kB gzip); `nosotros-scene` 8.00 kB (3.35 kB gzip) |
| `pnpm run test:e2e` | **42/42** aprobadas (5 Nosotros + 4 Contacto + 16 Home + 1 smoke + 9 Servicios + 7 Portafolio) |
| Axe WCAG 2.2 AA | 0 violaciones en Nosotros |
| Responsive | Sin desbordamiento horizontal en 1440, 768, 428 y 375 px (`overflowAt375 = 0`) |
| Consola | 0 errores JS durante captura con GPU real (ANGLE/D3D11) |
| Reduced motion | Escena en modo estático/fallback; revelados y animaciones decorativas desactivados |
| No regresión | Inicio, Servicios, Portafolio y Contacto conservan `data-scene-requested` y sus escenas |

## 9. Capturas

Directorio: `docs/assets/phase-nosotros/`

- `nosotros-desktop-hero.png`
- `nosotros-desktop-story.png`
- `nosotros-desktop-essence.png`
- `nosotros-desktop-mv.png`
- `nosotros-desktop-values.png`
- `nosotros-desktop-work.png`
- `nosotros-desktop-difference.png`
- `nosotros-desktop-cta.png`
- `nosotros-desktop-full.png`
- `nosotros-mobile-hero.png`
- `nosotros-mobile-story.png`
- `nosotros-mobile-essence.png`
- `nosotros-mobile-work.png`
- `nosotros-mobile-375-hero.png`
- `nosotros-mobile-full.png`
- `capture-report.json` (`overflowAt375: 0`, `errors: []`)

## 10. Ajustes realizados durante la validación

- Se corrigió el contraste del número de los valores (axe) usando el token de texto secundario.
- Se ajustó la rejilla de valores para evitar textos demasiado estrechos en desktop (2 columnas en el panel, tarjeta ancha para el quinto valor).
- Se acortó el `<title>` para cumplir la regla `long-title` de html-validate.
- Se eliminó el canonical con dominio placeholder para no publicar una URL no confirmada.

## 11. Pendientes

- Aprobación institucional de misión y visión (hoy borradores).
- Dominio real para canonical, sitemap y robots.
- Integración del formulario de Contacto cuando exista backend/canal oficial.
- Commit/push y siguientes fases: solo con autorización del propietario.
