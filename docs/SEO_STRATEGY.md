# SEO_STRATEGY.md - Estrategia SEO base (FASE 2)

## Objetivo
Posicionar ONTEK en San Andrés Islas, Providencia, Colombia y mercados internacionales (ES principal, EN secundario) con SEO técnico y contenido útil.

## Pilares
- **Técnico:** crawlable, indexable, sitemap.xml, robots.txt, canonical, HTTPS, mobile-first, Core Web Vitals, datos estructurados JSON-LD (solo datos reales confirmados).
- **On-page:** titles/descriptions únicos, H1 único, jerarquía Hn, contenido original por intención, enlaces internos, imágenes optimizadas (alt, dimensiones).
- **Local:** NAP consistente solo con datos reales confirmados; señales locales San Andrés/Providencia/Colombia; Google Business Profile cuando exista (no inventar).
- **Internacional:** `hreflang` ES/EN/x-default cuando aplique; contenido adaptado (no traducción literal).

## Arquitectura
- Ver `docs/seo/SEO_ARCHITECTURE.md` y `docs/architecture/PAGE_STRUCTURE.md`.

## Restricciones
- No keyword stuffing, cloaking, contenido duplicado, doorway pages, reseñas/direcciones inventadas.
- No prometer posiciones garantizadas.

## Internacionalización y hreflang (2026-12-15)
- El sitio usa i18n nativo en la misma URL con español de Colombia (`es-CO`, predeterminado y fuente), kriol de San Andrés (`icr`, opción secundaria traducible) e inglés (`en`). No se declaran etiquetas `hreflang` mientras no existan URLs localizadas compatibles con Google; en particular no se usarán valores no admitidos para kriol. Ver `docs/INTERNATIONALIZATION.md`.
- Títulos, descripciones, Open Graph, Twitter y JSON-LD se localizan; los precios COP no se alteran.

## Pendientes
- Dominio/URLs reales, datos de negocio confirmados, keywords validadas con datos.
