# PHASE_AI_ASSISTANT_REPORT.md — Informe de fase ONTEK AI

## 1. Resumen

Se implementó **ONTEK AI**, un asistente virtual conversacional con identidad 3D
propia, integrado en Inicio, Servicios, Portafolio, Nosotros y Contacto, con backend
PHP seguro y proveedor de IA configurable por entorno.

Estado: **implementado y validado localmente**. El proveedor queda **sin configurar**
(no hay credenciales en el repositorio); la interfaz muestra «Configuración pendiente»
y deriva a Contacto, sin simular respuestas. No se ejecutaron llamadas reales ni se
generaron costos.

## 2. Experiencia implementada

- Lanzador flotante inferior derecho con núcleo CSS animado (sin WebGL cerrado).
- Panel elegante con identidad ONTEK AI, estado de disponibilidad real, bienvenida
  contextual, historial de sesión, sugerencias, campo de escritura, envío, indicador
  de procesamiento, nueva conversación, cierre y acceso a Contacto.
- Sugerencias iniciales de Inicio exactas:
  - «¿Qué servicios ofrece ONTEK?»
  - «Necesito una página web»
  - «Quiero desarrollar un software»
  - «¿Cómo solicito una cotización?»
- Sugerencias específicas por página y bienvenida adaptada al contexto.
- Diálogo no modal accesible: `Escape` cierra, foco al campo y retorno al lanzador.
- Escritorio: ventana flotante lateral; móvil: panel inferior adaptado al teclado.
- Aviso de IA y bloque de privacidad con enlace a Contacto.
- Sin persistencia: el historial vive solo en memoria de la pestaña.

## 3. Núcleo 3D

- Escena procedural «Intelligent Digital Core»: caparazón icosaédrico, wireframe,
  núcleo mint, halo, dos anillos orbitales y partículas, con iluminación ambiental.
- Estados IDLE, LISTENING, THINKING, RESPONDING y ERROR con transiciones suaves.
- Carga diferida al abrir; **un único renderizador**; `dispose` al cerrar (cero WebGL
  con el widget cerrado). No se modificaron las escenas de los Hero.
- Pixel ratio limitado, partículas reducidas, pausa con pestaña oculta y
  `prefers-reduced-motion`. Fallback CSS/SVG si WebGL no está disponible.

## 4. Backend y proveedor

- Endpoint REST: `public/api/ai/chat.php`.
- Arquitectura desacoplada en `backend/app/Ai/`: `AiEndpoint`, `ChatService`,
  `Validator`, `RateLimiter`, `KnowledgeBase`, `OpenAiCompatibleProvider`, `Text`,
  `AiConfig`, `AiException`.
- Proveedor v1 compatible con protocolo OpenAI (`/chat/completions`), HTTPS
  obligatorio, sin redirecciones, timeouts y `max_tokens` acotados.
- La clave y la URL del proveedor viven solo en el servidor (`.env` fuera de `public/`).
- Rate limit por IP en archivos + tope diario global; fallo cerrado si no se puede
  escribir el almacenamiento.
- Errores públicos genéricos; detalle interno solo en `error_log`.
- Autoload PSR-4 `Ontek\` → `backend/app/` añadido a `composer.json` y regenerado con
  `composer dump-autoload`.

## 5. Base de conocimiento

`backend/data/knowledge-base.json` con identidad, cuatro servicios, proceso comercial,
cotización, tipos de proyecto, FAQ verificadas, contacto, portafolio (demostraciones
conceptuales) y guardrails. Se inyecta como datos en el system prompt; el modelo no
puede inventar clientes, precios, plazos, testimonios ni certificaciones. Detalle en
`docs/AI_CHATBOT_KNOWLEDGE_BASE.md`.

## 6. Seguridad

Controles principales: validación y límites de entrada, roles de historial filtrados,
contexto en allowlist, renderizado con `textContent` (sin XSS), mismo origen,
`Content-Type` JSON, cuerpo máximo, rate limiting, HTTPS/TLS, timeouts, cabeceras
seguras y protección de credenciales. Detalle y riesgos residuales en
`docs/AI_CHATBOT_SECURITY.md`.

## 7. Configuración pendiente

Para habilitar respuestas reales, el propietario debe definir en `.env` (nunca en Git):

```dotenv
AI_PROVIDER=openai-compatible
AI_API_KEY=<clave real>
AI_MODEL=<modelo>
AI_BASE_URL=https://<proveedor>/v1
AI_TIMEOUT=20
AI_MAX_OUTPUT_TOKENS=400
AI_RATE_LIMIT_MAX=20
AI_RATE_LIMIT_WINDOW=600
AI_DAILY_REQUEST_LIMIT=200
```

Requisitos de despliegue:

- Docroot en `public/`; `backend/`, `storage/`, `vendor/` y `.env` fuera del docroot.
- PHP 8.4 con `curl`, `mbstring`, `json` y `openssl` (verificados localmente).
- `storage/cache/ai-rate/` escribible por PHP.
- HTTPS en el dominio.
- `vite preview` no ejecuta PHP; para pruebas locales usar
  `php -S 127.0.0.1:8090 -t public`.

## 8. Validación ejecutada (evidencia real)

- `php -l` sobre 9 clases y el endpoint: sin errores.
- `php tests/backend/ai-smoke.php`: **15 comprobaciones OK** (prompt, allowlist de
  contexto, filtrado de roles, longitud, normalización, configuración HTTPS/proveedor
  y rate limit).
- Pruebas HTTP con `php -S`:
  - `GET ?status=1` → `200` con `configured:false`.
  - `GET` sin `status` → `405`; `Content-Type` incorrecto → `415`; JSON inválido → `400`.
  - `Origin` cruzado → `403`; `POST` válido sin configuración → `503`.
- `pnpm run lint` → OK (ESLint + Stylelint + html-validate).
- `pnpm run build` → OK (32 módulos; `ai-core-scene` 4.22 kB / 1.94 kB gzip;
  `dist/api/ai/chat.php` copiado).
- `pnpm exec playwright test tests/e2e/ai-assistant.spec.cjs` → **7/7**.
- `pnpm run test:e2e` → **49/49** (7 AI + 42 previas).
- Cobertura E2E del asistente: widget único en cinco páginas y foco; conversación,
  memoria de sesión y contexto; estado pendiente sin simulación; errores 502/429 y
  respuesta hostil como texto; ausencia de credenciales en el bundle; responsive
  1440/768/428/375 + axe WCAG 2.2 AA + reduced motion; carga diferida del núcleo 3D
  y liberación al cerrar.
- Capturas con GPU real en `docs/assets/phase-ai-assistant/` (panel de escritorio,
  conversación, móvil y estado pendiente).

## 9. Costos y límites configurables

No se realizaron llamadas reales; el costo actual es **0**. Cuando se configure un
proveedor, el consumo queda acotado por:

- `AI_MAX_OUTPUT_TOKENS` (400 por defecto; rango 64–1200) por respuesta.
- `AI_RATE_LIMIT_MAX` (20) por `AI_RATE_LIMIT_WINDOW` (600 s) e IP.
- `AI_DAILY_REQUEST_LIMIT` (200) global diario; `0` desactiva el tope.
- `AI_TIMEOUT` (20 s; rango 5–45) para evitar llamadas colgadas.
- Historial máximo de 10 elementos y mensajes de 600 caracteres.

El costo real dependerá de la tarifa del proveedor elegido (por token de entrada y
salida). Conviene revisar su panel de consumo y ajustar los topes antes de publicar.

## 10. Archivos creados/modificados

**Frontend**

- `src/scripts/core/ai-assistant.js`
- `src/scripts/three/ai-core-scene.js`
- `src/styles/components/ai-assistant.css`
- `src/styles/main.css`
- `src/scripts/pages/home.js`, `servicios.js`, `portafolio.js`, `contacto.js`, `nosotros.js`

**Backend**

- `public/api/ai/chat.php`
- `backend/app/Ai/*.php` (9 clases)
- `backend/data/knowledge-base.json`
- `composer.json` (autoload PSR-4)
- `.env.example` (variables `AI_*`)

**Pruebas y documentación**

- `tests/backend/ai-smoke.php`
- `tests/e2e/ai-assistant.spec.cjs`
- `tests/visual/capture-ai-assistant.cjs`
- `docs/AI_CHATBOT_ARCHITECTURE.md`
- `docs/AI_CHATBOT_KNOWLEDGE_BASE.md`
- `docs/AI_CHATBOT_SECURITY.md`
- `docs/PHASE_AI_ASSISTANT_REPORT.md`
- `docs/CURRENT_STATE.md`, `docs/SESSION_HANDOFF.md`, `docs/CHANGELOG.md`,
  `docs/DECISIONS.md` (D-021)

## 11. Limitaciones y pendientes

- Sin streaming token a token (v1 usa respuesta completa).
- Sin persistencia ni panel de administración.
- Política formal de tratamiento de datos (Colombia) pendiente de revisión legal.
- Sin despliegue, DNS, Hostinger, MySQL ni commit (por instrucción).
- La inyección de instrucciones se mitiga, no se garantiza al 100 % en modelos
  generativos.

## 12. Siguiente paso

Esperar autorización del propietario para: configurar un proveedor real, revisar la
política de privacidad, commit/push y despliegue. No se realizó ninguna acción fuera
del entorno local.
