# SYSTEM_OVERVIEW.md — Visión de arquitectura ONTEK

## Propósito
Plataforma web corporativa y base técnica para servicios/productos digitales de ONTEK (software, web, catálogos/flyers/portafolios, automatización, futuros SaaS).

## Principios
- Nativo primero (HTML/CSS/JS ES Modules, PHP moderno, MySQL 8.4 LTS).
- Separación estricta: `public/` (expuesto) vs `backend/`/`storage/` (privado).
- Simple, seguro, mantenible, escalable sin sobreingeniería.
- Mobile-first, accesible (WCAG 2.2 AA), performante (Core Web Vitals).

## Capas
- **Frontend (src/ -> build/public assets en fase futura):** HTML semántico, CSS modular por tokens/componentes/layout/pages, JS ES Modules por core/components/pages/services/utils.
- **Backend (backend/):** PHP 8.x moderno, Composer PSR-4, controladores delgados, servicios de negocio, repositorios PDO, validadores, middleware (CSRF/auth/rate-limit/headers).
- **Datos (database/):** MySQL 8.4 LTS/InnoDB/utf8mb4, migraciones versionadas, consultas preparadas.
- **Infra:** Hostinger (docroot=`public/`), HTTPS, env vars, logs fuera de public, backups.

## Flujos previstos (futuros)
- Navegador -> `public/` (assets/HTML) -> JS (ES Modules) -> `public/api/` endpoint -> `backend/routes` -> Controller -> Validator -> Service -> Repository (PDO) -> MySQL.
- Uploads: validados en backend, almacenados en `storage/uploads/` (fuera de public), servidos por endpoint controlado.

## Seguridad arquitectónica
- Mínimo privilegio, defensa en profundidad, validar en servidor.
- Secretos en `.env` (fuera de public, no versionado). `.env.example` sin credenciales.
- Sin lógica privada ni datos sensibles en `public/`.

## Estado
Fase 1: estructura base creada. Sin código funcional.
