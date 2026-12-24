/**
 * Fuente única de servicios, precios base y paquetes comerciales de ONTEK.
 * Los importes están en COP y representan el alcance base de cada servicio.
 * No duplicar precios en HTML, estilos ni base de conocimiento.
 */

export const CURRENCY = 'COP';

export const SERVICE_CATEGORIES = [
  { id: 'all', name: 'Todos' },
  { id: 'grafico', name: 'Diseño gráfico' },
  { id: 'pdf', name: 'Portafolios y PDF' },
  { id: 'web', name: 'Diseño web' },
  { id: 'software', name: 'Desarrollo de software' }
];

const ADJUSTMENTS_SCOPE = '2 rondas de ajustes incluidas';
const DIGITAL_FILES_SCOPE = 'Archivos digitales finales';

export const SERVICES = [
  // Diseño gráfico
  {
    id: 'flyer',
    category: 'grafico',
    name: 'Flyer digital',
    description: 'Pieza publicitaria para promociones, eventos o campañas de tu negocio.',
    benefits: ['Comunicación visual clara', 'Listo para compartir en digital'],
    price: 90000,
    priceType: 'fijo',
    paymentModality: 'Pago único',
    scope: ['Diseño personalizado de una pieza', ADJUSTMENTS_SCOPE, DIGITAL_FILES_SCOPE],
    icon: 'i-palette',
    status: 'active'
  },
  {
    id: 'tarjeta',
    category: 'grafico',
    name: 'Tarjeta de presentación',
    description: 'Diseño de tarjeta de presentación con la identidad de tu marca.',
    benefits: ['Imagen profesional', 'Diseño adaptado a tu marca'],
    price: 80000,
    priceType: 'fijo',
    paymentModality: 'Pago único',
    scope: ['Diseño de una tarjeta de presentación', ADJUSTMENTS_SCOPE, DIGITAL_FILES_SCOPE],
    icon: 'i-palette',
    status: 'active'
  },
  // Portafolios y PDF
  {
    id: 'brochure',
    category: 'pdf',
    name: 'Brochure digital PDF',
    description: 'Documento breve para presentar tu empresa, servicios o propuesta de valor.',
    benefits: ['Información organizada', 'Fácil de compartir'],
    price: 185000,
    priceType: 'fijo',
    paymentModality: 'Pago único',
    scope: ['Diseño de brochure en PDF', 'Organización de contenido', ADJUSTMENTS_SCOPE],
    icon: 'i-pdf',
    status: 'active'
  },
  {
    id: 'portafolio-servicios',
    category: 'pdf',
    name: 'Portafolio de servicios PDF',
    description: 'Documento comercial para presentar tu oferta de servicios con claridad.',
    benefits: ['Presentación comercial', 'Documento listo para enviar'],
    price: 280000,
    priceType: 'fijo',
    paymentModality: 'Pago único',
    scope: ['Diseño de portafolio de servicios', 'Organización visual de la oferta', ADJUSTMENTS_SCOPE],
    icon: 'i-pdf',
    status: 'active'
  },
  {
    id: 'portafolio-interactivo',
    category: 'pdf',
    name: 'Portafolio PDF con enlaces interactivos',
    description: 'Portafolio digital con enlaces navegables a tu web, redes o contacto.',
    benefits: ['Navegación interactiva', 'Conexión con tus canales digitales'],
    price: 300000,
    priceType: 'fijo',
    paymentModality: 'Pago único',
    scope: ['Diseño de portafolio en PDF', 'Enlaces interactivos', ADJUSTMENTS_SCOPE],
    icon: 'i-pdf',
    status: 'active'
  },
  {
    id: 'menu-carta',
    category: 'pdf',
    name: 'Menú o carta digital PDF',
    description: 'Menú o carta digital para restaurantes, cafeterías y negocios de alimentos.',
    benefits: ['Lectura clara', 'Fácil de actualizar y compartir'],
    price: 250000,
    priceType: 'fijo',
    paymentModality: 'Pago único',
    scope: ['Diseño de menú o carta en PDF', 'Organización de productos y precios', ADJUSTMENTS_SCOPE],
    icon: 'i-pdf',
    status: 'active'
  },
  {
    id: 'pagina-adicional-pdf',
    category: 'pdf',
    name: 'Página adicional estándar',
    description: 'Página extra para ampliar un documento PDF ya contratado.',
    benefits: ['Amplía tu documento', 'Mismo estilo visual'],
    price: 30000,
    priceType: 'fijo',
    paymentModality: 'Pago único',
    scope: ['Diseño de una página adicional estándar'],
    icon: 'i-pdf',
    isAddon: true,
    status: 'active'
  },

  // Diseño web
  {
    id: 'sitio-basico',
    category: 'web',
    name: 'Sitio web básico informativo',
    description:
      'Presencia digital para presentar tu negocio, tus servicios y facilitar el contacto.',
    benefits: ['Diseño responsive', 'SEO básico y contacto por WhatsApp'],
    price: 750000,
    priceType: 'desde',
    paymentModality: 'Pago único',
    scope: [
      'Presentación del negocio y sus servicios',
      'Galería de fotografías',
      'Formulario o enlace de contacto y WhatsApp',
      'Diseño responsive y SEO básico',
      ADJUSTMENTS_SCOPE
    ],
    icon: 'i-window',
    status: 'active'
  },
  {
    id: 'mantenimiento-web',
    category: 'web',
    name: 'Mantenimiento web básico',
    description: 'Acompañamiento mensual para mantener tu sitio actualizado.',
    benefits: ['Sitio al día', 'Soporte periódico'],
    price: 150000,
    priceType: 'desde',
    paymentModality: 'Mensual',
    scope: ['Actualizaciones básicas de contenido', 'Revisión periódica del sitio'],
    icon: 'i-route',
    status: 'active'
  },

  // Desarrollo de software
  {
    id: 'software-medida',
    category: 'software',
    name: 'Software personalizado',
    description: 'Desarrollo a medida para necesidades específicas de tu operación.',
    benefits: ['Solución a la medida', 'Escalable según tu operación'],
    price: 5500000,
    priceType: 'desde',
    paymentModality: 'Pago único',
    scope: ['Análisis previo del alcance', 'Desarrollo de software a medida', 'Acompañamiento de puesta en marcha'],
    icon: 'i-code',
    status: 'active'
  },
  {
    id: 'app-movil',
    category: 'software',
    name: 'Aplicación móvil básica',
    description: 'Aplicación móvil para acercar tu servicio a tus clientes.',
    benefits: ['Acceso desde el móvil', 'Experiencia enfocada en el usuario'],
    price: 7500000,
    priceType: 'desde',
    paymentModality: 'Pago único',
    scope: ['Análisis previo del alcance', 'Aplicación móvil básica', 'Acompañamiento de puesta en marcha'],
    icon: 'i-terminal',
    status: 'active'
  }
];

export const PACKAGES = [
  {
    id: 'start',
    name: 'ONTEK START',
    subtitle: 'Comienza a presentar tu negocio profesionalmente',
    description:
      'Brochure digital PDF, flyer y tarjeta de presentación listos para compartir con tus primeros clientes.',
    audience: 'Emprendedores, profesionales independientes y pequeños negocios.',
    price: 319000,
    badge: null,
    items: [
      { id: 'brochure', quantity: 1 },
      { id: 'flyer', quantity: 1 },
      { id: 'tarjeta', quantity: 1 }
    ],
    benefits: ['Diseño personalizado', ADJUSTMENTS_SCOPE, DIGITAL_FILES_SCOPE],
    icon: 'i-sparkle'
  },
  {
    id: 'growth',
    name: 'ONTEK GROWTH',
    subtitle: 'Construye una imagen comercial profesional',
    description:
      'Portafolio PDF con enlaces interactivos, piezas gráficas y páginas adicionales para ampliar tu documento.',
    audience: 'Negocios en crecimiento que necesitan una imagen comercial consistente.',
    price: 559000,
    badge: 'Recomendado',
    items: [
      { id: 'portafolio-interactivo', quantity: 1 },
      { id: 'flyer', quantity: 2 },
      { id: 'tarjeta', quantity: 1 },
      { id: 'pagina-adicional-pdf', quantity: 2 }
    ],
    benefits: ['Coherencia visual', ADJUSTMENTS_SCOPE, DIGITAL_FILES_SCOPE],
    icon: 'i-route'
  },
  {
    id: 'business',
    name: 'ONTEK BUSINESS',
    subtitle: 'Impulsa la presencia digital de tu empresa',
    description:
      'Sitio web informativo, portafolio PDF interactivo y material gráfico para presentar tu empresa y facilitar el contacto.',
    audience: 'Hoteles, restaurantes, agencias, tiendas y prestadores de servicios.',
    price: 1179000,
    badge: null,
    items: [
      { id: 'sitio-basico', quantity: 1 },
      { id: 'portafolio-interactivo', quantity: 1 },
      { id: 'flyer', quantity: 2 },
      { id: 'tarjeta', quantity: 1 }
    ],
    benefits: ['Diseño web responsive', 'Enlace de contacto por WhatsApp', 'SEO básico', ADJUSTMENTS_SCOPE],
    icon: 'i-terminal'
  }
];

export const COMMERCIAL_CONDITIONS = [
  'Los precios publicados corresponden al alcance base acordado para cada servicio.',
  'Cada servicio incluye 2 rondas de ajustes. Los cambios adicionales se cotizan por separado.',
  'El cliente proporciona la información comercial, textos y fotografías necesarios.',
  'La impresión de piezas físicas no está incluida.',
  'Dominio, hosting y licencias se cotizan por separado cuando el proyecto lo requiera.',
  'Los proyectos de software requieren un análisis previo para definir alcance y viabilidad.',
  'Los tiempos de entrega se acuerdan según el alcance de cada proyecto.',
  'La flexibilidad de páginas, secciones y piezas se define en el alcance contratado; no implica trabajo ilimitado.'
];

export const NOT_OFFERED_SERVICES = [
  'Afiche digital',
  'Pendón o banner',
  'Logotipo',
  'Identidad visual básica',
  'Identidad corporativa completa',
  'Catálogo de productos PDF',
  'Landing page',
  'Sitio web corporativo informativo',
  'Rediseño de sitio web',
  'Automatización básica',
  'Sistema administrativo básico',
  'Catálogo web interactivo',
  'Tiendas virtuales',
  'Comercio electrónico',
  'Plataformas web empresariales',
  'Desarrollo de chatbots con IA',
  'Diseño de piezas para redes sociales',
  'Paquetes de contenido para redes sociales'
];

const SERVICE_MAP = new Map(SERVICES.map((service) => [service.id, service]));
const PACKAGE_MAP = new Map(PACKAGES.map((pack) => [pack.id, pack]));
const CATEGORY_MAP = new Map(SERVICE_CATEGORIES.map((category) => [category.id, category]));

export function getServiceById(id) {
  return SERVICE_MAP.get(id) || null;
}

export function getPackageById(id) {
  return PACKAGE_MAP.get(id) || null;
}

export function getCategoryName(categoryId) {
  return CATEGORY_MAP.get(categoryId)?.name || '';
}

export function getServicesByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') {
    return SERVICES;
  }
  return SERVICES.filter((service) => service.category === categoryId);
}

export function formatCop(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0
  }).format(value);
}

export function formatPrice(service) {
  return service.priceType === 'desde'
    ? `Desde ${formatCop(service.price)}`
    : formatCop(service.price);
}

export function getPackageTotals(pack) {
  const items = pack.items.map((item) => {
    const service = getServiceById(item.id);
    return {
      service,
      quantity: item.quantity,
      subtotal: service ? service.price * item.quantity : 0
    };
  });

  const individualTotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const savings = individualTotal - pack.price;
  const discount = individualTotal > 0 ? Math.round((savings / individualTotal) * 100) : 0;

  return { items, individualTotal, savings, discount };
}

export function getServiceQuoteUrl(serviceId) {
  return `/pages/contacto/?servicio=${encodeURIComponent(serviceId)}#formulario-contacto`;
}

export function getPackageQuoteUrl(packageId, custom = false) {
  const params = `paquete=${encodeURIComponent(packageId)}${custom ? '&personalizar=1' : ''}`;
  return `/pages/contacto/?${params}#formulario-contacto`;
}
