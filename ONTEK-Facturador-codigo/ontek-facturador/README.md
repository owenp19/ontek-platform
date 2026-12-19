# ONTEK Facturador - módulo listo para integrar

Código fuente de referencia para la herramienta gratuita de ONTEK. El generador trabaja en el navegador, utiliza PDF editable en origen (formulario web) y exporta un PDF final no interactivo, con texto seleccionable.

## Alcance

- Cinco modalidades: arrendamiento, recibo comercial, cuenta de cobro, cotización y servicios turísticos.
- Una sola plantilla PDF tamaño carta (612 × 792 pt), basada en el documento del propietario: fondo blanco, encabezado del emisor, recuadro lila RGB 0.831/0.827/1, tabla gris RGB 0.6/0.6/0.6, filas alternadas, subtotal, descuento, total y firma opcional.
- Columna de cantidad cuando realmente se necesitan varias unidades. El documento turístico admite varias líneas de tours, alquileres de mulitas/motos, chivas, lanchas y otros servicios. Cada concepto puede definir su unidad libremente (persona, hora, día, vehículo, etc.).
- Importes en enteros de unidades menores, con cálculo de cantidad hasta 3 decimales, descuento fijo o porcentual, abonos y saldo. No se permite un abono por encima del total. El estado del pago se deduce de los importes; no se afirma una aceptación o pago inexistentes.
- Logo local PNG/JPG. Se redimensiona y reexporta a PNG antes de incrustarlo.
- Idioma PDF independiente: español o inglés. Monedas COP, USD y EUR.
- Generación directa de bytes PDF y descarga sin usar el diálogo de impresión. Vista previa mediante URL Blob; si el dispositivo no soporta visor PDF incrustado, puede abrir o descargar el archivo. La opción compartir depende del navegador, con descarga como alternativa.
- Paginación, textos largos, caracteres latinos, avisos y ejemplos ficticios. No envía datos a servidor, no integra DIAN, no almacena datos personales ni registra numeración fiscal.
- El pie de página advierte que no sustituye la factura electrónica de venta cuando sea exigible.

### Diferencias intencionales respecto al documento base

La composición y los colores se conservan, pero se usan fuentes PDF estándar Helvetica (equivalente aproximado, sin redistribuir las fuentes propietarias del documento original), títulos por modalidad, texto oscuro sobre gris para mejorar contraste y las filas vacías se ajustan al espacio disponible. Se incluye el espacio para firma y mensaje opcional. Los datos y la firma del PDF del usuario **no** están copiados.

## Archivos

```
src/model.js       Modelo, validaciones y cálculos exactos
src/pdf.js         Una sola plantilla PDF y paginación
src/browser.js     Logo, Blob, previsualizar, descargar y compartir
src/index.js       API pública del módulo
demo/              Interfaz de referencia funcional HTML/CSS/JS
tests/             Pruebas del modelo y generación PDF; fixtures ficticios
ejemplos/          Cinco PDFs de muestra realmente producidos por el motor
```

## Instalar en el proyecto ONTEK existente

Desde PowerShell en la raíz de ONTEK, si la dependencia aún no existe:

```powershell
pnpm add pdf-lib@1.17.1
```

Esta es la versión probada del motor. Instalar solo si no existe una versión compatible verificada en el proyecto. No reemplazar el package.json de ONTEK, su lockfile, Vite config, rutas, skills ni otras configuraciones con las de este paquete de referencia.

1. Copiar los cuatro archivos de `src/` a una carpeta específica del facturador dentro del código actual, por ejemplo `src/scripts/tools/facturador/`. Ajustar la ruta según el repositorio real.
2. Integrar su API en el formulario que ya exista, reutilizando estilos, componentes, traducciones y navegación ONTEK. La interfaz `demo/` explica el contrato, no debe reemplazar el diseño aprobado.
3. Mapear campos al contrato `raw` de abajo. Mantener los importes de inputs como cadenas decimales sin separadores de miles; usar el resultado normalizado para sumar/mostrar cantidades.
4. Revisar y reutilizar Playwright de ONTEK para comprobar las 5 modalidades, logo, ediciones, vista previa, descarga, validaciones, móvil, temas y accesibilidad. La previsualización PDF con iframe usa `blob:`; si existe CSP que lo impida, no desactivar CSP global, permite únicamente lo necesario para el visor o ofrece abrir/descargar.
5. No persistir entradas personales en localStorage, logs, analytics ni backend. Cargar este módulo bajo demanda desde la página de herramienta para no incrementar el JS inicial de las páginas comerciales.

## Contrato de integración

Ejemplo mínimo (ficticio). Importar las funciones desde la ruta local elegida.

```js
import {
  normalizeDocument,
  createPdfBlob,
  documentFilename,
  prepareLogo,
  bindPdfPreview,
  downloadPdf,
  sharePdf,
} from './facturador/index.js';

const raw = {
  type: 'tourism', // rental | commerce | collection | quote | tourism
  language: 'es',
  currency: 'COP',
  number: '001',
  issueDate: '2026-12-18',
  issuer: { name: 'Agencia de ejemplo', id: '', phone: '', email: '', address: '', city: '' },
  client: { name: 'Cliente de ejemplo', id: '', phone: '', email: '', address: '', city: '' },
  rnt: '',
  booking: 'REF-001',
  serviceStart: '2026-12-20',
  startTime: '09:00',
  adults: '2',
  children: '1',
  items: [
    { description: 'Tour por la bahía - Adulto', quantity: '2', unit: 'persona', unitPrice: '95000' },
    { description: 'Tour por la bahía - Niño', quantity: '1', unit: 'persona', unitPrice: '70000' },
    { description: 'Alquiler de moto', quantity: '1', unit: 'día', unitPrice: '60000' },
  ],
  discountType: 'percent', // percent | fixed
  discount: '0',
  received: '100000',
  paymentMethod: 'Transferencia',
  paymentDate: '2026-12-18',
  notes: '',
  footer: '',
  signature: true,
};

const totals = normalizeDocument(raw); // total = 32000000 centavos, balance = 22000000.
const logo = fileInput.files[0] ? await prepareLogo(fileInput.files[0]) : null;
const blob = await createPdfBlob(raw, logo);

// Mantener una sola instancia de este controlador por vista.
const preview = bindPdfPreview(iframeElement, optionalOpenPdfLink);
preview.update(blob);

// En los eventos de botones, usar el blob más reciente, no una versión obsoleta.
// downloadPdf(blob, documentFilename(raw));
// await sharePdf(blob, documentFilename(raw));
// preview.clear(); al desmontar la vista.
```

Campos adicionales:
- Arrendamiento: `property`, `period`.
- Cuenta de cobro y cotización: `dueDate`. Cotización no registra pagos.
- Turismo: `rnt`, `booking`, `serviceStart`, `serviceEnd`, `startTime`, `endTime`, `meetingPoint`, `adults`, `children`. Todos estos campos turísticos son opcionales salvo los requisitos comunes; un alquiler sin pasajeros no obliga a rellenar adultos o niños.

No hardcodear ejemplos en producción. Se requiere emisor, cliente, fecha, moneda, tipo y al menos un concepto válido. Los datos se pasan como entradas, no como HTML, y los nombres no se concatenan a rutas del sistema. En la UI actual, muestra errores de forma accesible y deshabilita la descarga cuando no haya PDF válido de la revisión actual. El ejemplo aplica debounce de 400ms y un generador por vez.

## Pruebas y muestra

En una copia independiente de este paquete, `pnpm install` y:

```powershell
pnpm test
pnpm run examples
```

El package.json de esta copia existe para probar el motor en aislamiento; no es el package.json empresarial. Para la demo, usa el servidor Vite existente de ONTEK y una ruta temporal de prueba que sirva demo/index.html (con resolución de imports ES Modules). Si la demo está fuera del proyecto, se puede abrir desde Vite instalado en esa copia, sin depender de CDN. Retírala de producción después de integrar.

Se entregan cinco pruebas Node aprobadas: cálculo decimal, validaciones, turismo combinado, cinco PDFs y paginación/logo. Las cinco muestras en `ejemplos/` son carta de una página. Se comprobó la salida visual renderizada. No se ejecutaron las pruebas de interacción en Chromium porque en el entorno de generación faltaba el binario de navegador; el agente debe ejecutar Playwright real en tu equipo antes de dar la integración por cerrada. Las fuentes estándar admiten caracteres latinos; los caracteres no compatibles (p. ej. emojis) producen un error explicativo, no un nombre alterado silenciosamente.
