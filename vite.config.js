import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        servicios: fileURLToPath(new URL('./pages/servicios/index.html', import.meta.url)),
        portafolio: fileURLToPath(new URL('./pages/portafolio/index.html', import.meta.url)),
        herramientas: fileURLToPath(new URL('./pages/herramientas/index.html', import.meta.url)),
        herramientasFacturador: fileURLToPath(new URL('./pages/herramientas/facturador/index.html', import.meta.url)),
        contacto: fileURLToPath(new URL('./pages/contacto/index.html', import.meta.url)),
        nosotros: fileURLToPath(new URL('./pages/nosotros/index.html', import.meta.url))
      }
    }
  },
  server: {
    port: 5173,
    strictPort: true
  },
  preview: {
    port: 4173,
    strictPort: true
  }
});

