import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  EquirectangularReflectionMapping,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  SRGBColorSpace,
  Timer,
  TorusGeometry,
  WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { watchThreeTheme } from './theme-tint.js';

const TAU = Math.PI * 2;
const BRAND = {
  navy: 0x03153d,
  deep: 0x052a7f,
  royal: 0x0d52e2,
  electric: 0x0a6cf4,
  cyan: 0x00afe1,
  turquoise: 0x07ccba,
  mint: 0x24e9af
};

const DESIGN_WIDTH = 6.5;
const DESIGN_HEIGHT = 4.4;

function createEnvironmentMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#1250c8');
  grad.addColorStop(0.45, '#06245a');
  grad.addColorStop(1, '#020d26');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  const spot = (x, y, radius, color) => {
    const g = ctx.createRadialGradient(x, y, 2, x, y, radius);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
  };
  spot(56, 30, 58, 'rgba(0, 175, 225, 0.95)');
  spot(196, 40, 62, 'rgba(36, 233, 175, 0.85)');
  spot(128, 92, 66, 'rgba(10, 108, 244, 0.5)');

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function wrapTexture(canvas) {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function drawRoundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

// Card that emerges from the envelope.
function createMessageCardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 360, 240);
  bg.addColorStop(0, '#0a2a66');
  bg.addColorStop(1, '#04163e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 360, 240);

  ctx.fillStyle = '#24e9af';
  ctx.fillRect(26, 26, 40, 4);
  ctx.fillStyle = '#dff6ff';
  ctx.font = '800 30px system-ui, sans-serif';
  ctx.fillText('Hablemos', 26, 76);
  ctx.fillStyle = '#9fdfff';
  ctx.font = '600 14px system-ui, sans-serif';
  ctx.fillText('Tu idea merece una respuesta clara.', 26, 102);

  [126, 148, 170].forEach((y, idx) => {
    drawRoundRect(ctx, 26, y, idx === 2 ? 190 : 268, 7, 3.5, 'rgba(223, 246, 255, 0.3)');
  });

  ctx.beginPath();
  ctx.arc(296, 186, 26, 0, TAU);
  ctx.fillStyle = 'rgba(36, 233, 175, 0.18)';
  ctx.fill();
  ctx.strokeStyle = '#24e9af';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#24e9af';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(285, 187);
  ctx.lineTo(293, 195);
  ctx.lineTo(308, 177);
  ctx.stroke();

  ctx.fillStyle = '#7ff3de';
  ctx.font = '700 12px system-ui, sans-serif';
  ctx.fillText('ONTEK · COMUNICACIÓN DIGITAL', 26, 208);

  return wrapTexture(canvas);
}

// Holographic side panel.
function makeLabelTexture(lines, accent = '#24e9af') {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(4, 20, 54, 0.86)';
  ctx.strokeStyle = 'rgba(0, 175, 225, 0.72)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(6, 6, 308, 188, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.fillRect(24, 26, 34, 4);
  ctx.fillStyle = '#dff6ff';
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillText(lines[0], 24, 72);
  ctx.fillStyle = '#9fdfff';
  ctx.font = '600 16px system-ui, sans-serif';
  ctx.fillText(lines[1] || '', 24, 104);
  if (lines[2]) {
    ctx.fillStyle = '#7ff3de';
    ctx.font = '600 14px system-ui, sans-serif';
    ctx.fillText(lines[2], 24, 128);
  }

  drawRoundRect(ctx, 24, 148, 148, 6, 3, 'rgba(223, 246, 255, 0.24)');
  drawRoundRect(ctx, 24, 162, 112, 6, 3, 'rgba(223, 246, 255, 0.16)');
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(292, 158, 8, 0, TAU);
  ctx.fill();

  return wrapTexture(canvas);
}

function createBlobTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(2, 10, 28, 0.6)');
  grad.addColorStop(0.55, 'rgba(2, 10, 28, 0.3)');
  grad.addColorStop(1, 'rgba(2, 10, 28, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return wrapTexture(canvas);
}

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, 'rgba(36, 233, 175, 0.85)');
  grad.addColorStop(0.4, 'rgba(0, 175, 225, 0.4)');
  grad.addColorStop(1, 'rgba(0, 175, 225, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return wrapTexture(canvas);
}

const easeOutCubic = (value) => 1 - (1 - value) ** 3;
const clamp01 = (value) => Math.min(1, Math.max(0, value));

function disposeScene(scene, renderer, textures) {
  scene.traverse((node) => {
    if (node.geometry) node.geometry.dispose();
    if (node.material) {
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
    }
  });
  textures.forEach((texture) => texture?.dispose?.());
  renderer.dispose();
}

export function createContactoScene(container, { reducedMotion = false } = {}) {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const envTexture = createEnvironmentMap();
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(34, 1, 0.1, 40);

  scene.add(new HemisphereLight(0x9fdcff, BRAND.navy, 1.35));
  const key = new DirectionalLight(0xffffff, 2.05);
  key.position.set(3.8, 4.8, 5.2);
  scene.add(key);
  const fill = new PointLight(BRAND.cyan, 16, 18);
  fill.position.set(-3.2, 2.2, 2.8);
  scene.add(fill);
  const rim = new PointLight(BRAND.mint, 12, 16);
  rim.position.set(3.2, -1.4, 3.0);
  scene.add(rim);

  const stage = new Group();
  stage.position.y = 0.1;
  scene.add(stage);

  const cardTex = createMessageCardTexture();
  const panelTexA = makeLabelTexture(['MENSAJE', 'Proyecto digital', 'Respuesta cercana'], '#24e9af');
  const panelTexB = makeLabelTexture(['CONECTA', 'Ideas en acción', 'San Andrés'], '#00afe1');
  const blobTex = createBlobTexture();
  const glowTex = createGlowTexture();
  const textures = [envTexture, cardTex, panelTexA, panelTexB, blobTex, glowTex];

  const glassMat = new MeshPhysicalMaterial({
    color: new Color(0x0b3170),
    metalness: 0.24,
    roughness: 0.18,
    transmission: 0.1,
    thickness: 0.5,
    transparent: true,
    opacity: 0.96,
    envMapIntensity: 1.6,
    clearcoat: 0.72,
    clearcoatRoughness: 0.18,
    emissive: new Color(0x041a44),
    emissiveIntensity: 0.5
  });

  // 1. Envelope protagonist.
  const envelope = new Group();
  envelope.position.set(0, -0.42, 0);
  envelope.rotation.set(0.05, 0, 0);
  stage.add(envelope);

  const body = new Mesh(new RoundedBoxGeometry(2.9, 1.78, 0.2, 3, 0.06), glassMat);
  body.position.set(0, 0, -0.16);
  envelope.add(body);

  const innerPocket = new Mesh(
    new PlaneGeometry(2.7, 1.6),
    new MeshBasicMaterial({ color: 0x06204f, transparent: true, opacity: 0.96, side: DoubleSide })
  );
  innerPocket.position.set(0, 0, -0.045);
  envelope.add(innerPocket);

  // Front V-fold (classic envelope face).
  const frontShape = new Shape();
  frontShape.moveTo(-1.45, 0.89);
  frontShape.lineTo(1.45, 0.89);
  frontShape.lineTo(0, -0.12);
  frontShape.closePath();
  const frontFold = new Mesh(
    new ShapeGeometry(frontShape),
    new MeshStandardMaterial({
      color: new Color(0x0a3579),
      metalness: 0.55,
      roughness: 0.3,
      emissive: new Color(BRAND.deep),
      emissiveIntensity: 0.32
    })
  );
  frontFold.position.z = 0.13;
  envelope.add(frontFold);

  const frontEdges = new LineSegments(
    new EdgesGeometry(frontFold.geometry),
    new LineBasicMaterial({ color: BRAND.cyan, transparent: true, opacity: 0.62 })
  );
  frontEdges.position.z = 0.135;
  envelope.add(frontEdges);

  // Open flap, hinged on the top front edge: starts closed over the V-fold
  // and swings backwards behind the envelope during the entrance.
  const flapPivot = new Group();
  flapPivot.position.set(0, 0.89, 0.13);
  envelope.add(flapPivot);

  const flapShape = new Shape();
  flapShape.moveTo(-1.45, 0);
  flapShape.lineTo(1.45, 0);
  flapShape.lineTo(0, 1.12);
  flapShape.closePath();
  const flap = new Mesh(
    new ShapeGeometry(flapShape),
    new MeshStandardMaterial({
      color: new Color(0x051f4d),
      metalness: 0.6,
      roughness: 0.3,
      side: DoubleSide,
      emissive: new Color(BRAND.royal),
      emissiveIntensity: 0.16
    })
  );
  flap.position.z = -0.01;
  flapPivot.add(flap);

  const flapEdges = new LineSegments(
    new EdgesGeometry(flap.geometry),
    new LineBasicMaterial({ color: BRAND.mint, transparent: true, opacity: 0.7 })
  );
  flapPivot.add(flapEdges);

  // 2. Card emerging from the envelope.
  const messageCard = new Group();
  messageCard.position.set(0, 0.5, 0.1);
  stage.add(messageCard);

  const cardBody = new Mesh(
    new RoundedBoxGeometry(1.92, 1.26, 0.06, 3, 0.032),
    new MeshStandardMaterial({
      color: new Color(0x0b2f6a),
      metalness: 0.5,
      roughness: 0.26,
      emissive: new Color(0x062050),
      emissiveIntensity: 0.5
    })
  );
  messageCard.add(cardBody);

  const cardFace = new Mesh(
    new PlaneGeometry(1.76, 1.1),
    new MeshStandardMaterial({
      map: cardTex,
      emissive: new Color(0xffffff),
      emissiveMap: cardTex,
      emissiveIntensity: 0.5,
      metalness: 0.1,
      roughness: 0.4
    })
  );
  cardFace.position.z = 0.032;
  messageCard.add(cardFace);

  const cardHalo = new Mesh(
    new PlaneGeometry(2.6, 2),
    new MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.34,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
  cardHalo.position.z = -0.05;
  messageCard.add(cardHalo);

  // Light glow rising from the opening.
  const openingGlow = new Mesh(
    new PlaneGeometry(3.1, 1.9),
    new MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.55,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
  openingGlow.position.set(0, 0.42, 0.02);
  envelope.add(openingGlow);

  // 3. Holographic communication panels.
  const makeHoloPanel = (texture, width, height) => {
    const group = new Group();
    const face = new Mesh(
      new PlaneGeometry(width, height),
      new MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.94, side: DoubleSide })
    );
    group.add(face);
    const edges = new LineSegments(
      new EdgesGeometry(new PlaneGeometry(width, height)),
      new LineBasicMaterial({ color: BRAND.cyan, transparent: true, opacity: 0.65 })
    );
    group.add(edges);
    return group;
  };

  const holoA = makeHoloPanel(panelTexA, 1.06, 0.66);
  holoA.position.set(-2.4, 1.02, 0.22);
  holoA.rotation.set(0.04, 0.34, -0.03);
  stage.add(holoA);

  const holoB = makeHoloPanel(panelTexB, 1, 0.62);
  holoB.position.set(2.42, 0.72, 0.18);
  holoB.rotation.set(0.03, -0.34, 0.02);
  stage.add(holoB);

  // 4. Chat bubbles.
  function makeBubble(color, scale, accent) {
    const group = new Group();
    const mat = new MeshStandardMaterial({
      color: new Color(color),
      metalness: 0.35,
      roughness: 0.22,
      emissive: new Color(accent),
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: 0.95
    });
    const bubble = new Mesh(
      new RoundedBoxGeometry(0.78 * scale, 0.46 * scale, 0.18 * scale, 3, 0.12 * scale),
      mat
    );
    group.add(bubble);
    const tail = new Mesh(new SphereGeometry(0.1 * scale, 12, 12), mat);
    tail.position.set(-0.2 * scale, -0.28 * scale, 0);
    group.add(tail);
    const dotGeo = new SphereGeometry(0.035 * scale, 10, 10);
    const dotMat = new MeshBasicMaterial({ color: accent });
    [-0.14, 0, 0.14].forEach((x) => {
      const dot = new Mesh(dotGeo, dotMat);
      dot.position.set(x * scale, 0, 0.1 * scale);
      group.add(dot);
    });
    return group;
  }

  const bubbleL = makeBubble(0x08306a, 0.96, BRAND.cyan);
  bubbleL.position.set(-1.98, -0.72, 0.92);
  bubbleL.rotation.set(0.04, 0.26, 0.07);
  stage.add(bubbleL);

  const bubbleR = makeBubble(0x062a5a, 0.9, BRAND.mint);
  bubbleR.position.set(2.04, -0.86, 0.86);
  bubbleR.rotation.set(0.03, -0.26, -0.05);
  stage.add(bubbleR);

  const bubbleTop = makeBubble(0x072a60, 0.68, BRAND.turquoise);
  bubbleTop.position.set(1.86, 1.7, 0.02);
  bubbleTop.rotation.set(0.05, -0.18, 0.04);
  stage.add(bubbleTop);

  // 5. Luminous connected nodes.
  const nodePositions = [
    [-2.72, -1.1, -0.28],
    [2.74, -1.0, -0.22],
    [0, -1.8, 0.42],
    [-2.82, 0.2, -0.5],
    [2.84, 0.22, -0.44],
    [-1.24, 1.56, -0.6]
  ];
  const nodeGeo = new IcosahedronGeometry(0.09, 0);
  const nodes = nodePositions.map((p, i) => {
    const color = i % 2 ? BRAND.mint : BRAND.cyan;
    const node = new Mesh(
      nodeGeo,
      new MeshStandardMaterial({
        color: new Color(color),
        emissive: new Color(color),
        emissiveIntensity: 0.9,
        metalness: 0.5,
        roughness: 0.24
      })
    );
    node.position.set(p[0], p[1], p[2]);
    node.userData.baseY = p[1];
    node.userData.phase = i * 0.7;
    stage.add(node);
    return node;
  });

  const connections = [
    [-2.72, -1.1, -0.28, 0, -1.8, 0.42],
    [0, -1.8, 0.42, 2.74, -1.0, -0.22],
    [-2.72, -1.1, -0.28, -1.98, -0.72, 0.92],
    [2.74, -1.0, -0.22, 2.04, -0.86, 0.86],
    [-2.82, 0.2, -0.5, -2.4, 1.02, 0.22],
    [2.84, 0.22, -0.44, 2.42, 0.72, 0.18],
    [-2.4, 1.02, 0.22, -1.24, 1.56, -0.6],
    [2.42, 0.72, 0.18, 1.86, 1.7, 0.02],
    [-1.98, -0.72, 0.92, 0, 0.1, 0.3],
    [2.04, -0.86, 0.86, 0, 0.1, 0.3]
  ];
  const connectionMat = new LineBasicMaterial({ color: BRAND.cyan, transparent: true, opacity: 0.24 });
  const connectionGeo = new BufferGeometry();
  const connectionPoints = new Float32Array(connections.length * 6);
  connections.forEach((segment, idx) => {
    connectionPoints.set(segment, idx * 6);
  });
  connectionGeo.setAttribute('position', new Float32BufferAttribute(connectionPoints, 3));
  const connectionLines = new LineSegments(connectionGeo, connectionMat);
  stage.add(connectionLines);

  // Traveling light pulses along selected connections.
  const pulseGeo = new SphereGeometry(0.045, 10, 10);
  const pulseMat = new MeshBasicMaterial({
    color: BRAND.mint,
    transparent: true,
    opacity: 0.9,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const pulseDefs = [0, 4, 8].map((idx) => ({
    from: connections[idx].slice(0, 3),
    to: connections[idx].slice(3, 6),
    offset: idx * 0.33
  }));
  const pulses = pulseDefs.map((def) => {
    const mesh = new Mesh(pulseGeo, pulseMat);
    stage.add(mesh);
    return { mesh, ...def };
  });

  // 6. Orbit rings.
  const ringA = new Mesh(
    new TorusGeometry(2.42, 0.016, 10, 96),
    new MeshBasicMaterial({ color: BRAND.cyan, transparent: true, opacity: 0.26 })
  );
  ringA.rotation.set(Math.PI / 2.2, -0.18, 0);
  ringA.position.y = -0.18;
  stage.add(ringA);

  const ringB = new Mesh(
    new TorusGeometry(1.98, 0.012, 10, 96),
    new MeshBasicMaterial({ color: BRAND.turquoise, transparent: true, opacity: 0.2 })
  );
  ringB.rotation.set(Math.PI / 2.6, 0.44, 0);
  ringB.position.y = -0.08;
  stage.add(ringB);

  // 7. Particles.
  const pCount = 66;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i += 1) {
    const a = (i / pCount) * TAU * 3;
    const r = 2.35 + (i % 7) * 0.34;
    pPos[i * 3] = Math.cos(a) * r;
    pPos[i * 3 + 1] = ((i % 11) - 5) * 0.36;
    pPos[i * 3 + 2] = Math.sin(a) * r * 0.55;
  }
  const pGeo = new BufferGeometry();
  pGeo.setAttribute('position', new Float32BufferAttribute(pPos, 3));
  const particles = new Points(
    pGeo,
    new PointsMaterial({
      color: 0x8fefff,
      size: 0.04,
      transparent: true,
      opacity: 0.7,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
  stage.add(particles);

  // 8. Floating geometric accents.
  const miniGeo = new RoundedBoxGeometry(0.14, 0.14, 0.14, 1, 0.03);
  const minis = [
    [-1.2, 1.9, 0.26],
    [2.06, 1.48, -0.08],
    [0.14, -2.02, 0.88]
  ].map((p, i) => {
    const m = new Mesh(
      miniGeo,
      new MeshStandardMaterial({
        color: new Color(i === 1 ? BRAND.mint : BRAND.electric),
        emissive: new Color(BRAND.cyan),
        emissiveIntensity: 0.4,
        metalness: 0.82,
        roughness: 0.22
      })
    );
    m.position.set(p[0], p[1], p[2]);
    m.rotation.set(0.4, 0.6, 0.2);
    m.userData.baseY = p[1];
    m.userData.phase = i;
    stage.add(m);
    return m;
  });

  // 9. Soft contact shadows.
  const shadowMaterial = new MeshBasicMaterial({
    map: blobTex,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const addShadow = (x, y, z, scaleX, scaleY) => {
    const shadow = new Mesh(new PlaneGeometry(1, 1), shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(x, y, z);
    shadow.scale.set(scaleX, scaleY, 1);
    stage.add(shadow);
  };
  addShadow(0, -1.72, 0.2, 3.2, 1.25);
  addShadow(-1.98, -1.62, 0.95, 1.2, 0.62);
  addShadow(2.04, -1.62, 0.9, 1.2, 0.62);

  container.appendChild(renderer.domElement);

  const frameCamera = () => {
    const vFov = (camera.fov * Math.PI) / 180;
    const halfTan = Math.tan(vFov / 2);
    const distanceForHeight = DESIGN_HEIGHT / 2 / halfTan;
    const distanceForWidth = DESIGN_WIDTH / 2 / (halfTan * camera.aspect);
    camera.position.set(0, 0.16, Math.max(distanceForHeight, distanceForWidth));
    camera.lookAt(0, 0.02, 0);
    camera.updateProjectionMatrix();
  };

  const resize = () => {
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const maxDpr = w < 640 ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    frameCamera();
  };

  const onContextLost = (event) => {
    event.preventDefault();
  };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

  let running = false;
  let rafId = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let curX = 0;
  let curY = 0;

  const timer = new Timer();

  const floaters = [
    { object: holoA, baseY: holoA.position.y, baseRotY: holoA.rotation.y, amp: 0.075, speed: 0.9, phase: 0.3, delay: 0.3 },
    { object: holoB, baseY: holoB.position.y, baseRotY: holoB.rotation.y, amp: 0.08, speed: 1.0, phase: 1.2, delay: 0.4 },
    { object: bubbleL, baseY: bubbleL.position.y, baseRotY: bubbleL.rotation.y, amp: 0.09, speed: 1.25, phase: 2.1, delay: 0.5 },
    { object: bubbleR, baseY: bubbleR.position.y, baseRotY: bubbleR.rotation.y, amp: 0.085, speed: 1.15, phase: 3.0, delay: 0.6 },
    { object: bubbleTop, baseY: bubbleTop.position.y, baseRotY: bubbleTop.rotation.y, amp: 0.07, speed: 1.35, phase: 1.7, delay: 0.7 },
    { object: messageCard, baseY: messageCard.position.y, baseRotY: messageCard.rotation.y, amp: 0.045, speed: 0.85, phase: 0, delay: 0.1 }
  ];

  const animateAt = (elapsed) => {
    curX += (parallaxX - curX) * 0.055;
    curY += (parallaxY - curY) * 0.055;
    stage.rotation.y = curX * 0.14;
    stage.rotation.x = -curY * 0.08;

    // Envelope opening, then card emerging.
    const flapOpen = reducedMotion ? 1 : easeOutCubic(clamp01(elapsed / 1.05));
    flapPivot.rotation.x = Math.PI - flapOpen * (Math.PI + 2.5);

    const cardRise = reducedMotion ? 1 : easeOutCubic(clamp01((elapsed - 0.45) / 1.25));
    messageCard.position.y = 0.34 + cardRise * 1.0 + Math.sin(elapsed * 1.0) * 0.045;
    messageCard.position.z = 0.1 + cardRise * 0.06;
    messageCard.rotation.y = Math.sin(elapsed * 0.5) * 0.05;
    messageCard.rotation.z = (1 - cardRise) * -0.05;
    const cardScale = 0.88 + cardRise * 0.12;
    messageCard.scale.setScalar(cardScale);
    messageCard.visible = cardRise > 0.02;

    openingGlow.material.opacity = 0.18 + flapOpen * 0.42;

    floaters.forEach((item) => {
      const local = reducedMotion ? 1 : easeOutCubic(clamp01((elapsed - item.delay) / 0.9));
      item.object.position.y = item.baseY + Math.sin(elapsed * item.speed + item.phase) * item.amp - (1 - local) * 0.26;
      item.object.rotation.y = item.baseRotY + Math.sin(elapsed * item.speed * 0.6 + item.phase) * 0.05;
      const scale = 0.9 + local * 0.1;
      item.object.scale.setScalar(scale);
    });

    // Message card keeps its own scale (not multiplied twice).
    messageCard.scale.setScalar(cardScale);

    envelope.position.y = -0.42 + Math.sin(elapsed * 0.65) * 0.025;

    ringA.rotation.z += 0.0018;
    ringB.rotation.z -= 0.0015;
    particles.rotation.y = elapsed * 0.028;

    connectionMat.opacity = 0.16 + Math.sin(elapsed * 1.4) * 0.05;

    nodes.forEach((n) => {
      n.position.y = n.userData.baseY + Math.sin(elapsed * 1.3 + n.userData.phase) * 0.055;
      n.rotation.x += 0.009;
      n.rotation.y += 0.011;
    });

    minis.forEach((m) => {
      m.position.y = m.userData.baseY + Math.sin(elapsed * 1.1 + m.userData.phase) * 0.07;
      m.rotation.x += 0.009;
      m.rotation.y += 0.012;
    });

    pulses.forEach((pulse, idx) => {
      const t = (elapsed * 0.28 + pulse.offset + idx * 0.12) % 1;
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      pulse.mesh.position.set(
        pulse.from[0] + (pulse.to[0] - pulse.from[0]) * eased,
        pulse.from[1] + (pulse.to[1] - pulse.from[1]) * eased,
        pulse.from[2] + (pulse.to[2] - pulse.from[2]) * eased
      );
      pulse.mesh.material.opacity = 0.35 + Math.sin(t * Math.PI) * 0.55;
      pulse.mesh.visible = !reducedMotion;
    });
  };

  const renderFrame = () => {
    timer.update();
    animateAt(timer.getElapsed());
    renderer.render(scene, camera);
  };

  const loop = () => {
    rafId = requestAnimationFrame(loop);
    renderFrame();
  };

  const start = () => {
    if (running || reducedMotion) return;
    running = true;
    timer.reset();
    loop();
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  const renderOnce = () => {
    animateAt(reducedMotion ? 2.6 : 0);
    renderer.render(scene, camera);
  };

  const onPointerMove = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const hero = container.closest('.hero, .page-hero') || container;
    const rect = hero.getBoundingClientRect();
    parallaxX = Math.min(Math.max(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1), 1);
    parallaxY = Math.min(Math.max(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1), 1);
  };

  const onPointerLeave = () => {
    parallaxX = 0;
    parallaxY = 0;
  };

  const hero = container.closest('.hero, .page-hero');
  if (!reducedMotion && hero) {
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);
  }

  const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(container);
  resize();
  renderOnce();
  const unwatchTheme = watchThreeTheme(scene);

  return {
    mode: reducedMotion ? 'static' : 'animated',
    start,
    stop,
    renderOnce,
    dispose: () => {
      stop();
      unwatchTheme();
      timer.dispose();
      resizeObserver?.disconnect();
      hero?.removeEventListener('pointermove', onPointerMove);
      hero?.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeScene(scene, renderer, textures);
      renderer.domElement.remove();
    }
  };
}
