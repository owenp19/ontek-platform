# SERVICES_PRICING.md — Catálogo y precios de servicios ONTEK

> Fuente canónica de la oferta comercial vigente (2026-12-15). Los datos operativos viven en `src/data/services.js`; no duplicar precios en HTML, estilos ni base de conocimiento.
> Moneda: pesos colombianos (COP). Los valores corresponden al alcance base de cada servicio. Las páginas, secciones, piezas o funcionalidades adicionales se cotizan por separado.

## Condiciones comerciales publicadas

- Los precios publicados corresponden al alcance base acordado para cada servicio.
- Cada servicio incluye 2 rondas de ajustes. Los cambios adicionales se cotizan por separado.
- El cliente proporciona la información comercial, textos y fotografías necesarios.
- La impresión de piezas físicas no está incluida.
- Dominio, hosting y licencias se cotizan por separado cuando el proyecto lo requiera.
- Los proyectos de software requieren un análisis previo para definir alcance y viabilidad.
- Los tiempos de entrega se acuerdan según el alcance de cada proyecto.
- La flexibilidad de páginas, secciones y piezas se define en el alcance contratado; no implica trabajo ilimitado.
- La condición tributaria aplicable debe verificarse antes de publicar precios definitivos o desplegar. No se publican impuestos, promociones ni garantías no confirmadas.

## Diseño gráfico

| ID | Servicio | Precio base (COP) | Tipo | Pago |
|---|---|---:|---|---|
| `flyer` | Flyer digital | 90.000 | Precio base | Pago único |
| `tarjeta` | Tarjeta de presentación | 80.000 | Precio base | Pago único |
| `afiche` | Afiche digital | 100.000 | Precio base | Pago único |
| `pendon` | Pendón o banner | 120.000 | Precio base | Pago único |
| `logotipo` | Logotipo | 450.000 | Precio base | Pago único |
| `identidad-basica` | Identidad visual básica | 790.000 | Desde | Pago único |
| `identidad-completa` | Identidad corporativa completa | 1.500.000 | Desde | Pago único |

## Portafolios y PDF

| ID | Servicio | Precio base (COP) | Tipo | Pago |
|---|---|---:|---|---|
| `brochure` | Brochure digital PDF | 260.000 | Desde | Pago único |
| `portafolio-servicios` | Portafolio de servicios PDF | 420.000 | Desde | Pago único |
| `catalogo-productos` | Catálogo de productos PDF | 590.000 | Desde | Pago único |
| `portafolio-interactivo` | Portafolio PDF con enlaces interactivos | 550.000 | Desde | Pago único |
| `menu-carta` | Menú o carta digital PDF | 280.000 | Desde | Pago único |
| `pagina-adicional-pdf` | Página adicional estándar (adicional) | 40.000 | Desde | Pago único |

## Diseño web

| ID | Servicio | Precio base (COP) | Tipo | Pago |
|---|---|---:|---|---|
| `sitio-basico` | Sitio web básico informativo | 750.000 | Desde | Pago único |
| `landing` | Landing page | 950.000 | Desde | Pago único |
| `corporativo` | Sitio web corporativo informativo | 1.500.000 | Desde | Pago único |
| `rediseno-web` | Rediseño de sitio web | 850.000 | Desde | Pago único |
| `mantenimiento-web` | Mantenimiento web básico | 150.000 | Desde | Mensual |

### Sitio web básico informativo

- **Público objetivo:** emprendedores, profesionales y pequeños negocios.
- **Alcance base:** presentación del negocio, información de la empresa, servicios, galería de fotos, contacto, enlace de WhatsApp, diseño responsive y SEO básico.
- **No incluye:** comercio electrónico, carrito de compras, pasarelas de pago, reservas complejas, plataformas empresariales ni chatbots comerciales con IA.
- **Aparte:** dominio, hosting y licencias se cotizan por separado.

## Desarrollo de software

| ID | Servicio | Precio base (COP) | Tipo | Pago |
|---|---|---:|---|---|
| `automatizacion` | Automatización básica | 850.000 | Desde | Pago único |
| `sistema-admin` | Sistema administrativo básico | 3.500.000 | Desde | Pago único |
| `software-medida` | Software personalizado | 5.500.000 | Desde | Pago único |
| `app-movil` | Aplicación móvil básica | 7.500.000 | Desde | Pago único |

## Servicios retirados de la oferta comercial

Estos servicios ya no se ofrecen ni se muestran en el catálogo, formularios o base de conocimiento (ONTEK AI responde con cortesía que no forman parte de la oferta actual):

- Catálogo web interactivo.
- Tiendas virtuales.
- Comercio electrónico.
- Plataformas web empresariales.
- Desarrollo de chatbots con IA.
- Diseño de piezas para redes sociales.
- Paquetes de contenido para redes sociales.

Se conservan el asistente ONTEK AI (chatbot y robot) y los proyectos/demostraciones históricas del portafolio.

## Implementación

- **Datos centralizados:** `src/data/services.js` (`SERVICES`, `SERVICE_CATEGORIES`, `PACKAGES`, `COMMERCIAL_CONDITIONS`, `NOT_OFFERED_SERVICES` y helpers de cálculo/formato).
- **Catálogo:** `pages/servicios/index.html` + `src/scripts/pages/servicios.js`; filtros por categoría, tarjetas con precio base, diálogo de detalles y CTA de cotización.
- **Cotización:** los enlaces llevan a `/pages/contacto/?servicio=<id>#formulario-contacto` o `/pages/contacto/?paquete=<id>&personalizar=1#formulario-contacto`; `src/scripts/pages/contacto.js` precarga la selección, muestra el precio de referencia y conserva las validaciones.
- **ONTEK AI:** `backend/data/knowledge-base.json` contiene catálogo, paquetes, condiciones y respuesta sobre servicios retirados; `backend/app/Ai/KnowledgeBase.php` permite usar los precios de referencia sin inventar datos.
- **Preparado para futuro:** MySQL/panel administrativo podrán tomar este contrato de datos; no se implementó login, carrito, pasarela de pago ni configurador avanzado.
