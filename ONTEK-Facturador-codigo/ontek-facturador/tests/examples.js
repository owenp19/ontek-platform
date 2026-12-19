import { writeFile, mkdir } from 'node:fs/promises';
import { createDocumentPdf, DOCUMENT_TYPES } from '../src/index.js';
import { makeExample } from './fixtures.js';
await mkdir(new URL('../ejemplos/', import.meta.url), { recursive: true });
for (const type of Object.keys(DOCUMENT_TYPES)) {
  const bytes = await createDocumentPdf(makeExample(type));
  await writeFile(new URL(`../ejemplos/${type}.pdf`, import.meta.url), bytes);
}
