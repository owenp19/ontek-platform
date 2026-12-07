# SEO_ARCHITECTURE.md - Arquitectura SEO prevista (FASE 2)

## Objetivo
SEO técnico/local/internacional para ONTEK (San Andrés Islas, Providencia, Colombia, internacional). ES principal, EN secundario.

## Estructura técnica
- `public/robots.txt` y `public/sitemap.xml` (actualizar dominio real al desplegar).
- URLs limpias, canonical, HTTPS, mobile-first.
- HTML semántico, metadatos únicos por página, Open Graph/Twitter cards.
- Datos estructurados Schema.org (JSON-LD) solo con datos reales confirmados (Organization, WebSite, Service, ContactPage según aplique).
- `hreflang` para ES/EN cuando existan versiones; `x-default` si aplica.
- Core Web Vitals (LCP/INP/CLS) como requisito.

## Mapa de páginas (SEO)
- `/` (marca/servicios), `/servicios/`, 3 landings de servicio, `/portafolio/`, `/nosotros/`, `/contacto/`, `/cotizacion/`.
- Ver `docs/architecture/PAGE_STRUCTURE.md`.

## Contenido
- Páginas por servicio/intención de búsqueda. Sin keyword stuffing.
- Local: señales geográficas reales (sin inventar NAP/direcciones/reseñas).
- Internacional: contenido adaptado, no traducción literal.

## Gobierno
- No cloaking, no páginas puerta, no promesas de posicionamiento garantizado.
- Validar con Google Search Central / Bing Webmaster cuando el sitio esté público.
