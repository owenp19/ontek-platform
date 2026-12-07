# SECURITY_POLICY.md - Política de seguridad base (FASE 2)

## Principios
- Mínimo privilegio, defensa en profundidad, validar en servidor, fallar seguro.
- Nunca exponer secretos; nunca registrar datos sensibles.

## Aplicación (fase implementación)
- **Entrada:** validar/sanitizar en servidor; límites de tamaño/rate; honeypot anti-spam.
- **Salida:** escapado contextual (HTML/attr/JS/URL) para prevenir XSS.
- **SQL:** PDO + prepared statements siempre. Sin concatenación.
- **Auth/sesión:** cookies HttpOnly/Secure/SameSite, regeneración de sesión, `password_hash` (Argon2id/bcrypt según soporte).
- **CSRF:** tokens en formularios/acciones con estado.
- **Archivos:** lista blanca tipo/tamaño, nombre seguro, almacenamiento en `storage/uploads/` (fuera de webroot).
- **Headers:** CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy, HSTS (en HTTPS).
- **Dependencias:** auditar antes de instalar (`pnpm audit`, `composer audit`); mantener actualizadas.
- **Datos/privacidad:** mínimo necesario, aviso de tratamiento, retención definida, respaldo/restauración. Ley 1581/2012/Decreto 1074/2015 (Colombia) - sin conclusiones legales definitivas.

## Prohibido
- Secretos en repo/memoria/logs. Credenciales en código. SQL concatenado con input. Stack traces al cliente.
