# ONTEK AI — Avatar robot 3D

## Decisión
La esfera/núcleo anterior se eliminó por completo. El asistente usa ahora un **robot
tecnológico original** como avatar, construido por código (sin GLB, sin IA generativa
de activos y sin dependencias nuevas). Decisión registrada como **D-024**.

## Composición
- Cabeza tridimensional con visor oscuro y ojos digitales expresivos.
- Antena con indicador luminoso y auriculares laterales.
- Torso metálico con panel de cristal, núcleo luminoso e indicadores.
- Brazos articulados (hombro, codo, muñeca) con manos de tres dedos.
- Base de soporte compacta con anillo y resplandor turquesa.
- Materiales metálicos/cristalinos; acentos cyan, turquesa y verde menta de la marca.
- Partículas ambientales ligeras (26 puntos) para profundidad, sin sobrecarga.

Implementación: `src/scripts/three/ai-core-scene.js` (Three.js ya instalado).

## Estados y sincronización real
| Estado | Animación | Cuándo se activa |
| --- | --- | --- |
| `idle` | Respiración, balanceo suave, parpadeo, seguimiento leve del cursor | Reposo real |
| `greeting` | Levanta la mano derecha y saluda | Al abrir el panel (2.6 s) |
| `listening` | Cabeza inclinada y atenta | Mientras el usuario escribe (temporal) |
| `thinking` | Mano hacia la cabeza + indicadores en secuencia | Petición en curso |
| `responding` | Gestos de manos y mayor brillo | Al recibir y mostrar la respuesta |
| `error` | Ojos entornados, tono ámbar | Error real de red/proveedor |

No se simulan estados: si el asistente no está configurado (`configurado: false`) no
se carga la escena y se mantiene el robot estático del fallback.

## Fallback y reduced motion
- **Sin WebGL / error de carga:** SVG del mismo robot (cabeza, torso, brazos), con
  parpadeo y pulso sutiles. Nunca vuelve a aparecer la esfera.
- **`prefers-reduced-motion: reduce`:** un fotograma estático del robot, sin bucle de
  animación; el fallback SVG también desactiva animaciones.
- **Lanzador cerrado:** cabeza de robot en SVG; botón tipo pod (no esfera).

## Rendimiento
- Carga diferida: el módulo se importa solo al abrir el panel y con el asistente
  configurado. Chunk propio `ai-core-scene-*.js` ≈ 8.8 kB (sin duplicar Three.js).
- Un único renderizador por widget; `pixelRatio` limitado a 1.5; `powerPreference:
  'low-power'`; geometrías primitivas reutilizadas.
- `dispose()` al cerrar: cancela frames, libera geometrías/materiales y elimina canvas.
- El seguimiento del cursor solo se activa con `pointer: fine`.

## Validación (2026-12-10)
- `pnpm run lint` OK; `pnpm run build` OK.
- `pnpm run test:e2e` **49/49** OK (incluye ONTEK AI: configuración pendiente, fallback
  sin WebGL, carga diferida/liberación, responsive 1440/768/428/375, axe WCAG 2.2 AA,
  reduced motion y ausencia de credenciales en el bundle).
- Producción verificada (HTTPS): `/`, `/pages/servicios/`, `/pages/portafolio/`,
  `/pages/contacto/`, `/pages/nosotros/` responden 200; sin desbordes en móvil; sin
  esfera/anillo en el DOM; robot SVG visible; única consola con error: `503` de
  `/api/ai/chat.php?status=1` (proveedor aún no configurado en el servidor).
- La escena WebGL del robot se valida en local con el endpoint simulado; en producción
  permanece el fallback hasta configurar el proveedor de IA.
