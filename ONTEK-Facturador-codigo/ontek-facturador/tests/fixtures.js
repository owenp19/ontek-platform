export const makeExample = type => {
  const base = {
    type, language: 'es', currency: 'COP', number: 'MUESTRA-001', issueDate: '2026-12-18',
    issuer: { name: 'Emisor de ejemplo', id: '[opcional]', phone: '[teléfono]', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    client: { name: 'Cliente de ejemplo', id: '[opcional]', phone: '[teléfono]', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    items: [{ description: 'Concepto de ejemplo', quantity: '1', unitPrice: '100000' }],
    discountType: 'percent', discount: '0', received: '0', paymentMethod: 'Transferencia',
    paymentDate: '2026-12-18', signature: true, notes: 'Documento de muestra. Datos y valores ficticios.'
  };
  switch (type) {
    case 'rental': return { ...base, issuer: { ...base.issuer, name: 'Propietario de ejemplo' }, issueDate: '2026-12-07',
      items: [{ description: 'Pago de arriendo mes de noviembre', quantity: '1', unitPrice: '700000' }],
      received: '700000', paymentDate: '2026-12-07', period: 'Noviembre de 2026' };
    case 'commerce': return { ...base, issuer: { ...base.issuer, name: 'Comercio de ejemplo' },
      items: [{ description: 'Agendas de escritorio', quantity: '2', unitPrice: '35000', unit: 'unidad' }, { description: 'Bolígrafos', quantity: '3', unitPrice: '5000', unit: 'unidad' }],
      discountType: 'fixed', discount: '5000', received: '80000' };
    case 'collection': return { ...base, dueDate: '2026-12-28', items: [{ description: 'Diseño de folleto digital', quantity: '1', unitPrice: '180000' }] };
    case 'quote': return { ...base, dueDate: '2026-12-28', items: [{ description: 'Portafolio digital PDF', quantity: '1', unitPrice: '280000' }, { description: 'Flyer promocional', quantity: '1', unitPrice: '90000' }], discountType: 'fixed', discount: '20000' };
    case 'tourism': return { ...base, issuer: { ...base.issuer, name: 'Agencia de ejemplo' }, rnt: '[opcional]', booking: 'MUESTRA-001', serviceStart: '2026-12-20', startTime: '09:00',
      meetingPoint: 'Lugar acordado con la agencia', adults: '2', children: '1',
      items: [{ description: 'Tour por la bahía - Adulto', quantity: '2', unitPrice: '95000', unit: 'persona' }, { description: 'Tour por la bahía - Niño', quantity: '1', unitPrice: '70000', unit: 'persona' }, { description: 'Alquiler de moto', quantity: '1', unitPrice: '60000', unit: 'día' }],
      received: '100000' };
    default: return base;
  }
};
