import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import { normalizeDocument, DOCUMENT_TYPES, createDocumentPdf } from '../src/index.js';
import { makeExample } from './fixtures.js';

test('importes exactos con cantidades decimales, descuento y abono', () => {
  const input = {
    ...makeExample('tourism'), currency: 'USD',
    items: [{ description: 'Alquiler por horas', quantity: '1.125', unitPrice: '10.05' }],
    discountType: 'percent', discount: '10', received: '3.50'
  };
  const d = normalizeDocument(input);
  assert.equal(d.subtotal, 1131);
  assert.equal(d.discount, 113);
  assert.equal(d.total, 1018);
  assert.equal(d.balance, 668);
  assert.equal(d.status, 'partial');
});
test('valida descuentos, abonos, cantidades, fechas y cotizaciones', () => {
  const raw = makeExample('rental');
  assert.throws(() => normalizeDocument({ ...raw, received: '700001' }), /superar/);
  assert.throws(() => normalizeDocument({ ...raw, discount: '101' }), /rango/);
  assert.throws(() => normalizeDocument({ ...raw, issueDate: '2026-02-30' }), /inválida/);
  assert.throws(() => normalizeDocument({ ...raw, received: '-1' }), /número/);
  assert.throws(() => normalizeDocument({ ...raw, items: [{ description: 'A', unitPrice: '1e4', quantity: '1' }] }), /número/);
  assert.throws(() => normalizeDocument({ ...makeExample('quote'), received: '10' }), /cotización/);
  assert.equal(normalizeDocument({ ...raw, received: '0' }).status, 'pending');
});
test('turismo permite combinar servicios, distintas unidades y viajeros', () => {
  const d = normalizeDocument(makeExample('tourism'));
  assert.equal(d.items.length, 3); assert.equal(d.fields.adults, 2); assert.equal(d.fields.children, 1);
  assert.equal(d.total, 32000000); assert.equal(d.balance, 22000000);
});
test('cinco modalidades generan PDF carta válido', async () => {
  for (const type of Object.keys(DOCUMENT_TYPES)) {
    const bytes = await createDocumentPdf(makeExample(type));
    const pdf = await PDFDocument.load(bytes);
    assert.ok(pdf.getPageCount() >= 1);
    assert.equal(pdf.getPage(0).getWidth(), 612);
    assert.equal(pdf.getPage(0).getHeight(), 792);
    assert.equal(pdf.getTitle(), DOCUMENT_TYPES[type].es);
  }
});
test('paginación, logo PNG y caracteres latinos', async () => {
  const raw = { ...makeExample('tourism'), language: 'en', received: '0', items: Array.from({ length: 60 }, (_, i) => ({ description: `Alquiler de vehículo - concepto ${i + 1}. ` + 'Descripción adicional '.repeat(8), quantity: '2', unitPrice: '12345.50' })) };
  const logo = { format: 'png', bytes: Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aZ1sAAAAASUVORK5CYII=', 'base64')) };
  const pdf = await PDFDocument.load(await createDocumentPdf(raw, logo));
  assert.ok(pdf.getPageCount() > 2);
  assert.equal(pdf.getTitle(), 'Tourism service receipt');
  await assert.rejects(createDocumentPdf({ ...raw, issuer: { name: 'No 🧾' } }), /carácter/);
});
