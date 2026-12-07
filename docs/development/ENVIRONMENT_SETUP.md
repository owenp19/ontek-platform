# ENVIRONMENT_SETUP.md — Entorno local ONTEK (Windows)

> Actualizado: 2026-12-04 (auditoría final). Desarrollo 100% local. Sin hosting/despliegue remoto.

## Estado real verificado
- OS: Windows x64.
- PHP ONTEK: **8.4.28 NTS (Visual C++ 2022 x64)** `C:\php84\php.exe`; `php.ini`=`C:\php84\php.ini` (backup `php.ini.bak_ontek_20261204`).
- PHP XAMPP (conservado, no usado por ONTEK): `C:\xampp\php\php.exe` 8.2.12 ZTS.
- Composer: **2.11.3** (`C:\composer\composer.bat`, backup `.bak_ontek_20261204`) forzado a `"C:\php84\php.exe"`.
- Node/npm/pnpm: v26.14.0 / 11.19.1 / 12.26.0. Git 2.56.1. VS Code 1.149.0.
- DB: **XAMPP MariaDB 10.4.32** activa (servicio `mysql`, puerto 3306) — intacta. **MySQL 8.4.9 Server NO instalado** (sin servicio `MySQL84`, sin binarios en `C:\Program Files\MySQL\MySQL Server 8.4\`; MSI descargado en `C:\tools\mysql-8.4.9-winx64.msi`, SHA256 verificado).

## PHP 8.4 (OK)
- `extension_dir="C:\php84\ext"`
- Extensiones verificadas: PDO, pdo_mysql, mysqli, gd, curl, openssl, mbstring, intl, fileinfo, sodium, zip (+bcmath,bz2,calendar,exif,ftp,gettext,iconv,ldap,odbc,soap,sockets,xsl, etc.).
- PATH usuario/máquina: `C:\php84` colocado antes de `C:\xampp\php`. Composer fijado explícitamente a C:\php84.

## Composer (OK)
```powershell
composer --version  # 2.11.3, PHP 8.4.28 C:\php84\php.exe
composer diagnose
```

## MySQL 8.4 LTS (PENDIENTE)
- Motivo: puerto 3306 ocupado por XAMPP/MariaDB; instalación 8.4.9 no completada.
- Acción manual requerida (MSI ya descargado): instalar `C:\tools\mysql-8.4.9-winx64.msi` (Server only), puerto **3307**, servicio `MySQL84`, arranque automático, utf8mb4/utf8mb4_0900_ai_ci, contraseña root ingresada por usuario.
- Verificación esperada:
```powershell
"C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" -h 127.0.0.1 -P 3307 -u root -p -e "SELECT VERSION(); SELECT @@port; SELECT @@character_set_server;"
```

## Servidores locales (futuro, no iniciados)
- Frontend: `pnpm dev` / detener Ctrl+C.
- Backend: `php -S 127.0.0.1:8000 -t public` / Ctrl+C.
- DB: servicio `MySQL84` puerto 3307 (cuando esté instalado). XAMPP queda en 3306.
