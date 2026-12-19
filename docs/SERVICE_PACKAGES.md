# SERVICE_PACKAGES.md — Paquetes comerciales ONTEK

> Fuente canónica de los paquetes vigentes (2026-12-15). Definidos en `src/data/services.js` (`PACKAGES`); los totales individuales, ahorros y descuentos se calculan automáticamente a partir de los servicios referenciados por ID y cantidad.

## Resumen

| Paquete | Precio individual | Precio paquete | Ahorro | Descuento | Etiqueta |
|---|---:|---:|---:|---:|---|
| ONTEK START | 590.000 COP | 519.000 COP | 71.000 COP | 12% | — |
| ONTEK GROWTH | 1.160.000 COP | 990.000 COP | 170.000 COP | 15% | Recomendado |
| ONTEK BUSINESS | 1.550.000 COP | 1.350.000 COP | 200.000 COP | 13% | — |

La etiqueta «Recomendado» de ONTEK GROWTH es una recomendación comercial, no una afirmación de ventas ni de popularidad.

## ONTEK START

- **Subtítulo:** Comienza a presentar tu negocio profesionalmente.
- **Descripción:** portafolio profesional y piezas gráficas listas para compartir con tus primeros clientes.
- **Público:** emprendedores, profesionales independientes y pequeños negocios.
- **Servicios incluidos (referencias):**
  - `portafolio-servicios` ×1 — Portafolio de servicios PDF (420.000 COP).
  - `flyer` ×1 — Flyer digital (90.000 COP).
  - `tarjeta` ×1 — Tarjeta de presentación (80.000 COP).
- **Incluye además:** diseño personalizado, 2 rondas de ajustes y archivos digitales finales.

## ONTEK GROWTH — Recomendado

- **Subtítulo:** Construye una imagen comercial profesional.
- **Descripción:** logotipo, portafolio y piezas gráficas con coherencia visual para proyectar una marca sólida.
- **Público:** negocios en crecimiento que necesitan una imagen comercial consistente.
- **Servicios incluidos (referencias):**
  - `logotipo` ×1 — Logotipo (450.000 COP).
  - `portafolio-servicios` ×1 — Portafolio de servicios PDF (420.000 COP).
  - `flyer` ×1 — Flyer digital (90.000 COP).
  - `pendon` ×1 — Pendón o banner (120.000 COP).
  - `tarjeta` ×1 — Tarjeta de presentación (80.000 COP).
- **Incluye además:** coherencia visual, 2 rondas de ajustes y archivos digitales finales.

## ONTEK BUSINESS

- **Subtítulo:** Impulsa la presencia digital de tu empresa.
- **Descripción:** sitio web informativo, portafolio y material gráfico para presentar tu empresa y facilitar el contacto.
- **Público:** hoteles, restaurantes, agencias, tiendas y prestadores de servicios.
- **Servicios incluidos (referencias):**
  - `sitio-basico` ×1 — Sitio web básico informativo (750.000 COP).
  - `portafolio-servicios` ×1 — Portafolio de servicios PDF (420.000 COP).
  - `flyer` ×2 — Flyer digital (180.000 COP).
  - `pendon` ×1 — Pendón o banner (120.000 COP).
  - `tarjeta` ×1 — Tarjeta de presentación (80.000 COP).
- **Incluye además:** diseño web responsive, enlace de contacto por WhatsApp, SEO básico y 2 rondas de ajustes.

## Reglas de cálculo y presentación

- `getPackageTotals(pack)` suma `precio del servicio × cantidad`, obtiene el total individual, el ahorro (`total individual − precio del paquete`) y el descuento porcentual redondeado.
- Las tarjetas de paquetes muestran nombre, subtítulo, descripción, precio individual de referencia tachado, precio del paquete, ahorro en COP, porcentaje de descuento, servicios incluidos y botones «Elegir paquete» y «Personalizar paquete».
- La comparación simple entre paquetes se muestra en la tabla de `#comparacion` de la página de Servicios.

## Personalización

- El usuario puede solicitar páginas, flyers, documentos, ampliaciones del sitio u otros servicios del catálogo desde el formulario de Contacto.
- «Personalizar paquete» redirige a `/pages/contacto/?paquete=<id>&personalizar=1#formulario-contacto`, donde se precarga el paquete, su precio de referencia y una nota de personalización.
- No existe carrito, sistema de pedidos, configurador avanzado de precios ni pasarela de pago.
- Los precios de los paquetes cubren el alcance base indicado; las ampliaciones se cotizan por separado.

## Condiciones aplicables

Aplican las condiciones comerciales de `docs/SERVICES_PRICING.md` (alcance base, 2 rondas de ajustes, cambios extra cotizados, insumos del cliente, impresión excluida, dominio/hosting/licencias aparte, análisis previo para software, tiempos acordados por proyecto y flexibilidad que no implica trabajo ilimitado). La condición tributaria debe confirmarse antes de publicar precios definitivos o desplegar.
