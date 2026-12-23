import { createDocumentPdf } from './pdf.js';
import { normalizeDocument } from './model.js';

/** Solo archivos PNG/JPEG locales; no se guardan ni se envían al servidor. */
export async function prepareLogo(file) {
  if (!file || !['image/png', 'image/jpeg'].includes(file.type) || file.size > 4_000_000) {
    throw new Error('Selecciona un logo PNG o JPG de máximo 4 MB.');
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth > 10000 || image.naturalHeight > 10000) throw new Error('Dimensiones del logo no admitidas.');
    const scale = Math.min(1, 600 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('No se pudo procesar el logo.');
    return { format: 'png', bytes: new Uint8Array(await blob.arrayBuffer()) };
  } finally { URL.revokeObjectURL(url); }
}

export async function createPdfBlob(raw, logo) {
  const bytes = await createDocumentPdf(raw, logo);
  return new Blob([bytes], { type: 'application/pdf' });
}
export function documentFilename(raw) {
  const d = normalizeDocument(raw);
  // No se incluyen nombre, identificación o teléfono del cliente en el nombre del archivo.
  const slug = (d.type + '-' + (d.number || d.issueDate)).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 65);
  return `ontek-${slug}.pdf`;
}
export function downloadPdf(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export async function sharePdf(blob, filename) {
  const file = new File([blob], filename, { type: 'application/pdf' });
  if (typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
    await navigator.share({ files: [file] });
    return true;
  }
  downloadPdf(blob, filename); return false;
}

/** Usa el mismo Blob para vista previa y descarga; libera la revisión anterior. */
export function bindPdfPreview(frame, link = null) {
  let url = '';
  return {
    update(blob) {
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      frame.src = url + '#toolbar=0&navpanes=0';
      if (link) link.href = url;
    },
    clear() {
      frame.removeAttribute('src');
      if (link) link.removeAttribute('href');
      if (url) URL.revokeObjectURL(url);
      url = '';
    }
  };
}
