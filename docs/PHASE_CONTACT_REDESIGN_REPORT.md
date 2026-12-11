# FASE CONTACTO — REDISEÑO UI/UX (bajo el Hero)

- **Fecha:** 2026-12-08
- **Alcance:** contenido de `/contacto/` desde el final del Hero hasta el footer.
- **No modificado:** Hero, escena Three.js de Contacto, objeto 3D, animaciones del Hero, header compartido, footer (salvo integración ya existente), paleta, Poppins, Remix Icon.
- **Estado:** completado y validado (lint, build y E2E 37/37).

## 1. Objetivo

Elevar la página de Contacto a una experiencia premium de dos columnas: información de confianza a la izquierda y formulario claro a la derecha, seguida de proceso, preguntas frecuentes y CTA final, manteniendo la identidad ONTEK y sin inventar canales ni datos comerciales.

## 2. Cambios implementados

### Formulario y bloque principal
- Nueva sección `.contact-studio` sobre Midnight Navy con glows azul/cian, retícula sutil enmascarada y panel de formulario blanco con acento degradado de marca.
- Columna izquierda: título «Hagamos realidad tu próxima idea», descripción solicitada y cuatro tarjetas informativas con iconos Remix (ubicación, correo por confirmar, canales por confirmar, tratamiento de datos) y nota de respuesta por canales oficiales.
- Columna derecha: formulario de 7 campos (nombre, correo, empresa opcional, servicio, presupuesto opcional, descripción y aceptación de política), etiquetas visibles, obligatorios indicados, ayudas contextuales y estados de foco/error.
- Selector de servicios con las cinco opciones solicitadas (software, web, diseño gráfico, folletos/PDF, otro).
- Botón destacado «Enviar consulta» con estado de carga breve; **no** simula envío exitoso, no transmite ni almacena datos.
- Distribución responsive: una columna en móvil y dos columnas desde 1024 px; en desktop la columna informativa queda sticky.

### Proceso de contacto
- Sección «Tres pasos claros, sin complicaciones» con tarjetas 01/02/03, iconos Remix, acento superior degradado y línea de conexión punteada en desktop.

### Preguntas frecuentes
- Acordeón nativo `<details>/<summary>` con las cinco preguntas solicitadas, animación de chevron, foco visible y respuesta textual sin promesas de tiempos.

### CTA final
- Título «Tu próxima gran idea comienza con una conversación», copy breve, botón «Contactar con ONTEK» y nota de canales oficiales próximamente.

### Movimiento e interacción
- Revelado por scroll añadido a `motion.js` para `.contact-intro-head`, `.contact-info-card`, `.contact-form-panel`, `.process-card`, `.contact-faq-intro` y `.faq-item`.
- Microinteracciones en tarjetas y campos; `prefers-reduced-motion` desactiva desplazamientos y transiciones decorativas.

## 3. Archivos modificados

- `contacto/index.html` — reemplazo del contenido bajo el Hero; nuevos símbolos SVG Remix (ubicación, reloj, escudo, idea, búsqueda).
- `src/styles/pages/contacto.css` — reescritura de estilos de la página (excepto reglas del hero/fallback, conservadas).
- `src/scripts/pages/contacto.js` — estado de carga del botón y conservación del mensaje de envío no disponible.
- `src/scripts/core/motion.js` — nuevos selectores de revelado (aditivo).
- `tests/e2e/contacto.spec.cjs` — verificación de 3 tarjetas de proceso, 5 FAQ y apertura del acordeón.
- `tests/visual/capture-contact.cjs` — utilidad de captura visual (no es spec E2E).
- Documentación: este informe, `docs/CURRENT_STATE.md`, `docs/SESSION_HANDOFF.md`, `docs/CHANGELOG.md`.

## 4. Validación ejecutada

| Prueba | Resultado |
| --- | --- |
| `pnpm run lint` | OK (ESLint + Stylelint + html-validate) |
| `pnpm run build` | OK — `dist/contacto/index.html` 30.12 kB; `contacto-BylGbotG.js` 2.73 kB; `contacto-scene-B-ylFtrC.js` 13.03 kB |
| `pnpm run test:e2e` | **37/37** aprobadas (4 Contacto, 16 Home, 1 smoke, 9 Servicios, 7 Portafolio) |
| Axe WCAG 2.2 AA | 0 violaciones en Contacto |
| Responsive | Sin desbordamiento horizontal en 1440, 768, 428 y 375 px (`overflowAt375 = 0`) |
| Consola | 0 errores JS durante captura con GPU real (ANGLE/D3D11, AMD Radeon R4) |
| Reduced motion | Hero en modo estático/fallback; revelados desactivados |

## 5. Capturas

Directorio: `docs/assets/phase-contact-redesign/`

- `contacto-desktop-formulario.png`
- `contacto-desktop-proceso.png`
- `contacto-desktop-faq.png`
- `contacto-desktop-cta.png`
- `contacto-desktop-full.png`
- `contacto-mobile-formulario.png`
- `contacto-mobile-proceso.png`
- `contacto-mobile-faq.png`
- `contacto-mobile-375-formulario.png`
- `contacto-mobile-full.png`
- `capture-report.json` (`overflowAt375: 0`, `errors: []`)

## 6. Problemas encontrados y resueltos

- El asterisco de obligatorio del checkbox caía en una línea aislada; se ajustó la etiqueta a `display: block` para mantenerlo inline.
- El placeholder de empresa se recortaba en desktop; se acortó a «Tu empresa o negocio».
- Stylelint exigió orden de especificidad en `.field-check`; se ajustaron los selectores sin cambiar el diseño.
- Las capturas por sección ocultaban elementos por el revelado al hacer scroll programático; la utilidad de captura usa `reducedMotion: 'reduce'` para documentar el estado final real.

## 7. Pendientes

- Integración real del envío del formulario cuando existan backend PHP y canales oficiales (sin cambios en esta fase).
- Publicación de correo, mensajería y redes oficiales cuando el propietario los confirme.
- Commit/push y siguientes fases: solo con autorización.
