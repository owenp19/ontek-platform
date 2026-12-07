# HOSTINGER_DEPLOYMENT.md — Arquitectura de despliegue (prevista)

## Modelo
- Hosting: Hostinger (compartido o VPS según necesidad real). Decisión final según carga/costos.
- **Document root:** apuntar a `public/` (nunca a la raíz del repo).

## Requisitos
- PHP versión compatible con código moderno (confirmar en panel; objetivo 8.x estable soportado por Hostinger).
- MySQL 8.x / MariaDB compatible; charset `utf8mb4`.
- HTTPS/SSL activo (Let's Encrypt vía hPanel o equivalente).
- Node solo para build local/CI si se usa Vite; no requerido en runtime compartido.

## Estructura en servidor (concepto)
- `public/` -> document root público.
- `backend/`, `storage/`, `database/`, `src/`, `docs/` -> fuera del document root o protegidos.
- `.env` en servidor (fuera de public), permisos restringidos.

## Despliegue seguro
1. Backup de archivos y BD.
2. Subir artefactos mínimos (sin `.git`, `.env`, tests, docs sensibles, node_modules, vendor dev innecesario).
3. Configurar env vars y permisos (`storage/` escribible por PHP; resto lectura).
4. Ejecutar migraciones en ventana controlada.
5. Verificar HTTP/HTTPS, formularios, logs, headers.
6. Rollback: restaurar backup previo.

## DNS / SSL
- Configurar A/AAAA/CNAME según dominio real.
- Forzar HTTPS y HSTS cuando esté estable.

## Pendientes
- Dominio real, credenciales de panel (nunca en repo), y elección shared vs VPS.
