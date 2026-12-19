# INTERNATIONALIZATION.md - Internacionalización de ONTEK

> Estado: implementación local del 2026-12-15. La traducción inicial al kriol está pendiente de revisión por un hablante nativo raizal competente. No se considera validada hasta contar con esa revisión.

## Idiomas

| Código | Idioma | Papel | Estado de revisión |
|---|---|---|---|
| `es-CO` | Español de Colombia | Idioma original y predeterminado de la interfaz en la primera visita, fuente de los textos y respaldo cuando falta una traducción | Revisado (fuente) |
| `icr` | Kriol de San Andrés (ISO 639-3) | Opción secundaria traducible del selector | Traducción inicial pendiente de revisión nativa raizal |
| `en` | Inglés | Opción del selector | Revisado |

- El sitio no usa detección automática del navegador ni activa kriol por defecto: la primera visita utiliza español de Colombia (`es-CO`) y solo una elección voluntaria cambia el idioma. El orden del selector es `es-CO`, `icr`, `en`.
- El kriol no se trata como inglés convencional ni se traduce palabra por palabra. Se usan formulaciones sencillas y, cuando una expresión no es segura, el respaldo en español evita inventar información.
- Los valores numéricos y monetarios en COP no se traducen ni se reformatean por idioma: `formatCop` en `src/data/services.js` siempre formatea con `es-CO`. Los textos traducidos conservan las cifras, porcentajes y marcadores de interpolación.

## Arquitectura

- `src/i18n/config.js`: constantes `STORAGE_KEY = 'ontek.locale'`, `DEFAULT_LOCALE = 'es-CO'`, lista de locales ordenada (`es-CO`, `icr`, `en`), etiquetas visibles, `htmlLang`, `ogLocale` y estado de revisión.
- `src/i18n/seo.js`: títulos, descripciones y metadatos sociales de origen en español para las cinco páginas; `resolvePageKey` identifica la página actual.
- `src/i18n/locales/en.json` e `icr.json`: diccionarios planos con clave = texto fuente normalizado en español y valor = traducción. El español es el diccionario canónico implícito (clave y valor coinciden).
- `src/i18n/index.js`: motor único de i18n. Expone `initI18n()`, `setLocale()`, `getLocale()`, `getLocaleMeta()`, `t()` y `hasTranslation()`. `t()` normaliza espacios, traduce marcadores `{nombre}` y cae al texto fuente en español cuando falta una traducción.
- `src/i18n/index.js` inyecta además el botón de engranaje del header y el `<dialog>` accesible de **Configuración** (título, etiqueta, descripción, selector de idioma con español, kriol e inglés, y aviso de revisión de kriol). El selector aplica el cambio de inmediato sin recargar y guarda la preferencia. En móvil este diálogo se presenta como bottom sheet.

## Comportamiento en el navegador

1. `initI18n()` se ejecuta en los cinco entrypoints de página antes de los módulos de UI.
2. Lee `localStorage['ontek.locale']`; si no existe o no es válido, usa `es-CO`. La preferencia resuelta se persiste.
3. Ajusta `document.documentElement.lang` (`es-CO`, `icr`, `en`), `dir="ltr"` y `data-locale`.
4. Localiza el DOM estático (nodos de texto y atributos `aria-label`, `placeholder`, `title`, `alt`) y actualiza `document.title`, description, Open Graph, Twitter y JSON-LD (`inLanguage` incluido). El JSON-LD se guarda en su forma original y se vuelve a localizar desde ahí en cada cambio.
5. `setLocale()` aplica el cambio, persiste en `localStorage` y emite el evento `ontek:localechange` para que los componentes dinámicos se vuelvan a renderizar.
6. Los módulos dinámicos consumen `t()` y escuchan `ontek:localechange`:
   - `header.js`: etiqueta accesible del botón del menú de escritorio, etiqueta de sección actual de la barra superior móvil y textos de la navegación inferior (Inicio, Servicios, Portafolio, Nosotros, Contacto y «Navegación inferior»).
   - `scene-preloader.js`: texto de carga y error de la escena 3D.
   - `servicios.js`: catálogo, filtros, cuenta de resultados, paquetes, condiciones y diálogo de detalles.
   - `contacto.js`: grupos/opciones de servicios y paquetes, validaciones, estados del formulario y panel de selección precargada.
   - `portafolio.js`: estado de filtros y ficha del proyecto en el diálogo.
   - `ai-assistant.js`: textos del widget, bienvenida y sugerencias por página, estados, errores, mensajes pendientes y anuncios accesibles.

## SEO y metadatos

- Los títulos, descripciones, Open Graph y Twitter se actualizan en cada cambio de idioma desde `src/i18n/seo.js` usando los diccionarios.
- `og:locale` usa `icr_CO`, `es_CO` o `en_US` según corresponda.
- El atributo `lang` estático inicial de las páginas es `es-CO` para el HTML fuente en español; al cargar la aplicación se establece el idioma activo (`es-CO` por defecto, o la preferencia guardada).
- No se agregan etiquetas `hreflang`: el sitio sirve todas las variantes desde la misma URL y no se deben declarar valores o alternativas no compatibles con Google mientras no existan URLs localizadas o estrategia de indexación aprobada.

## Kriol de San Andrés

- La traducción al kriol es una preparación inicial y debe revisarse con un hablante nativo raizal competente.
- Mientras la revisión esté pendiente, el aviso se muestra en Configuración cuando el idioma activo es kriol.
- Ante una cadena sin traducción en kriol (o en inglés), el motor conserva el texto en español como respaldo; nunca muestra una clave vacía ni altera cifras.
- Se recomienda que la revisión nativa valide ortografía, naturalidad, términos técnicos y consistencia de marca antes de publicar el cambio de idioma en producción.

## Referencias y pruebas

- Pruebas E2E específicas: `tests/e2e/i18n.spec.cjs` (primera visita en español `es-CO`, orden del selector, cambio inmediato a kriol e inglés, persistencia tras recarga, `lang`, títulos/metadatos en las cinco páginas, precios COP invariantes, aviso de revisión de kriol, Configuración como bottom sheet accesible sin desbordes en móvil, cobertura y marcadores de diccionarios).
- Pruebas existentes en español: `tests/e2e/locale-fixture.cjs` fija `ontek.locale = 'es-CO'` antes de cargar cada página para aislar los tests de preferencias previas.
- Pruebas backend: `tests/backend/ai-smoke.php` valida las reglas de idioma del prompt (`es-CO`, `en`, `icr`) y la lista permitida de locales del endpoint.
- El endpoint de chat acepta `locale` en el cuerpo JSON con lista permitida `icr`, `es-CO`, `en`; cualquier valor ausente o desconocido cae en `es-CO`. La base de conocimiento sigue en español y el prompt indica responder en el idioma del visitante sin alterar precios, alcances ni condiciones.
