import {
  DOCUMENT_TYPES, MAX_ROWS, normalizeDocument, formatAmount, prepareLogo,
  createPdfBlob, documentFilename, downloadPdf, sharePdf, bindPdfPreview,
} from '../src/index.js';
import { makeExample } from '../tests/fixtures.js';

const $ = id => document.getElementById(id);
const form = $('document-form'), type = $('document-type'), lines = $('lines'), status = $('status');
const preview = bindPdfPreview($('pdf-preview'), $('open-pdf'));
let logo = null, logoLoading = false, logoRevision = 0, blob = null, filename = '';
let revision = 0, timer = 0, running = false, pending = false;

for (const [value, label] of Object.entries(DOCUMENT_TYPES)) type.add(new Option(label.es, value));

function makeInput(name, title, max, inputType = 'text', required = false) {
  const label = document.createElement('label');
  label.append(document.createTextNode(title));
  const input = document.createElement('input');
  Object.assign(input, { name, type: inputType, maxLength: max, required });
  label.append(input);
  return label;
}
for (const role of ['issuer', 'client']) {
  const fieldset = document.createElement('fieldset');
  const legend = document.createElement('legend'); legend.textContent = role === 'issuer' ? 'Emisor' : 'Cliente / turista';
  const grid = document.createElement('div'); grid.className = 'grid';
  for (const [field, title, max, inputType, required] of [
    ['name', 'Nombre o razón social', 100, 'text', true], ['id', 'CC/NIT', 50], ['phone', 'Teléfono', 50, 'tel'],
    ['email', 'Correo', 100, 'email'], ['address', 'Dirección', 140], ['city', 'Ciudad y país', 80]
  ]) {
    const label = makeInput(`${role}.${field}`, title, max, inputType, required);
    if (['name', 'address'].includes(field)) label.classList.add('wide');
    grid.append(label);
  }
  if (role === 'issuer') {
    const label = document.createElement('label'); label.className = 'wide'; label.append('Logo (PNG/JPG, opcional)');
    const file = document.createElement('input'); file.type = 'file'; file.accept = 'image/png,image/jpeg'; file.id = 'logo';
    label.append(file);
    const button = document.createElement('button'); button.type = 'button'; button.textContent = 'Quitar logo'; button.className = 'secondary'; button.id = 'clear-logo';
    grid.append(label, button);
  }
  fieldset.append(legend, grid); $('parties').append(fieldset);
}

function addLine(data = {}) {
  if (lines.children.length >= MAX_ROWS) return;
  const fragment = $('line-template').content.cloneNode(true);
  for (const field of fragment.querySelectorAll('[data-field]')) {
    if (data[field.dataset.field] != null) field.value = data[field.dataset.field];
  }
  lines.append(fragment);
  $('add-line').disabled = lines.children.length >= MAX_ROWS;
}
function applyType() {
  for (const part of form.querySelectorAll('[data-types]')) part.hidden = !part.dataset.types.split(' ').includes(type.value);
  $('payment').hidden = type.value === 'quote';
}
function localDate() {
  const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function getRaw() {
  const fields = new FormData(form);
  const raw = Object.fromEntries(fields);
  raw.signature = form.elements.signature.checked;
  for (const role of ['issuer','client']) {
    raw[role] = {};
    for (const key of ['name','id','phone','email','address','city']) { raw[role][key] = raw[`${role}.${key}`]; delete raw[`${role}.${key}`]; }
  }
  raw.items = [...lines.children].map(row => Object.fromEntries([...row.querySelectorAll('[data-field]')].map(field => [field.dataset.field, field.value])));
  if (type.value === 'quote') { raw.received = '0'; raw.paymentMethod = ''; raw.paymentDate = ''; }
  if (!['quote','collection'].includes(type.value)) raw.dueDate = '';
  return raw;
}
function setActions(enabled) { $('download').disabled = !enabled; $('share').disabled = !enabled; }
function clearResult() {
  blob = null; filename = ''; setActions(false); preview.clear();
  $('pdf-preview').hidden = true; $('preview-empty').hidden = false; $('total').textContent = '';
}
function schedule() {
  revision++;
  blob = null; setActions(false);
  clearTimeout(timer);
  timer = setTimeout(() => { pending = true; void update(); }, 400);
}
async function update() {
  if (running || logoLoading || !pending) return;
  pending = false; running = true;
  const job = revision;
  try {
    const raw = getRaw();
    const normalized = normalizeDocument(raw);
    status.textContent = 'Generando vista previa…';
    const next = await createPdfBlob(raw, logo);
    if (job !== revision) return;
    blob = next; filename = documentFilename(raw);
    preview.update(next);
    $('pdf-preview').hidden = false; $('preview-empty').hidden = true;
    $('total').textContent = `Total: ${normalized.currency} ${formatAmount(normalized.total)}` +
      (normalized.type === 'quote' ? '' : ` · Saldo: ${formatAmount(normalized.balance)}`);
    status.textContent = 'Documento listo para descargar.';
    setActions(true);
  } catch(error) {
    if (job === revision) { clearResult(); status.textContent = error.message || 'No se pudo generar el documento.'; }
  } finally {
    running = false;
    if (pending && !logoLoading) void update();
  }
}
function fill(data) {
  form.reset(); logo = null; $('logo').value = '';
  logoRevision++; logoLoading = false;
  for (const [key, value] of Object.entries(data)) {
    if (key === 'items') continue;
    if (key === 'signature') { form.elements.signature.checked = value; continue; }
    if (key === 'issuer' || key === 'client') {
      for (const [field, v] of Object.entries(value)) { const el = form.elements.namedItem(`${key}.${field}`); if (el) el.value = v; }
    } else { const el = form.elements.namedItem(key); if (el) el.value = value; }
  }
  lines.replaceChildren();
  data.items.forEach(addLine);
  applyType(); schedule();
}
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', event => { if (event.target.id !== 'logo') { applyType(); schedule(); } });
form.addEventListener('change', event => { if (event.target.id !== 'logo') { applyType(); schedule(); } });
$('add-line').addEventListener('click', () => { addLine(); schedule(); });
lines.addEventListener('click', event => {
  if (!event.target.matches('[data-remove]')) return;
  event.target.closest('.line-item').remove();
  if (!lines.children.length) addLine();
  $('add-line').disabled = false; schedule();
});
$('load-example').addEventListener('click', () => fill(makeExample(type.value)));
$('logo').addEventListener('change', async event => {
  const file = event.target.files[0]; const job = ++logoRevision;
  logo = null;
  if (!file) { logoLoading = false; schedule(); return; }
  logoLoading = true; revision++; setActions(false); status.textContent = 'Procesando logo…';
  try {
    const result = await prepareLogo(file);
    if (job === logoRevision) logo = result;
  } catch(error) {
    if (job === logoRevision) { event.target.value = ''; clearResult(); status.textContent = error.message; return; }
  } finally { if (job === logoRevision) logoLoading = false; }
  if (job === logoRevision) schedule();
});
$('clear-logo').addEventListener('click', () => {
  logoRevision++; logoLoading = false; logo = null; $('logo').value = ''; schedule();
});
$('download').addEventListener('click', () => { if (blob) downloadPdf(blob, filename); });
$('share').addEventListener('click', async () => {
  if (!blob) return;
  try { if (!await sharePdf(blob, filename)) status.textContent = 'Tu navegador descargó el archivo para que puedas compartirlo manualmente.'; }
  catch(error) { if (error.name !== 'AbortError') status.textContent = 'No se pudo compartir. Utiliza Descargar PDF.'; }
});
window.addEventListener('pagehide', () => preview.clear());
type.value = 'rental'; form.elements.issueDate.value = localDate(); addLine(); applyType();
