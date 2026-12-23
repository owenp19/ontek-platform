export const PAGE_META = {
  home: {
    title: 'ONTEK | Desarrollo de software y diseño web en San Andrés',
    description:
      'ONTEK desarrolla software, sitios web y diseño digital para empresas, emprendimientos y organizaciones en San Andrés, Colombia y clientes remotos.',
    ogTitle: 'ONTEK | Desarrollo de software y diseño web',
    ogDescription:
      'Software, sitios web y diseño digital para empresas y emprendimientos en San Andrés, Colombia y clientes remotos.',
    twitterTitle: 'ONTEK | Desarrollo de software y diseño web',
    twitterDescription:
      'Software, sitios web y diseño digital para empresas y emprendimientos en San Andrés, Colombia y clientes remotos.'
  },
  servicios: {
    title: 'Servicios digitales en San Andrés | ONTEK',
    description:
      'Servicios y precios de ONTEK en San Andrés, Colombia: diseño gráfico, portafolios y documentos PDF, diseño web y desarrollo de software. Conoce los paquetes ONTEK y solicita tu cotización.',
    ogTitle: 'Servicios digitales en San Andrés | ONTEK',
    ogDescription:
      'Diseño gráfico, portafolios y PDF, diseño web y desarrollo de software en San Andrés, Colombia. Precios de referencia, paquetes ONTEK y solicitud de cotización.',
    twitterTitle: 'Servicios digitales en San Andrés | ONTEK',
    twitterDescription:
      'Diseño gráfico, portafolios y PDF, diseño web y desarrollo de software en San Andrés, Colombia. Precios de referencia, paquetes ONTEK y solicitud de cotización.'
  },
  portafolio: {
    title: 'Portafolio de diseño web y soluciones digitales | ONTEK',
    description:
      'Portafolio de diseño web en San Andrés, proyectos de desarrollo de software, diseño gráfico digital y portafolios empresariales en PDF de ONTEK.',
    ogTitle: 'Portafolio de diseño web y soluciones digitales | ONTEK',
    ogDescription:
      'Explora demostraciones y proyectos conceptuales de desarrollo de software, diseño web, diseño gráfico digital y portafolios empresariales en PDF.',
    twitterTitle: 'Portafolio de diseño web y soluciones digitales | ONTEK',
    twitterDescription:
      'Explora demostraciones y proyectos conceptuales de desarrollo de software, diseño web, diseño gráfico digital y portafolios empresariales en PDF.'
  },
  nosotros: {
    title: 'Nosotros | Tecnología y software en San Andrés | ONTEK',
    description:
      'Conoce ONTEK, empresa de tecnología en San Andrés, Colombia. Desarrollo de software, diseño y desarrollo web, diseño gráfico digital y soluciones digitales para empresas y emprendimientos.',
    ogTitle: 'Nosotros | Empresa de tecnología y software en San Andrés | ONTEK',
    ogDescription:
      'Somos ONTEK. Conectamos ideas con tecnología desde San Andrés, Colombia: desarrollo de software, diseño web, diseño gráfico digital y soluciones digitales.',
    twitterTitle: 'Nosotros | ONTEK',
    twitterDescription:
      'Conoce la identidad, el enfoque de trabajo y los valores de ONTEK, empresa de tecnología y desarrollo de software en San Andrés, Colombia.'
  },
  contacto: {
    title: 'Contacto | Desarrollo de software y diseño web en San Andrés | ONTEK',
    description:
      'Contacta a ONTEK en San Andrés, Colombia para desarrollo de software, diseño web, diseño gráfico digital y portafolios PDF. Cuéntanos tu idea y solicita una cotización.',
    ogTitle: 'Contacto | ONTEK',
    ogDescription:
      'Hablemos de tu próximo proyecto. Desarrollo de software, diseño web, diseño gráfico digital y portafolios PDF en San Andrés, Colombia.',
    twitterTitle: 'Contacto | ONTEK',
    twitterDescription:
      'Hablemos de tu próximo proyecto. Desarrollo de software, diseño web y soluciones digitales en San Andrés, Colombia.'
  },
  herramientas: {
    title: 'Herramientas digitales gratuitas | ONTEK',
    description:
      'Utilidades digitales gratuitas de ONTEK en San Andrés, Colombia. Usa ONTEK Facturador para generar documentos en PDF desde tu navegador, sin instalaciones.',
    ogTitle: 'Herramientas digitales gratuitas | ONTEK',
    ogDescription:
      'Conoce las futuras herramientas digitales gratuitas de ONTEK para empresas, emprendimientos y negocios, comenzando por ONTEK Facturador.',
    twitterTitle: 'Herramientas digitales gratuitas | ONTEK',
    twitterDescription:
      'Herramientas digitales gratuitas de ONTEK en San Andrés, Colombia: usa ONTEK Facturador para generar documentos en PDF desde tu navegador.'
  },
  herramientasFacturador: {
    title: 'ONTEK Facturador | Documentos en PDF | ONTEK',
    description:
      'Genera recibos, cuentas de cobro, cotizaciones y documentos turísticos en PDF desde tu navegador, sin instalar nada.',
    ogTitle: 'ONTEK Facturador | Documentos en PDF',
    ogDescription:
      'Crea documentos comerciales en PDF desde el navegador. Sin registro ni instalaciones.',
    twitterTitle: 'ONTEK Facturador | ONTEK',
    twitterDescription:
      'Genera documentos comerciales en PDF desde tu navegador.'
  }
};

export function resolvePageKey(pathname) {
  const cleaned = pathname.replace(/\/index\.html$/i, '/').replace(/\/+$/, '');
  if (!cleaned || cleaned === '') {
    return 'home';
  }
  if (/\/pages\/herramientas\/facturador$/i.test(cleaned)) {
    return 'herramientasFacturador';
  }
  const segment = cleaned.split('/').filter(Boolean).pop();
  return Object.prototype.hasOwnProperty.call(PAGE_META, segment) ? segment : 'home';
}
