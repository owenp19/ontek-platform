import {
  DOCUMENT_TYPES, MAX_ROWS, normalizeDocument, formatAmount, prepareLogo,
  createPdfBlob, documentFilename, downloadPdf, sharePdf, bindPdfPreview,
} from '../tools/facturador/index.js';
import { t } from '../../i18n/index.js';

const EXAMPLES = {
  rental: {
    type: 'rental', language: 'es', currency: 'COP', number: 'MUESTRA-001', issueDate: '2026-12-07',
    issuer: { name: 'Propietario de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    client: { name: 'Cliente de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    items: [{ description: 'Pago de arriendo mes de noviembre', quantity: '1', unitPrice: '700000' }],
    discountType: 'percent', discount: '0', received: '700000', paymentMethod: 'Transferencia', paymentDate: '2026-12-07',
    signature: true, notes: 'Documento de muestra. Datos y valores ficticios.', property: '', period: 'Noviembre de 2026'
  },
  commerce: {
    type: 'commerce', language: 'es', currency: 'COP', number: 'MUESTRA-001', issueDate: '2026-12-18',
    issuer: { name: 'Comercio de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    client: { name: 'Cliente de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    items: [{ description: 'Agendas de escritorio', quantity: '2', unit: 'unidad', unitPrice: '35000' }, { description: 'Bolígrafos', quantity: '3', unit: 'unidad', unitPrice: '5000' }],
    discountType: 'fixed', discount: '5000', received: '80000', paymentMethod: 'Transferencia', paymentDate: '2026-12-18', signature: true, notes: 'Documento de muestra. Datos y valores ficticios.'
  },
  collection: {
    type: 'collection', language: 'es', currency: 'COP', number: 'MUESTRA-001', issueDate: '2026-12-18',
    issuer: { name: 'Emisor de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    client: { name: 'Cliente de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    items: [{ description: 'Diseño de folleto digital', quantity: '1', unitPrice: '180000' }],
    discountType: 'percent', discount: '0', received: '0', paymentMethod: 'Transferencia', paymentDate: '2026-12-18', signature: true, notes: 'Documento de muestra. Datos y valores ficticios.', dueDate: '2026-12-28'
  },
  quote: {
    type: 'quote', language: 'es', currency: 'COP', number: 'MUESTRA-001', issueDate: '2026-12-18',
    issuer: { name: 'Emisor de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    client: { name: 'Cliente de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    items: [{ description: 'Portafolio digital PDF', quantity: '1', unitPrice: '280000' }, { description: 'Flyer promocional', quantity: '1', unitPrice: '90000' }],
    discountType: 'fixed', discount: '20000', received: '0', paymentMethod: '', paymentDate: '', signature: true, notes: 'Documento de muestra. Datos y valores ficticios.', dueDate: '2026-12-28'
  },
  tourism: {
    type: 'tourism', language: 'es', currency: 'COP', number: 'MUESTRA-001', issueDate: '2026-12-18',
    issuer: { name: 'Agencia de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    client: { name: 'Cliente de ejemplo', id: '', phone: '', address: 'Dirección de ejemplo', city: 'San Andrés, Colombia' },
    rnt: '', booking: 'MUESTRA-001', serviceStart: '2026-12-20', startTime: '09:00', meetingPoint: 'Lugar acordado con la agencia', adults: '2', children: '1',
    items: [{ description: 'Tour por la bahía - Adulto', quantity: '2', unit: 'persona', unitPrice: '95000' }, { description: 'Tour por la bahía - Niño', quantity: '1', unit: 'persona', unitPrice: '70000' }, { description: 'Alquiler de moto', quantity: '1', unit: 'día', unitPrice: '60000' }],
    discountType: 'percent', discount: '0', received: '100000', paymentMethod: 'Transferencia', paymentDate: '2026-12-18', signature: true, notes: 'Documento de muestra. Datos y valores ficticios.'
  }
};

const $ = (id) => document.getElementById(id);

export function initFacturador() {
  const form = $('facturador-form');
  if (!form) return;
  const type = $('document-type');
  const lines = $('facturador-lines');
  const status = $('facturador-status');
  const totalOut = $('facturador-total');
  const previewFrame = $('facturador-preview');
  const previewEmpty = $('facturador-preview-empty');
  const openLink = $('facturador-open');
  const downloadBtn = $('facturador-download');
  const shareBtn = $('facturador-share');
  const addLineBtn = $('facturador-add-line');
  const loadExampleBtn = $('facturador-example');
  const logoInput = $('facturador-logo');
  const clearLogoBtn = $('facturador-clear-logo');

  const preview = bindPdfPreview(previewFrame, openLink);
  let logo = null;
  let logoLoading = false;
  let logoRevision = 0;
  let blob = null;
  let filename = '';
  let revision = 0;
  let timer = 0;
  let running = false;
  let pending = false;

  for (const [value, label] of Object.entries(DOCUMENT_TYPES)) {
    type.add(new Option(label.es, value));
  }

  function addLine(data = {}) {
    if (lines.children.length >= MAX_ROWS) return;
    const frag = $('facturador-line-template').content.cloneNode(true);
    for (const field of frag.querySelectorAll('[data-field]')) {
      if (data[field.dataset.field] != null) field.value = data[field.dataset.field];
    }
    lines.append(frag);
    addLineBtn.disabled = lines.children.length >= MAX_ROWS;
  }

  function applyType() {
    for (const part of form.querySelectorAll('[data-types]')) {
      const active = part.dataset.types.split(' ').includes(type.value);
      part.hidden = !active;
      for (const control of part.querySelectorAll('input, select, textarea, button')) {
        control.disabled = !active;
      }
    }
  }

  function localDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getRaw() {
    const fields = new FormData(form);
    const raw = Object.fromEntries(fields);
    raw.signature = form.elements.signature.checked;
    for (const role of ['issuer', 'client']) {
      raw[role] = {};
      for (const key of ['name', 'id', 'phone', 'email', 'address', 'city']) {
        raw[role][key] = raw[`${role}.${key}`] || '';
        delete raw[`${role}.${key}`];
      }
    }
    raw.items = [...lines.children].map((row) => Object.fromEntries([...row.querySelectorAll('[data-field]')].map((field) => [field.dataset.field, field.value])));
    if (type.value === 'quote') { raw.received = '0'; raw.paymentMethod = ''; raw.paymentDate = ''; }
    if (!['quote', 'collection'].includes(type.value)) raw.dueDate = '';
    return raw;
  }

  function setActions(enabled) {
    downloadBtn.disabled = !enabled;
    shareBtn.disabled = !enabled;
  }

  function clearResult() {
    blob = null; filename = ''; setActions(false); preview.clear();
    previewFrame.hidden = true; previewEmpty.hidden = false; totalOut.textContent = '';
  }

  function schedule() {
    revision++;
    blob = null;
    setActions(false);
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
      status.textContent = t('Generando vista previa…');
      const next = await createPdfBlob(raw, logo);
      if (job !== revision) return;
      blob = next; filename = documentFilename(raw);
      preview.update(next);
      previewFrame.hidden = false; previewEmpty.hidden = true;
      totalOut.textContent = `${t('Total')}: ${normalized.currency} ${formatAmount(normalized.total)}` +
        (normalized.type === 'quote' ? '' : ` · ${t('Saldo')}: ${formatAmount(normalized.balance)}`);
      status.textContent = t('Documento listo para descargar.');
      setActions(true);
    } catch (error) {
      if (job === revision) { clearResult(); status.textContent = error.message || t('No se pudo generar el documento.'); }
    } finally {
      running = false;
      if (pending && !logoLoading) void update();
    }
  }

  function fill(data) {
    form.reset(); logo = null; if (logoInput) logoInput.value = '';
    logoRevision++; logoLoading = false;
    for (const [key, value] of Object.entries(data)) {
      if (key === 'items') continue;
      if (key === 'signature') { form.elements.signature.checked = value; continue; }
      if (key === 'issuer' || key === 'client') {
        for (const [field, v] of Object.entries(value)) {
          const el = form.elements.namedItem(`${key}.${field}`);
          if (el) el.value = v;
        }
      } else {
        const el = form.elements.namedItem(key);
        if (el) el.value = value;
      }
    }
    lines.replaceChildren();
    (data.items || []).forEach(addLine);
    applyType(); schedule();
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', (event) => { if (event.target.id !== 'facturador-logo') { applyType(); schedule(); } });
  form.addEventListener('change', (event) => { if (event.target.id !== 'facturador-logo') { applyType(); schedule(); } });
  addLineBtn.addEventListener('click', () => { addLine(); schedule(); });
  lines.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-remove-line]');
    if (!btn) return;
    btn.closest('.facturador-line').remove();
    if (!lines.children.length) addLine();
    addLineBtn.disabled = false; schedule();
  });
  loadExampleBtn.addEventListener('click', () => fill(EXAMPLES[type.value] || EXAMPLES.rental));
  logoInput.addEventListener('change', async (event) => {
    const file = event.target.files[0]; const job = ++logoRevision;
    logo = null;
    if (!file) { logoLoading = false; schedule(); return; }
    logoLoading = true; revision++; setActions(false); status.textContent = t('Procesando logo…');
    try {
      const result = await prepareLogo(file);
      if (job === logoRevision) logo = result;
    } catch (error) {
      if (job === logoRevision) { event.target.value = ''; clearResult(); status.textContent = error.message; return; }
    } finally { if (job === logoRevision) logoLoading = false; }
    if (job === logoRevision) schedule();
  });
  clearLogoBtn.addEventListener('click', () => { logoRevision++; logoLoading = false; logo = null; logoInput.value = ''; schedule(); });
  downloadBtn.addEventListener('click', () => { if (blob) downloadPdf(blob, filename); });
  shareBtn.addEventListener('click', async () => {
    if (!blob) return;
    try {
      if (!await sharePdf(blob, filename)) status.textContent = t('Tu navegador descargó el archivo para que puedas compartirlo manualmente.');
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = t('No se pudo compartir. Utiliza Descargar PDF.');
    }
  });
  window.addEventListener('pagehide', () => preview.clear());

  const workspace = form.closest('[data-facturador-workspace]');
  const tabs = [...document.querySelectorAll('[data-facturador-tab]')];
  const mobileQuery = window.matchMedia('(max-width: 959px)');

  function selectTab(name, { focus = false, keepScroll = true } = {}) {
    if (!workspace) return;
    workspace.dataset.activeTab = name;
    tabs.forEach((tab) => {
      const active = tab.dataset.facturadorTab === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    if (keepScroll && mobileQuery.matches && workspace.getBoundingClientRect().top < 0) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      workspace.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.facturadorTab, { keepScroll: false }));
    tab.addEventListener('keydown', (event) => {
      const targets = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in targets)) return;
      event.preventDefault();
      const next = tabs[(targets[event.key] + tabs.length) % tabs.length];
      selectTab(next.dataset.facturadorTab, { focus: true, keepScroll: false });
    });
  });
  if (workspace) workspace.dataset.activeTab = 'form';

  type.value = 'rental';
  form.elements.issueDate.value = localDate();
  addLine();
  applyType();
}
