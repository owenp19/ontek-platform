# SECURITY_BASELINE.md - Línea base de seguridad (FASE 2)

## Principios
- Mínimo privilegio, defensa en profundidad, validar en servidor, fallar seguro.
- Nunca exponer secretos ni datos sensibles.

## Arquitectura
- `public/` es el único docroot. `backend/`, `storage/`, `database/`, `docs/`, `.env` quedan fuera.
- `.env` nunca versionado; usar `.env.example` sin credenciales.
- Uploads en `storage/uploads/` (privado), validados por tipo/tamaño/nombre.

## Controles mínimos (fase de implementación)
- Entradas: validar/sanitizar en servidor; límites de tamaño/rate; honeypot en formularios.
- SQL: PDO + consultas preparadas siempre.
- XSS: escapado contextual de salida.
- CSRF: tokens en formularios/acciones con estado.
- Sesiones: cookies HttpOnly/Secure/SameSite, regeneración de ID.
- Contraseñas: `password_hash` (Argon2id/bcrypt según soporte).
- Headers: CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy, HSTS (HTTPS).
- Errores: logs privados (`storage/logs/`), mensajes genéricos al cliente.
- Dependencias: auditar antes de instalar; actualizar; lockfiles.

## Formularios / privacidad
- Mínimo dato necesario, finalidad clara, aviso de tratamiento (Ley 1581/2012, Decreto 1074/2015, SIC). Sin conclusiones legales definitivas.

## Operación
- Backups antes de cambios mayores; plan de rollback.
- No versionar logs, caché, sesiones, uploads, dumps.
