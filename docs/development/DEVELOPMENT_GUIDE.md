# DEVELOPMENT_GUIDE.md — Guía de organización de desarrollo

## Estado
Fase 1: estructura base. Entorno local en configuración avanzada (ver `docs/development/ENVIRONMENT_SETUP.md`).

## Organización
- Frontend fuente en `src/` (styles/scripts/data). Público en `public/`.
- Backend privado en `backend/` (PSR-4 previsto). Entradas HTTP en `public/api/` (futuro).
- BD en `database/` (migraciones versionadas). Sin cambios directos en producción.
- Tests en `tests/`. Docs en `docs/`.

## Convenciones
- HTML semántico, CSS modular con variables, JS ES Modules (`type="module"`).
- PHP: `declare(strict_types=1)` cuando aplique, PSR-4, validación servidor, PDO preparado.
- Nombres descriptivos; funciones pequeñas; sin duplicación.
- Commits atómicos y descriptivos.

## Flujo de trabajo
1. Leer memoria (`docs/PROJECT_CONTEXT.md`, `docs/SESSION_HANDOFF.md`, `docs/CURRENT_STATE.md`).
2. Activar skills mínimas (orquestador). Cargar `super-ahorro-tokens` en tareas de código.
3. Cambio mínimo, probado, documentado.
4. Actualizar memoria si hay decisión/avance.

## Herramientas locales (verificadas)
- PHP 8.4.28 NTS (`C:\php84\php.exe`) con PDO/pdo_mysql/mysqli/gd/curl/openssl/mbstring/intl/fileinfo/sodium/zip.
- Composer 2.11.3 (forzado a PHP 8.4).
- Node v26.14.0 / npm 11.19.1 / pnpm 12.26.0.
- Vite/Prettier/ESLint/Stylelint/html-validate/Playwright instalados (devDependencies).
- PHPUnit/PHPStan/PHP-CS-Fixer instalados (composer dev).

## Comandos útiles
```powershell
# Frontend
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm format
pnpm test

# PHP
php -v
composer validate
composer audit
vendor\bin\phpunit --version
vendor\bin\phpstan --version
vendor\bin\php-cs-fixer --version

# DB (cuando MySQL 8.4 esté instalado; ajustar puerto)
mysql -h 127.0.0.1 -P 3307 -u root -p
```

## Dependencias
- JS: pnpm + Vite (local). No React/Angular/Vue/Bootstrap/Tailwind.
- PHP: Composer (PSR-4). No frameworks innecesarios.
- No instalar dependencias nuevas sin auditoría (`ontek-dependency-auditor`).

## Calidad
- Prettier/ESLint/Stylelint, Playwright, Lighthouse.
- Validar solo lo afectado; evidencia real.
