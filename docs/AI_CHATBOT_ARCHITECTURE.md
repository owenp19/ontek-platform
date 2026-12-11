# AI_CHATBOT_ARCHITECTURE.md — ONTEK AI

## 1. Estado

Asistente virtual **ONTEK AI** implementado localmente y validado. El proveedor de IA
queda **sin configurar** por defecto: la interfaz se muestra como «Configuración
pendiente», no simula respuestas y ofrece el formulario de Contacto. No se realizaron
llamadas reales a ningún proveedor ni se generaron costos.

## 2. Objetivo y principios

- Asistente oficial de ONTEK: comercial, informativo y orientador de servicios.
- Componente **único** compartido por Inicio, Servicios, Portafolio, Nosotros y Contacto.
- Frontend nativo (HTML5, CSS3, JS ES Modules) y backend PHP 8.4 sin frameworks.
- La clave del proveedor vive solo en el servidor; el navegador nunca la recibe.
- Rendimiento primero: cero WebGL con el widget cerrado, una sola escena 3D a la vez.
- Honestidad: sin clientes, precios, plazos, testimonios ni certificaciones inventadas.

## 3. Vista general

```text
Navegador
  └─ src/scripts/core/ai-assistant.js  (widget inyectado una vez)
       ├─ GET  /api/ai/chat.php?status=1     → disponibilidad configurada
       ├─ POST /api/ai/chat.php              → mensaje + historial + contexto
       └─ import() diferido de ai-core-scene.js (solo al abrir y si está configurado)

Servidor (docroot public/)
  └─ public/api/ai/chat.php
       ├─ Dotenv (raíz del proyecto, fuera de public/)
       ├─ Ontek\Ai\AiEndpoint        validación HTTP, mismo origen, JSON, errores
       ├─ Ontek\Ai\ChatService       orquestación, límites, prompt
       ├─ Ontek\Ai\Validator         mensaje, historial y contexto
       ├─ Ontek\Ai\RateLimiter       límite por IP + tope diario global
       ├─ Ontek\Ai\KnowledgeBase     backend/data/knowledge-base.json → system prompt
       ├─ Ontek\Ai\OpenAiCompatibleProvider  cURL HTTPS a /chat/completions
       └─ Ontek\Ai\AiConfig          variables AI_* del entorno
```

## 4. Frontend

### 4.1 Inyección y ciclo de vida

- `initAiAssistant()` se llama desde `src/scripts/pages/{home,servicios,portafolio,contacto,nosotros}.js`.
- Guarda de instancia única (`instance`) e inserción de un solo bloque
  `[data-ai-assistant]` al final de `body`.
- El widget es un **diálogo no modal** (`role="dialog"`, `aria-modal="false"`):
  no bloquea la navegación ni los formularios de la página.
- Abrir: muestra bienvenida contextual, consulta el estado, enfoca el campo y carga
  la escena 3D solo si el asistente está configurado.
- Cerrar: `Escape` o botón de cierre del encabezado; el lanzador se oculta mientras
  el panel está abierto, devuelve el foco al lanzador y destruye la escena 3D
  (`dispose`, canvas eliminado).
- El historial vive **solo en memoria** durante la sesión de la pestaña. «Nueva
  conversación» lo vacía y restaura la bienvenida y las sugerencias.

### 4.2 Contexto por página

`resolvePageKey(pathname)` usa una lista cerrada: `inicio`, `servicios`,
`portafolio`, `nosotros`, `contacto`. Cualquier otra ruta cae en `inicio`.
Cada clave define etiqueta, bienvenida y cuatro sugerencias. El backend vuelve a
validar el contexto con la misma lista (allowlist) antes de construir el prompt.

### 4.3 Estados de interfaz

| Estado | Señal visual | Comportamiento |
|---|---|---|
| Comprobando | Punto neutro | `GET ?status=1`; campo deshabilitado |
| Disponible | Punto verde | Campo y envío habilitados; sugerencias visibles |
| Configuración pendiente | Punto ámbar | Campo deshabilitado; aviso + enlace a Contacto |
| Pensando | Núcleo/indicador animado | Bloquea envío; muestra indicador de procesamiento |
| Respondiendo | Núcleo en respuesta | Respuesta completa con animación suave |
| Con problemas | Punto de alerta | Mensaje genérico seguro y reintento manual |

No hay streaming en v1: `stream:false` en el proveedor. La respuesta llega completa
y el estado «Respondiendo» se sincroniza con la animación; no se simulan tokens.

### 4.4 Avatar 3D «ONTEK Robot»

- Lanzador cerrado: cabeza de robot SVG (sin esferas ni anillos orbitales).
- Al abrir y con el asistente configurado se importa dinámicamente
  `src/scripts/three/ai-core-scene.js` y se monta **un único renderizador**.
- Robot procedural, sin modelos externos ni GLB: cabeza, visor con ojos digitales,
  antena, torso con panel de cristal, brazos articulados con manos, base de soporte
  y partículas ambientales; materiales metálicos/cristalinos con luz cyan/turquesa.
- Estados reales: IDLE (respiración, balanceo, parpadeo), GREETING (saludo con mano),
  LISTENING (cabeza inclinada), THINKING (mano a la cabeza + indicadores), RESPONDING
  (gestos de manos) y ERROR (tono ámbar y ojos entornados). Seguimiento moderado del
  cursor solo en puntero fino.
- `prefers-reduced-motion`: sin animación; fotograma estático del robot.
- Sin WebGL o con renderizador software: fallback SVG del mismo robot (`data-mode="css"`).
- Al cerrar se cancelan frames, se liberan geometrías/materiales y se elimina el canvas.

### 4.5 Rendimiento

- El módulo 3D y Three.js se cargan de forma diferida y solo al abrir el panel.
- Pixel ratio limitado y recuento de partículas reducido en equipos modestos.
- Animación pausada si la pestaña no es visible; se reanuda al volver.
- El widget no crea renderizadores por página ni mantiene WebGL en estado cerrado.
- `prefers-reduced-motion` desactiva animaciones CSS y 3D.

### 4.6 Accesibilidad

- Lanzador con `aria-expanded`, `aria-controls` y etiqueta dinámica.
- Diálogo con título y descripción; `Escape` cierra; foco inicial en el campo.
- Región `role="log"` con `aria-live="polite"` y anuncios adicionales.
- Sugerencias como botones con texto visible; estado con `aria-live`.
- Contraste y objetivos táctiles ≥24 px; panel adaptable a 1440/768/428/375 px.
- Formulario con etiqueta oculta, ayuda de teclado (`Enter` envía, `Shift+Enter`
  salto de línea) y límite de 600 caracteres.

### 4.7 Privacidad en la interfaz

- Aviso visible: «Asistente de IA. Puede cometer errores.».
- Bloque «Privacidad y datos»: informa que los mensajes se envían a un proveedor
  externo, que no se guardan en la web y que no se compartan datos sensibles.
- Enlaces a Contacto; no se recopilan datos innecesarios ni se persiste el historial.

## 5. Backend

### 5.1 Endpoint

- Archivo: `public/api/ai/chat.php`.
- `GET /api/ai/chat.php?status=1` → `{ ok, configured, provider, model }`. No expone
  la clave ni la URL base.
- `POST /api/ai/chat.php` → cuerpo JSON `{ message, history, context }`.
- Respuestas de error: `{ ok:false, code, message }` con mensaje público genérico.
- Solo `GET` (con `status`) y `POST`; el resto responde `405`.

### 5.2 Flujo de una consulta

1. `AiEndpoint` valida método, mismo origen, `Content-Type: application/json` y
   tamaño del cuerpo (máx. 32 768 bytes).
2. `ChatService` comprueba configuración; si falta, responde `503 not_configured`.
3. `Validator` limpia y limita el mensaje (600 caracteres), el historial (máx. 10
   elementos, solo roles `user`/`assistant`) y el contexto (allowlist).
4. `RateLimiter` consume un cupo por IP y el tope diario global.
5. `KnowledgeBase` construye el system prompt con la base JSON y la pista de página.
6. `OpenAiCompatibleProvider` envía los mensajes por cURL HTTPS con timeout.
7. La respuesta se normaliza (`Text::reply`) y se devuelve como JSON.

### 5.3 Proveedor

- Protocolo v1: **OpenAI-compatible** (`POST {AI_BASE_URL}/chat/completions`).
- `AI_PROVIDER` debe ser `openai-compatible`; `AI_BASE_URL` debe ser HTTPS.
- No se siguen redirecciones; se verifica el certificado TLS.
- `temperature` fijo en 0.4, `stream:false`, `max_tokens` desde entorno.
- Si el proveedor devuelve 429 se propaga como límite; otros fallos como error seguro.

### 5.4 Configuración

Variables en `.env` (raíz, fuera de `public/`; `.env.example` sin credenciales):

| Variable | Uso | Valor por defecto |
|---|---|---|
| `AI_PROVIDER` | Protocolo del proveedor | vacío |
| `AI_API_KEY` | Clave privada | vacío |
| `AI_MODEL` | Modelo a usar | vacío |
| `AI_BASE_URL` | Base HTTPS del proveedor | vacío |
| `AI_TIMEOUT` | Timeout de cURL (s) | 20 |
| `AI_MAX_OUTPUT_TOKENS` | Tope de salida | 400 |
| `AI_RATE_LIMIT_MAX` | Solicitudes por ventana | 20 |
| `AI_RATE_LIMIT_WINDOW` | Ventana en segundos | 600 |
| `AI_DAILY_REQUEST_LIMIT` | Tope diario global (0 = sin tope) | 200 |

Sin esas variables el estado es «Configuración pendiente» y no hay llamadas externas.

### 5.5 Despliegue

- Docroot de producción: `public/`.
- `backend/`, `storage/`, `vendor/` y `.env` quedan fuera del docroot.
- `storage/cache/ai-rate/` debe ser escribible por PHP; si no lo es, el servicio
  falla cerrado (`503`) en lugar de omitir el límite.
- `vite preview` sirve `public/api/ai/chat.php` como archivo estático (no ejecuta
  PHP). Para probar el backend: `php -S 127.0.0.1:8090 -t public`.

## 6. Estructura de archivos

```text
backend/app/Ai/AiConfig.php
backend/app/Ai/AiEndpoint.php
backend/app/Ai/AiException.php
backend/app/Ai/ChatService.php
backend/app/Ai/KnowledgeBase.php
backend/app/Ai/OpenAiCompatibleProvider.php
backend/app/Ai/RateLimiter.php
backend/app/Ai/Text.php
backend/app/Ai/Validator.php
backend/data/knowledge-base.json
public/api/ai/chat.php
src/scripts/core/ai-assistant.js
src/scripts/three/ai-core-scene.js
src/styles/components/ai-assistant.css
tests/backend/ai-smoke.php
tests/e2e/ai-assistant.spec.cjs
```

## 7. Límites conocidos

- Sin streaming real ni respuestas token a token.
- Sin persistencia de conversaciones ni panel de administración.
- El rate limit por IP es básico; en producción conviene complementarlo con límites
  del proveedor y monitoreo.
- La protección contra inyección de instrucciones reduce el riesgo, pero no puede
  garantizarse al 100 % en modelos generativos.
- La política formal de tratamiento de datos (Colombia) sigue pendiente de revisión
  legal; la interfaz solo ofrece un aviso informativo.
