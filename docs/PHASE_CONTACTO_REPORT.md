# PHASE_CONTACTO_REPORT.md — Informe de la fase Contacto

- **Fecha:** 2026-12-07
- **Alcance:** página `/contacto/` (frontend únicamente)
- **Estado:** completada y validada

## 1. Objetivo

Construir la página de Contacto de ONTEK con identidad propia, hero 3D exclusivo, formulario profesional preparado para una futura integración con backend PHP, información verificable, SEO técnico, accesibilidad y comportamiento responsive, sin romper las páginas ni las escenas existentes.

## 2. Entregables

### Archivos nuevos
| Archivo | Contenido |
| --- | --- |
| `contacto/index.html` | Estructura semántica, SEO/Open Graph/Twitter Card, hero, formulario, información confirmada, proceso, FAQ, CTA final, footer compartido |
| `src/scripts/pages/contacto.js` | Entry de la página y validación accesible del formulario |
| `src/scripts/three/contacto-scene.js` | Escena Three.js exclusiva «Communication Universe» |
| `src/styles/pages/contacto.css` | Estilos de la página y del formulario |
| `tests/e2e/contacto.spec.cjs` | 4 pruebas E2E de Contacto |
| `docs/PHASE_CONTACTO_REPORT.md` | Este informe |

### Integraciones modificadas
- `src/scripts/core/hero3d.js`: escena `contacto` añadida al mapa explícito de escenas.
- `src/styles/main.css`: importación de `./pages/contacto.css`.
- `vite.config.js`: entrada de build `contacto`.
- `package.json`: `lint` incluye `contacto/**/*.html`.
- `public/sitemap.xml`: URL de `/contacto/`.
- `index.html`, `servicios/index.html`, `portafolio/index.html`: navegación y footer hacia `/contacto/`; CTAs de contacto hacia `/contacto/` y `/contacto/#formulario-contacto`.

## 3. Página y contenido

- **Hero:** «Hablemos de tu próximo proyecto.» con copy de apoyo, CTA «Cuéntanos tu idea» y enlace secundario a Servicios.
- **Formulario:** nombre, correo, empresa (opcional), servicio de interés (Desarrollo de software, Diseño y desarrollo web, Diseño gráfico digital, Folletos y portafolios PDF, Otro), presupuesto estimado (opcional), descripción y aceptación de la política de tratamiento de datos.
- **Información de contacto:** solo datos confirmados (ubicación general San Andrés, Colombia); correo y redes se declaran pendientes de publicación, sin inventar canales ni horarios.
- **Proceso:** 3 pasos (nos cuentas tu idea, revisamos los detalles, conversamos sobre tu proyecto), sin prometer plazos.
- **FAQ:** 4 preguntas frecuentes sobre servicios, cotización, información útil y soluciones personalizadas.
- **CTA final:** «Tu próxima gran idea puede comenzar aquí.» con botón «Contactar con ONTEK».

## 4. Formulario (frontend only)

- Validación por campo con mensajes asociados mediante `aria-describedby`, `aria-invalid` y regiones `aria-live`; el checkbox de privacidad tiene su propio contenedor de error.
- Estados visuales de error y foco accesible; sin dependencia de validación nativa del navegador (`novalidate` + validación propia).
- **No envía datos**, no simula un envío exitoso y no guarda información en `localStorage`.
- Al enviar con datos válidos muestra un estado informativo: el envío en línea se habilitará cuando se integre el canal de contacto/backend PHP en una fase posterior.
- Estructura de campos y nombres preparada para una futura API PHP.

## 5. Escena 3D «Communication Universe»

- Escena independiente registrada como `contacto` y montada con `data-hero-3d="contacto"`; no reutiliza las escenas `isotipo`, `servicios` ni `portafolio`.
- Composición: núcleo luminoso con anillos orbitales, nodos conectados, tarjetas/mensajes flotantes y partículas, coherente con la paleta ONTEK.
- Carga diferida, un solo renderer, pausa fuera de viewport/pestaña oculta, respeto de `prefers-reduced-motion` y liberación de recursos (`dispose`) al abandonar la página.
- Fallback SVG exclusivo visible cuando no hay WebGL, el render es por software o el movimiento está reducido.

## 6. SEO y accesibilidad

- Title, meta description, Open Graph, Twitter Card, `robots`, `theme-color`, favicon/manifest, preload de fuentes Poppins.
- Un solo `h1`, jerarquía de encabezados coherente, migas de pan, landmarks (`header`, `nav`, `main`, `footer`) y `aria-current="page"` en Contacto (header y footer).
- Formulario con etiquetas explícitas, textos de ayuda, mensajes de error accesibles y foco visible.
- Sin datos estructurados comerciales inventados ni información de negocio no confirmada.

## 7. Validación ejecutada

| Comando | Resultado |
| --- | --- |
| `pnpm run lint` | OK (ESLint + Stylelint + html-validate) |
| `pnpm run build` | OK — 27 módulos; `dist/contacto/index.html` 26.06 kB (6.46 kB gzip); `contacto-scene` 9.63 kB (3.86 kB gzip) |
| `pnpm run test:e2e` | **37/37 OK** (5.5 min) |

Desglose E2E: 4 Contacto + 16 Home + 1 smoke + 9 Servicios + 7 Portafolio.

Cobertura de Contacto:
1. Carga, SEO base, escena `contacto` (animada/estática/fallback), migas de pan y navegación activa.
2. Validación de los cinco errores obligatorios y confirmación de que no se simula un envío exitoso.
3. Responsive en 1440/768/375 px sin desbordamiento, `prefers-reduced-motion` y axe WCAG 2.2 AA sin violaciones.
4. No regresión: `isotipo`, `servicios` y `portafolio` siguen solicitando su escena correcta.

Además, las suites existentes validan axe WCAG 2.2 AA y responsive en 1440/768/428/375 px para Inicio, Servicios y Portafolio, junto con navegación activa, filtros y modal.

## 8. Incidencia resuelta durante la fase

Los parches de limpieza ejecutados con PowerShell introdujeron corrupción de codificación (mojibake y pérdida de caracteres acentuados) en varios HTML y en dos cadenas JS.

Resolución:
- `index.html` y `servicios/index.html` se restauraron desde `HEAD` y se reaplicaron únicamente los cambios de navegación/CTA de Contacto.
- `portafolio/index.html` y `contacto/index.html` se repararon invirtiendo la codificación y reconstruyendo los caracteres irrecuperables.
- Se corrigieron `La escena 3D no está disponible` (`hero3d.js`) e `Ideas en acción` / `San Andrés` (`contacto-scene.js`).
- Verificación final: los cuatro HTML no contienen caracteres de reemplazo ni secuencias mojibake, y `lint`/`build`/E2E pasan.

## 9. Limitaciones y pendientes

- El formulario **no envía** información: la integración real requiere backend PHP y política de tratamiento de datos aprobada.
- No se publicaron correo, teléfono, redes ni horarios porque no son datos confirmados.
- Confirmación visual de la escena 3D en navegador con GPU física pendiente; en Chromium headless se usa render por software y, por diseño, el fallback.
- Sin backend, MySQL, XAMPP, Hostinger/DNS ni despliegue en esta fase.

## 10. Autorización

Fase Contacto finalizada. Se espera autorización del propietario antes de continuar con la siguiente fase, commit/push o cualquier integración de backend.
