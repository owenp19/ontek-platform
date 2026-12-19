import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { normalizeDocument, formatAmount, formatDate } from './model.js';

// Carta (612x792 pt). Colores muestreados de la factura original.
const PAGE = { width: 612, height: 792, left: 36, right: 576, bottom: 735 };
const C = {
  ink: rgb(.08, .08, .08), textGray: rgb(.31, .31, .31),
  lilac: rgb(.831, .827, 1), gray: rgb(.6, .6, .6),
  alternate: rgb(.953, .953, .953), lightGray: rgb(.851, .851, .851), white: rgb(1, 1, 1)
};
const LABELS = {
  es: {
    issue: 'FECHA DE EXPEDICIÓN', client: 'Nombre del cliente:', id: 'CC/NIT:', phone: 'Cel.:', address: 'Dirección:',
    email: 'Correo:', due: 'Vencimiento:', validity: 'Vigencia hasta:', property: 'Inmueble:', period: 'Período:',
    booking: 'Referencia:', rnt: 'RNT:', serviceDate: 'Fecha / hora del servicio:', end: 'Finalización / devolución:',
    meeting: 'Encuentro / entrega:', adults: 'Adultos:', children: 'Niños:', totalPeople: 'Total:', desc: 'Descripción del producto o servicio',
    qty: 'Cant.', unitPrice: 'Valor', total: 'TOTAL', subtotal: 'Subtotal', discount: 'Descuento',
    received: 'Recibido', balance: 'Saldo pendiente', notes: 'Observaciones:', method: 'Medio de pago:', paymentDate: 'Fecha de pago:', signature: 'FIRMA DEL CLIENTE (OPCIONAL)',
    continuation: 'Continuación', summary: 'Resumen y observaciones', page: 'Página',
    disclaimer: 'No sustituye la factura electrónica de venta cuando sea exigible.',
    pending: 'PENDIENTE DE PAGO', partial: 'PAGO PARCIAL', paid: 'PAGADO', zero: 'SIN VALOR A COBRAR', quote: 'COTIZACIÓN - NO ACREDITA PAGO',
    noPayment: 'No registra un pago recibido.', currency: 'Moneda',
  },
  en: {
    issue: 'ISSUE DATE', client: 'Customer name:', id: 'Tax ID / ID:', phone: 'Phone:', address: 'Address:',
    email: 'Email:', due: 'Due date:', validity: 'Valid until:', property: 'Property:', period: 'Rental period:',
    booking: 'Reference:', rnt: 'Tourism registration:', serviceDate: 'Service date / time:', end: 'End / return:',
    meeting: 'Meeting / pickup:', adults: 'Adults:', children: 'Children:', totalPeople: 'Total:', desc: 'Product or service description',
    qty: 'Qty.', unitPrice: 'Unit price', total: 'TOTAL', subtotal: 'Subtotal', discount: 'Discount',
    received: 'Received', balance: 'Balance due', notes: 'Notes:', method: 'Payment method:', paymentDate: 'Payment date:', signature: 'CUSTOMER SIGNATURE (OPTIONAL)',
    continuation: 'Continued', summary: 'Summary and notes', page: 'Page',
    disclaimer: 'Not a substitute for an electronic tax invoice when one is required.',
    pending: 'PAYMENT DUE', partial: 'PARTIAL PAYMENT', paid: 'PAID', zero: 'NO AMOUNT DUE', quote: 'QUOTATION - NOT PROOF OF PAYMENT',
    noPayment: 'No payment received is recorded.', currency: 'Currency',
  }
};
const PAGE_WIDTH = PAGE.right - PAGE.left;

function safeText(value, font) {
  const s = String(value ?? '').replace(/\t/g, ' ');
  for (const char of s.replace(/\n/g, '')) {
    try { font.encodeText(char); }
    catch { throw new Error(`El PDF no admite el carácter "${char}". Utiliza caracteres latinos compatibles (sin emojis).`); }
  }
  return s;
}
function wrap(value, font, size, width) {
  const result = [];
  for (const paragraph of safeText(value, font).split('\n')) {
    let line = '';
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const candidate = line ? line + ' ' + word : word;
      if (font.widthOfTextAtSize(candidate, size) <= width) line = candidate;
      else {
        if (line) result.push(line);
        line = '';
        for (const char of word) {
          if (line && font.widthOfTextAtSize(line + char, size) > width) {
            result.push(line); line = char;
          } else line += char;
        }
      }
    }
    if (line || !paragraph) result.push(line);
  }
  return result;
}

function rect(page, x, top, w, h, color, border = false) {
  page.drawRectangle({ x, y: PAGE.height - top - h, width: w, height: h, color,
    ...(border ? { borderColor: C.gray, borderWidth: .55 } : {}) });
}
function line(page, x, y, x2, y2) {
  page.drawLine({ start: { x, y: PAGE.height - y }, end: { x: x2, y: PAGE.height - y2 }, thickness: .55, color: C.gray });
}
function text(page, value, x, top, font, size = 10, color = C.ink, align = 'left') {
  const str = safeText(value, font);
  const width = font.widthOfTextAtSize(str, size);
  const start = align === 'right' ? x - width : x;
  page.drawText(str, { x: start, y: PAGE.height - top - size, size, font, color });
}
function block(page, value, x, top, width, font, size = 10, leading = 14, color = C.ink) {
  const lines = wrap(value, font, size, width);
  lines.forEach((s, i) => text(page, s, x, top + i * leading, font, size, color));
  return top + lines.length * leading;
}

/** Genera un PDF binario a partir del modelo. Logo opcional: { bytes: Uint8Array, format: 'png'|'jpeg' }. */
export async function createDocumentPdf(raw, logo = null) {
  const d = normalizeDocument(raw);
  const L = LABELS[d.language];
  const pdf = await PDFDocument.create();
  pdf.setTitle(d.title);
  pdf.setCreator('ONTEK Facturador');
  pdf.setLanguage(d.language);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const money = n => formatAmount(n, d.language);
  const dt = v => formatDate(v, d.language);
  const label = (k, v) => v ? `${L[k]} ${v}` : '';
  const wrapLines = (arr, f, s, w) => arr.filter(Boolean).flatMap(v => wrap(v, f, s, w));
  let embeddedLogo = null;
  if (logo) {
    if (!(logo.bytes instanceof Uint8Array) || logo.bytes.length > 4_000_000 || !['png', 'jpeg'].includes(logo.format)) throw new Error('Logo inválido. Utiliza PNG o JPG.');
    embeddedLogo = await (logo.format === 'png' ? pdf.embedPng(logo.bytes) : pdf.embedJpg(logo.bytes));
    if (embeddedLogo.width > 2000 || embeddedLogo.height > 2000) throw new Error('Reduce el tamaño del logo antes de generar el PDF.');
  }

  let page = pdf.addPage([PAGE.width, PAGE.height]);
  let top = 42;

  // Cabecera: nombre y datos del emisor a la izquierda; logo opcional a la derecha.
  const issuerWidth = embeddedLogo ? 370 : 530;
  top = block(page, d.issuer.name, 40, top, issuerWidth, regular, 17, 20);
  const issuerLines = [
    label('id', d.issuer.id), label('rnt', d.fields.rnt), [d.issuer.address, d.issuer.city].filter(Boolean).join(', '),
    label('phone', d.issuer.phone), label('email', d.issuer.email),
  ];
  top = block(page, issuerLines.filter(Boolean).join('\n'), 40, top + 2, issuerWidth, regular, 10, 13);
  if (embeddedLogo) {
    const dims = embeddedLogo.scale(Math.min(137 / embeddedLogo.width, 74 / embeddedLogo.height, 1));
    page.drawImage(embeddedLogo, { x: PAGE.right - dims.width, y: PAGE.height - 42 - dims.height, ...dims });
  }
  top = Math.max(126, top + 13);
  top = block(page, d.title.toUpperCase() + (d.number ? '  |  N.º ' + d.number : ''), 40, top, 535, bold, 12, 15, C.ink);
  top = block(page, `${L.issue} ${dt(d.issueDate)}`, 40, top + 5, 535, regular, 14, 17, C.textGray);
  top = Math.max(177, top + 15);

  // Recuadro lila del original: cliente y campos adicionales. Se expande por contenido.
  const clientId = label('id', d.client.id);
  const hasId = Boolean(clientId);
  const nameLines = wrap(`${L.client} ${d.client.name}`, bold, 10.5, hasId ? 360 : 520);
  const idLines = hasId ? wrap(clientId, regular, 10, 136) : [];
  const firstHeight = Math.max(nameLines.length, idLines.length) * 14;
  const f = d.fields;
  const travelCounts = f.adults !== null && f.adults !== undefined || f.children !== null && f.children !== undefined;
  const countText = travelCounts ? `${L.adults} ${f.adults ?? 0}    ${L.children} ${f.children ?? 0}    ${L.totalPeople} ${(f.adults ?? 0) + (f.children ?? 0)}` : '';
  const details = [
    label('phone', d.client.phone), label('address', d.client.address), d.client.city, label('email', d.client.email),
    d.dueDate ? `${d.type === 'quote' ? L.validity : L.due} ${dt(d.dueDate)}` : '',
    label('property', f.property), label('period', f.period), label('booking', f.booking),
    label('serviceDate', [dt(f.serviceStart), f.startTime].filter(Boolean).join(' / ')),
    label('end', [dt(f.serviceEnd), f.endTime].filter(Boolean).join(' / ')),
    label('meeting', f.meetingPoint), countText,
  ];
  const detailLines = wrapLines(details, regular, 10, 520);
  const cardHeight = Math.max(113, 18 + firstHeight + detailLines.length * 14);
  rect(page, PAGE.left, top, PAGE_WIDTH, cardHeight, C.lilac);
  nameLines.forEach((s, i) => text(page, s, 44, top + 9 + i * 14, bold, 10.5));
  idLines.forEach((s, i) => text(page, s, 430, top + 9 + i * 14, regular, 10));
  detailLines.forEach((s, i) => text(page, s, 44, top + 9 + firstHeight + i * 14, regular, 10));
  top = Math.max(328, top + cardHeight + 30);

  // Tabla de tres columnas cuando todas las cantidades son 1; cuatro para varios viajeros/unidades.
  const quantityColumn = d.items.some(r => r.quantity !== 1 || r.unit);
  const columns = quantityColumn
    ? [{ w: 258, label: L.desc }, { w: 69, label: L.qty }, { w: 100, label: L.unitPrice }, { w: 113, label: L.total }]
    : [{ w: 258, label: L.desc }, { w: 150, label: L.unitPrice }, { w: 132, label: L.total }];
  const amountWidth = columns.at(-1).w;
  function newPage(section) {
    page = pdf.addPage([PAGE.width, PAGE.height]);
    top = 40;
    top = block(page, d.title + (d.number ? ' - ' + d.number : ''), PAGE.left, top, PAGE_WIDTH, bold, 14, 17);
    top = block(page, d.issuer.name + '  |  ' + L.client + ' ' + d.client.name, PAGE.left, top + 3, PAGE_WIDTH, regular, 9, 12);
    top = block(page, section, PAGE.left, top + 3, PAGE_WIDTH, bold, 10, 14, C.textGray) + 9;
  }
  function tableHeader() {
    let x = PAGE.left;
    columns.forEach((col, i) => {
      rect(page, x, top, col.w, 31, C.gray, true);
      text(page, col.label, i ? x + col.w - 9 : x + 9, top + 9, regular, 9.5, C.ink, i ? 'right' : 'left');
      x += col.w;
    });
    top += 31;
  }
  function drawRow(cells, height, index) {
    let x = PAGE.left;
    columns.forEach((col, i) => {
      rect(page, x, top, col.w, height, index % 2 ? C.alternate : C.white, true);
      cells[i].forEach((value, j) => text(page, value, i ? x + col.w - 9 : x + 9, top + 9 + 13 * j, regular, 10, C.ink, i ? 'right' : 'left'));
      x += col.w;
    });
    top += height;
  }
  if (top + 62 > PAGE.bottom) newPage(L.continuation);
  tableHeader();
  d.items.forEach((item, i) => {
    const quantity = new Intl.NumberFormat(d.language === 'en' ? 'en-US' : 'es-CO', { maximumFractionDigits: 3, useGrouping: false }).format(item.quantity);
    // La unidad va en la descripción: permite "personas", "días", "motos", etc., sin desbordar la cantidad.
    const description = wrap(item.description + (item.unit ? ' (' + item.unit + ')' : ''), regular, 10, columns[0].w - 18);
    const cells = quantityColumn ? [description, [quantity], [money(item.unitPrice)], [money(item.amount)]] : [description, [money(item.unitPrice)], [money(item.amount)]];
    const height = Math.max(31, 18 + description.length * 13);
    // Cada concepto permanece entero; las descripciones están limitadas por el modelo.
    if (top + height > PAGE.bottom) { newPage(L.continuation); tableHeader(); }
    drawRow(cells, height, i);
  });

  // En documentos cortos conservamos las cinco filas características del formato original.
  // Si hace falta espacio, se omiten únicamente las filas vacías.
  const summaryHeight = 93 + (d.status === 'partial' ? 44 : 0);
  const paymentSummary = `${L.received}: ${money(d.received)} ${d.currency}   |   ${L.balance}: ${money(d.balance)} ${d.currency}`;
  const paymentLine = [label('method', d.paymentMethod), label('paymentDate', dt(d.paymentDate))].filter(Boolean).join('   |   ');
  const linesHeight = (v, font, size, leading) => v ? wrap(v, font, size, PAGE_WIDTH).length * leading : 0;
  const tailHeight = 8 + linesHeight(L[d.status], bold, 10.5, 14)
    + (d.type !== 'quote' && d.status !== 'partial' ? linesHeight(paymentSummary, regular, 9.5, 14) : 0)
    + (d.status === 'pending' ? linesHeight(L.noPayment, regular, 9.5, 14) : 0)
    + linesHeight(paymentLine, regular, 9, 14)
    + (d.notes ? 8 + linesHeight(L.notes, bold, 10, 14) + linesHeight(d.notes, regular, 9.5, 14) : 0)
    + (d.signature ? 50 : 0)
    + (d.footer ? 4 + linesHeight(d.footer, regular, 9, 12) : 0);
  const spare = Math.min(Math.max(0, 5 - d.items.length), Math.max(0, Math.floor((PAGE.bottom - top - summaryHeight - tailHeight) / 31)));
  for (let i = 0; i < spare; i++) drawRow(columns.map(() => []), 31, d.items.length + i);
  if (top + summaryHeight + 24 > PAGE.bottom) newPage(L.summary);

  function totalRow(title, amount, main = false, height = 31) {
    const split = PAGE.right - amountWidth;
    rect(page, PAGE.left, top, PAGE_WIDTH - amountWidth, height, main ? C.gray : C.lightGray, true);
    rect(page, split, top, amountWidth, height, main ? C.gray : C.lightGray, true);
    text(page, title, split - 9, top + (height - 10) / 2, main ? bold : regular, 10, C.ink, 'right');
    text(page, money(amount), PAGE.right - 9, top + (height - 10) / 2, main ? bold : regular, 10, C.ink, 'right');
    top += height;
  }
  totalRow(L.subtotal, d.subtotal);
  totalRow(L.discount + (d.discountType === 'percent' ? ` (${d.discountRate}%)` : ''), d.discount ? -d.discount : 0);
  totalRow(`${L.total} (${d.currency})`, d.total, true);
  if (d.status === 'partial') {
    totalRow(L.received, d.received, false, 22);
    totalRow(L.balance, d.balance, false, 22);
  }

  top += 8;
  function ensure(height) { if (top + height > PAGE.bottom) newPage(L.summary); }
  function flowing(value, font = regular, size = 10, leading = 14) {
    if (!value) return;
    for (const row of wrap(value, font, size, PAGE_WIDTH)) {
      ensure(leading);
      text(page, row, PAGE.left, top, font, size);
      top += leading;
    }
  }
  flowing(L[d.status], bold, 10.5);
  if (d.type !== 'quote' && d.status !== 'partial') {
    flowing(paymentSummary, regular, 9.5);
  }
  if (d.status === 'pending') flowing(L.noPayment, regular, 9.5);
  if (d.paymentMethod || d.paymentDate) flowing(paymentLine, regular, 9);
  if (d.notes) { top += 8; flowing(L.notes, bold, 10); flowing(d.notes, regular, 9.5); }
  if (d.signature) {
    ensure(50);
    top += 26;
    line(page, 72, top, 262, top);
    text(page, L.signature, 72, top + 8, bold, 8.5); top += 24;
  }
  if (d.footer) { top += 4; flowing(d.footer, regular, 9, 12); }
  pdf.getPages().forEach((p, i, all) => {
    text(p, L.disclaimer, PAGE.left, 759, regular, 7.8, C.textGray);
    text(p, `${L.page} ${i + 1}/${all.length}`, PAGE.right, 759, regular, 7.8, C.textGray, 'right');
  });
  return pdf.save();
}
