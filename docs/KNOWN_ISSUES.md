# KNOWN_ISSUES.md

| ID | Fecha | Estado | Descripción | Impacto | Mitigación |
|---|---|---|---|---|---|
| KI-001 | 2026-12-04 | Cerrado | No existía código de aplicación en FASE 0. | — | Home implementada y validada hasta FASE 3.2; backend/BD siguen fuera de alcance. |
| KI-002 | 2026-12-04 | Cerrado | Paleta/activos de marca no estaban en el repo. | — | Paleta, logotipos, isotipo, Poppins y Remix Icon integrados y documentados. |
| KI-003 | 2026-12-04 | Abierto (informativo) | Datos legales/locales (NIT/dirección exacta/avisos) no confirmados. | No se pueden publicar datos legales/SEO local exactos. | Solicitar datos confirmados; no inventar. |
| KI-004 | 2026-12-05 | Abierto (informativo) | Vite advierte que el chunk diferido de Three.js supera 500 kB minificado. | Peso del chunk 3D (583.86 kB; 146.60 kB gzip), fuera de la carga inicial. | Carga diferida, pausa fuera de viewport y fallback CSS en equipos sin WebGL o con render por software. |
- **Poppins:** archivos WOFF2 locales presentes en `public/assets/fonts/poppins/` con licencia OFL 1.1.
- **Remix Icon:** `remixicon@4.9.1` agregado (devDependency) para iconografía oficial; usar Line default / Fill activo. Sin mezclar librerías.
- **Composer audit:** ejecutado con `C:\php84\php.exe C:\composer\composer.phar audit` => sin advisories.
