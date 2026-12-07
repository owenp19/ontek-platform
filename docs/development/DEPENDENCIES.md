# DEPENDENCIES.md — Dependencias ONTEK

> Actualizado: 2026-12-04. Solo herramientas locales verificadas/instaladas.

## Frontend (pnpm, devDependencies)
| Paquete | Versión instalada | Función |
|---|---:|---|
| vite | 8.4.1 | Servidor dev y build frontend |
| prettier | 3.10.2 | Formato de código |
| eslint | 10.16.0 | Lint JavaScript |
| @eslint/js | 10.0.1 | Reglas base ESLint |
| globals | 17.15.0 | Globals para ESLint |
| eslint-config-prettier | 10.1.9 | Desactiva reglas ESLint conflictivas con Prettier |
| stylelint | 18.2.0 | Lint CSS |
| stylelint-config-standard | 41.1.0 | Reglas estándar Stylelint |
| html-validate | 11.25.0 | Validación HTML |
| @playwright/test | 1.65.2 | Pruebas E2E navegador |
| @axe-core/playwright | 4.14.1 | Auditoría accesibilidad en Playwright |

- Instalado con: `pnpm add -D ...` (lockfile: `pnpm-lock.yaml`).
- Auditoría: `pnpm audit` → sin vulnerabilidades conocidas (verificado).

## Backend PHP (Composer)
### require
| Paquete | Versión | Función |
|---|---:|---|
| vlucas/phpdotenv | ^5.8 (v5.8.1) | Carga variables `.env` |

### require-dev
| Paquete | Versión | Función |
|---|---:|---|
| phpunit/phpunit | ^13.5 | Pruebas unitarias PHP |
| phpstan/phpstan | ^2.4 | Análisis estático PHP |
| friendsofphp/php-cs-fixer | ^3.95 | Estilo/formato PHP |

- Auditoría: `composer audit` → sin advisories (verificado).
- Validación: `composer validate` OK.

## Extensiones VS Code (instaladas/verificadas)
- esbenp.prettier-vscode
- dbaeumer.vscode-eslint
- stylelint.vscode-stylelint
- bmewburn.vscode-intelephense-client
- editorconfig.editorconfig
- mtxr.sqltools
- mtxr.sqltools-driver-mysql
- ms-playwright.playwright
- redhat.vscode-yaml

## Notas
- No se instalaron frameworks frontend (React/Angular/Vue/Bootstrap/Tailwind).
- No se instaló Docker ni servidores duplicados.
- MySQL 8.4.9 MSI descargado (SHA256 verificado) pendiente de instalación manual por conflicto de puerto 3306 con XAMPP.
