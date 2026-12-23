/** Modelo común, libre de DOM y de dependencias. Importes en unidades menores enteras. */
export const DOCUMENT_TYPES = Object.freeze({
  rental: { es: 'Recibo de arrendamiento', en: 'Rent receipt' },
  commerce: { es: 'Recibo de pago comercial', en: 'Payment receipt' },
  collection: { es: 'Cuenta de cobro', en: 'Payment request' },
  quote: { es: 'Cotización', en: 'Quotation' },
  tourism: { es: 'Recibo de servicios turísticos', en: 'Tourism service receipt' },
});

export const CURRENCIES = Object.freeze(['COP', 'USD', 'EUR']);
export const MAX_ROWS = 100;
const MAX_CENTS = 999_999_999_999n;
const MAX_QUANTITY = 100_000_000n; // 100.000 unidades con tres decimales.

function text(value, label, max, required = false) {
  // eslint-disable-next-line no-control-regex -- sanitiza controles preservando texto latino
  const result = String(value ?? '').trim().replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  if (required && !result) throw new Error(`Completa: ${label}.`);
  if (result.length > max) throw new Error(`${label}: máximo ${max} caracteres.`);
  return result;
}

function scaled(value, digits, label, max, { optional = false, positive = false } = {}) {
  let raw = String(value ?? '').trim();
  if (optional && raw === '') raw = '0';
  // Se aceptan punto o coma decimal, pero no separadores de miles.
  if (!new RegExp(`^\\d+(?:[.,]\\d{1,${digits}})?$`).test(raw) || raw.length > 18) {
    throw new Error(`${label}: introduce un número sin separadores de miles, con máximo ${digits} decimales.`);
  }
  const [whole, fraction = ''] = raw.replace(',', '.').split('.');
  const integer = BigInt(whole) * 10n ** BigInt(digits) + BigInt(fraction.padEnd(digits, '0') || '0');
  if (integer > max || (positive && integer === 0n)) throw new Error(`${label}: valor fuera del rango permitido.`);
  return integer;
}

const cents = (v, label, optional = false) => scaled(v, 2, label, MAX_CENTS, { optional });
const round = (n, d) => (n + d / 2n) / d;

function date(value, label, required = false) {
  const s = text(value, label, 10, required);
  if (!s) return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`${label}: fecha inválida.`);
  const d = new Date(s + 'T00:00:00.000Z');
  if (Number.isNaN(+d) || d.toISOString().slice(0, 10) !== s) throw new Error(`${label}: fecha inválida.`);
  return s;
}
function time(value, label) {
  const s = text(value, label, 5);
  if (s && !/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) throw new Error(`${label}: hora inválida.`);
  return s;
}
function count(value, label) {
  if (value === '' || value == null) return null;
  const str = String(value);
  if (!/^\d{1,5}$/.test(str)) throw new Error(`${label}: número entero entre 0 y 99999.`);
  return Number(str);
}
function party(value, role) {
  const p = value ?? {};
  return {
    name: text(p.name, role, 100, true),
    id: text(p.id, 'Identificación', 50),
    phone: text(p.phone, 'Teléfono', 50),
    email: text(p.email, 'Correo', 100),
    address: text(p.address, 'Dirección', 140),
    city: text(p.city, 'Ciudad / país', 80),
  };
}

export function normalizeDocument(raw) {
  if (!raw || !Object.hasOwn(DOCUMENT_TYPES, raw.type)) throw new Error('Selecciona un tipo de documento.');
  if (!CURRENCIES.includes(raw.currency)) throw new Error('Selecciona una moneda válida.');
  const language = raw.language ?? 'es';
  if (!['es', 'en'].includes(language)) throw new Error('Idioma PDF no admitido.');
  const issuer = party(raw.issuer, 'Nombre del emisor');
  const client = party(raw.client, 'Nombre del cliente');
  const issueDate = date(raw.issueDate, 'Fecha de expedición', true);
  const dueDate = date(raw.dueDate, 'Fecha de vencimiento');
  if (dueDate && dueDate < issueDate) throw new Error('El vencimiento no puede ser anterior a la expedición.');
  const number = text(raw.number, 'Número de documento', 35);
  if (!Array.isArray(raw.items) || raw.items.length > MAX_ROWS) throw new Error(`Máximo ${MAX_ROWS} conceptos por documento.`);
  const items = raw.items.filter(r => String(r.description ?? '').trim() || String(r.unitPrice ?? '').trim()).map((r, i) => {
    const description = text(r.description, `Descripción del concepto ${i + 1}`, 500, true);
    const quantity = scaled(r.quantity ?? '1', 3, `Cantidad del concepto ${i + 1}`, MAX_QUANTITY, { positive: true });
    const unitPrice = cents(r.unitPrice, `Valor del concepto ${i + 1}`);
    return { description, unit: text(r.unit, 'Unidad', 20), quantity: Number(quantity) / 1000, unitPrice: Number(unitPrice), amount: Number(round(unitPrice * quantity, 1000n)) };
  });
  if (!items.length) throw new Error('Agrega al menos un concepto.');
  if (items.some(r => !Number.isSafeInteger(r.amount))) throw new Error('El importe supera el límite permitido.');
  const subtotal = items.reduce((a, r) => a + BigInt(r.amount), 0n);
  if (subtotal > MAX_CENTS) throw new Error('El subtotal supera el límite permitido.');
  const discountType = raw.discountType ?? 'percent';
  if (!['percent', 'fixed'].includes(discountType)) throw new Error('Tipo de descuento inválido.');
  const discountRate = discountType === 'percent' ? scaled(raw.discount, 2, 'Descuento (%)', 10_000n, { optional: true }) : 0n;
  const discount = discountType === 'percent' ? round(subtotal * discountRate, 10_000n) : cents(raw.discount, 'Descuento', true);
  if (discount > subtotal) throw new Error('El descuento no puede superar el subtotal.');
  const total = subtotal - discount;
  const received = cents(raw.received, 'Valor recibido', true);
  if (received > total) throw new Error('El valor recibido no puede superar el total.');
  if (raw.type === 'quote' && received !== 0n) throw new Error('Una cotización no registra pagos.');
  const balance = total - received;
  const status = raw.type === 'quote' ? 'quote' : total === 0n ? 'zero' : received === 0n ? 'pending' : balance === 0n ? 'paid' : 'partial';
  const paymentMethod = text(raw.paymentMethod, 'Medio de pago', 40);
  const paymentDate = date(raw.paymentDate, 'Fecha de pago');
  const notes = text(raw.notes, 'Observaciones', 900);
  const footer = text(raw.footer, 'Mensaje al pie', 180);
  const fields = {};
  if (raw.type === 'rental') {
    fields.property = text(raw.property, 'Dirección del inmueble', 180);
    fields.period = text(raw.period, 'Período del arriendo', 80);
  }
  if (raw.type === 'tourism') {
    fields.rnt = text(raw.rnt, 'RNT', 40);
    fields.booking = text(raw.booking, 'Referencia de servicio', 50);
    fields.serviceStart = date(raw.serviceStart, 'Fecha del servicio');
    fields.serviceEnd = date(raw.serviceEnd, 'Fecha de devolución / finalización');
    if (fields.serviceStart && fields.serviceEnd && fields.serviceEnd < fields.serviceStart) throw new Error('La fecha final debe ser igual o posterior a la inicial.');
    fields.startTime = time(raw.startTime, 'Hora inicial');
    fields.endTime = time(raw.endTime, 'Hora final');
    if (fields.serviceStart && fields.serviceStart === fields.serviceEnd && fields.startTime && fields.endTime && fields.endTime < fields.startTime) throw new Error('La hora final debe ser igual o posterior a la inicial.');
    fields.meetingPoint = text(raw.meetingPoint, 'Punto de encuentro / entrega', 150);
    fields.adults = count(raw.adults, 'Adultos');
    fields.children = count(raw.children, 'Niños');
  }
  return {
    type: raw.type, title: DOCUMENT_TYPES[raw.type][language], language, currency: raw.currency,
    issuer, client, issueDate, dueDate, number, items, fields, discountType,
    discountRate: Number(discountRate) / 100, subtotal: Number(subtotal), discount: Number(discount),
    total: Number(total), received: Number(received), balance: Number(balance), status,
    paymentMethod: raw.type === 'quote' || !received ? '' : paymentMethod,
    paymentDate: raw.type === 'quote' || !received ? '' : paymentDate,
    notes, footer, signature: raw.signature !== false,
  };
}

export function formatAmount(minor, language = 'es') {
  return new Intl.NumberFormat(language === 'en' ? 'en-US' : 'es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 2, useGrouping: true }).format(minor / 100);
}
export function formatDate(value, language = 'es') {
  if (!value) return '';
  const [y, m, d] = value.split('-');
  return language === 'en' ? `${m}/${d}/${y}` : `${d}-${m}-${y}`;
}
