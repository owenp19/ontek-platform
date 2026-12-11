# AI_CHATBOT_SECURITY.md — Seguridad de ONTEK AI

## 1. Alcance y modelo de amenazas

El asistente recibe texto de visitantes anónimos y lo reenvía a un proveedor externo
de IA. Amenazas consideradas:

| Amenaza | Vector | Mitigación principal |
|---|---|---|
| Exposición de la clave | JS/HTML, repositorio, respuestas | Clave solo en `.env` del servidor y cURL en PHP |
| Inyección de instrucciones | Mensaje o historial del cliente | Prompt con jerarquía, roles filtrados, base como datos |
| XSS | Respuesta del proveedor o eco del mensaje | Renderizado con `textContent`; nunca `innerHTML` |
| Abuso / consumo | Envíos masivos o automatizados | Rate limit por IP + tope diario global |
| SSRF / redirección | URL base manipulada | `AI_BASE_URL` fija por entorno, HTTPS obligatorio, sin redirects |
| Fuga de errores internos | Fallo del proveedor o PHP | Mensajes públicos genéricos; detalle solo en `error_log` |
| Cross-site request | Origen ajeno | Validación de `Origin`/`Sec-Fetch-Site` y `Content-Type` JSON |
| Cuerpo malicioso/grande | JSON enorme o inválido | Límite de 32 KiB, `json_decode` estricto, validación de tipos |
| Datos sensibles | Usuario comparte información | Aviso de privacidad y reglas del prompt; no persistencia |

## 2. Protección de credenciales

- `AI_API_KEY` se lee solo en `AiConfig::fromEnvironment()` desde `$_ENV`, `$_SERVER`
  o `getenv()`; nunca se serializa ni se registra.
- El endpoint de estado devuelve únicamente `provider`, `model` y `configured`.
- `.env` y `.env.*` están en `.gitignore` (excepto `.env.example`).
- `.env.example` no contiene credenciales reales.
- El bundle frontend no incluye `AI_API_KEY`, `Authorization`, `Bearer` ni claves `sk-`.
- `dist/.env` no existe; `public/api/ai/chat.php` no contiene secretos.

## 3. Validación de entrada

- `Validator::message()`: string, UTF-8 válido, sin caracteres de control, no vacío,
  máximo 600 caracteres.
- `Validator::history()`: máximo 10 elementos; solo roles `user` y `assistant`; cada
  contenido se limpia y limita a 1200 caracteres; se descarta cualquier rol `system`,
  `tool` o estructura inválida.
- `Validator::context()`: allowlist de cinco páginas; cualquier otro valor → `inicio`.
- `AiEndpoint::readJsonBody()`: `Content-Type: application/json`, cuerpo ≤ 32 KiB,
  objeto JSON válido; rechaza arrays escalares y JSON malformado.
- `Text::clean()`: normaliza saltos de línea, elimina controles y limita longitud;
  `Text::reply()` limita la respuesta a 4000 caracteres.

## 4. Salida y XSS

- El frontend crea los nodos con `document.createElement` y asigna `textContent`.
- Las respuestas del proveedor se muestran como texto plano; etiquetas HTML, scripts,
  imágenes con `onerror` y markdown se visualizan literalmente.
- El servidor valida UTF-8 y sustituye bytes inválidos al serializar
  (`JSON_INVALID_UTF8_SUBSTITUTE`).
- Prueba E2E: una respuesta hostil `<img src=x onerror=...>` y `<script>` no crea
  nodos ejecutables ni dispara diálogos.

## 5. Control de abuso y consumo

- `RateLimiter` usa archivos JSON con `flock` en `storage/cache/ai-rate/` (fuera de
  `public/`).
- Límite por IP: `AI_RATE_LIMIT_MAX` solicitudes por `AI_RATE_LIMIT_WINDOW` segundos
  (por defecto 20 cada 600 s).
- Tope diario global: `AI_DAILY_REQUEST_LIMIT` (por defecto 200; `0` lo desactiva).
- Al superar el límite: `429` con `Retry-After` cuando aplica.
- Si el directorio no es escribible o no se puede bloquear: `503` (falla cerrado).
- El cliente muestra mensajes seguros y no reintenta automáticamente.

## 6. Endurecimiento HTTP

`AiEndpoint` responde con:

- `Content-Type: application/json; charset=UTF-8`
- `Cache-Control: no-store, max-age=0`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: no-referrer`
- `X-Robots-Tag: noindex`
- `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`
- `Allow: GET, POST` en `405`

Validaciones adicionales:

- `Origin` (si existe) debe coincidir con `HTTP_HOST`.
- `Sec-Fetch-Site` solo admite `same-origin` o `none`.
- Métodos distintos de `GET`/`POST` → `405`.
- Errores internos: mensaje genérico al cliente y `error_log` sin datos sensibles.

## 7. Llamada al proveedor

- Solo HTTPS; `CURLOPT_SSL_VERIFYPEER` y `VERIFYHOST` activos.
- `CURLOPT_PROTOCOLS = CURLPROTO_HTTPS`.
- Sin `CURLOPT_FOLLOWLOCATION`; máximo de redirecciones 0.
- `CURLOPT_CONNECTTIMEOUT` y `CURLOPT_TIMEOUT` acotados por `AI_TIMEOUT` (5–45 s).
- `max_tokens` acotado por `AI_MAX_OUTPUT_TOKENS` (64–1200).
- La URL base y el modelo provienen del entorno, no del cliente.
- La respuesta se valida estructuralmente antes de extraer `choices[0].message.content`.

## 8. Privacidad

- El historial no se persiste: vive en memoria de la pestaña y se descarta al recargar.
- No se usan cookies, `localStorage` ni base de datos para la conversación.
- La interfaz informa que se conversa con una IA y que los mensajes se envían a un
  proveedor externo; no promete privacidad total.
- No se solicitan contraseñas, datos financieros ni datos innecesarios.
- La política formal de tratamiento de datos para Colombia (Ley 1581 de 2012 y
  Decreto 1074 de 2015) queda pendiente de revisión legal; el aviso actual es
  informativo y enlaza a Contacto.

## 9. Pruebas de seguridad ejecutadas

- `php tests/backend/ai-smoke.php`: 15 comprobaciones (prompt, allowlist, roles,
  longitud, normalización, configuración HTTPS/proveedor, rate limit).
- `php -l` sobre las 9 clases y el endpoint: sin errores de sintaxis.
- Pruebas HTTP locales con `php -S`:
  - `GET ?status=1` → `200 {configured:false}` sin clave.
  - `GET` sin `status` → `405`.
  - `POST` con `Content-Type` incorrecto → `415`.
  - `POST` con JSON inválido → `400`.
  - `POST` con `Origin` cruzado → `403`.
  - `POST` válido sin configuración → `503 not_configured`.
- E2E con proveedor simulado: errores 502/429, XSS en respuesta, ausencia de
  credenciales en `dist`, estado pendiente sin llamadas y accesibilidad.

## 10. Riesgos residuales

- La inyección de instrucciones en modelos generativos no se elimina por completo;
  se reduce con jerarquía de prompt, filtrado de roles y límites de contenido.
- El proveedor externo puede registrar las peticiones según su propia política.
- El rate limit por IP puede verse afectado por NAT/proxies; conviene complementarlo
  con límites del proveedor y monitoreo de consumo.
- Falta una política de privacidad formal y un procedimiento de atención de derechos
  de titulares antes de un despliegue público.
