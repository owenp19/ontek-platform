# Despliegue ONTEK — Hostinger (SSH)

## Estado verificado (2026-12-10)
- Conexión SSH: OK (autenticación por clave, sin contraseña en repo). Puerto 65002.
- Docroot real verificado: `domains/ethical-violet-gnat-35.hostingersite.com/public_html` (contiene build de ONTEK). **No adivinar rutas.**
- Backups remotos: `backups/ontek/` (fuera de public_html), con permiso de escritura.
- Servidor: PHP 8.2.36 (cli), extensiones detectadas: curl, fileinfo, json, mbstring, openssl, pdo_mysql. `tar` y `rsync` disponibles en servidor; Windows local usa `tar` y OpenSSH (`ssh`/`scp`).

## Config local (NO commitear)
1. Copiar `.deploy.local.ps1.example` a `.deploy.local.ps1`.
2. Completar valores reales (host/puerto/usuario/ruta SSH key/ruta remota). `.deploy.local.ps1` está ignorado por git.
3. Nunca guardar contraseñas, llaves privadas ni tokens en el repo.

## Comandos
- `pnpm run deploy:check` — lint + build + Playwright (falla rápido). Usar `-SkipE2E` solo para diagnóstico local explícito.
- `pnpm run deploy:hostinger` — ejecuta checks, verifica docroot remoto, crea backup remoto, empaqueta `dist/` y sube por SSH/SCP (sin `--delete`). Usa `-DryRun` para verificación sin modificar producción.
- `pnpm run deploy:rollback` — lista backups o restaura uno explícito (`-BackupFile ...`). Hace backup previo antes de restaurar.

## Qué se despliega
- Solo artefactos de `dist/` al `public_html` verificado. No se suben `node_modules`, `.git`, `.env`, `src`, `tests`, docs internas.
- No elimina archivos remotos automáticamente (no `rsync --delete`).
- Backend/API: el endpoint `public/api/ai/chat.php` espera `vendor/`, `backend/` y `.env` fuera del docroot público; el despliegue actual publica el frontend/`dist` (incluye `dist/api/ai/chat.php`). Para habilitar IA en producción se requiere configuración PHP/Composer/.env en servidor (acción separada, con autorización).

## Regla operativa
Antes de desplegar: lint, build, E2E verdes, revisar diff/secretos, backup, deploy, verificación en producción. Si falla una prueba, detener.
