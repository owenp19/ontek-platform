import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  EquirectangularReflectionMapping,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  RingGeometry,
  Scene,
  SRGBColorSpace,
  Timer,
  WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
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

function createEnvironmentMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const base = ctx.createLinearGradient(0, 0, 0, canvas.height);
  base.addColorStop(0, '#1146b0');
  base.addColorStop(0.45, '#07245e');
  base.addColorStop(1, '#020b22');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 128, 64);

  const glow = (x, y, r, color) => {
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 64);
  };
  glow(28, 18, 28, 'rgba(36,233,175,0.85)');
  glow(98, 20, 30, 'rgba(10,108,244,0.9)');
  glow(64, 44, 22, 'rgba(0,175,225,0.45)');

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function rr(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function createLaptopScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 400;
  const ctx = c.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 640, 400);
  bg.addColorStop(0, '#041436');
  bg.addColorStop(1, '#082a66');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 640, 400);

  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, 640, 42);
  ['#0a6cf4', '#00afe1', '#24e9af'].forEach((color, i) => {
    ctx.beginPath(); ctx.arc(28 + i * 18, 21, 6, 0, TAU); ctx.fillStyle = color; ctx.fill();
  });
  ctx.fillStyle = '#9fdfff'; ctx.font = '600 15px system-ui, sans-serif';
  ctx.fillText('ONTEK  //  desarrollo digital', 96, 26);

  rr(ctx, 22, 62, 140, 312, 14, 'rgba(9, 34, 78, 0.9)', 'rgba(0,175,225,0.3)');
  ['Dashboard', 'Proyectos', 'Web / UI', 'Clientes'].forEach((label, i) => {
    rr(ctx, 36, 92 + i * 42, 112, 28, 8, i === 0 ? 'rgba(10,108,244,0.5)' : 'rgba(255,255,255,0.06)');
    ctx.fillStyle = i === 0 ? '#ffffff' : '#9fc5ea'; ctx.font = '500 13px system-ui, sans-serif';
    ctx.fillText(label, 50, 111 + i * 42);
  });

  rr(ctx, 180, 62, 438, 196, 16, 'rgba(3, 17, 44, 0.96)', 'rgba(0,175,225,0.42)');
  ctx.font = '14px ui-monospace, SFMono-Regular, monospace';
  const lines = [
    ['const ', '#00afe1'], ['ontek', '#24e9af'], [' = {', '#dff6ff'],
    ['\n  software: ', '#9fdfff'], ['"a medida"', '#07ccba'], [',', '#dff6ff'],
    ['\n  web: ', '#9fdfff'], ['"rápida + clara"', '#07ccba'], [',', '#dff6ff'],
    ['\n  diseno: ', '#9fdfff'], ['"premium"', '#24e9af'],
    ['\n};', '#dff6ff']
  ];
  let x = 202, y = 98;
  lines.forEach(([text, color]) => {
    if (text.startsWith('\n')) { x = 202; y += 28; text = text.slice(1); }
    ctx.fillStyle = color; ctx.fillText(text, x, y); x += ctx.measureText(text).width;
  });
  rr(ctx, 202, 214, 170, 8, 4, 'rgba(10,108,244,0.55)');
  rr(ctx, 384, 214, 120, 8, 4, 'rgba(36,233,175,0.45)');

  rr(ctx, 180, 274, 212, 100, 14, 'rgba(10,108,244,0.18)', 'rgba(10,108,244,0.45)');
  ctx.fillStyle = '#dff6ff'; ctx.font = '700 15px system-ui, sans-serif'; ctx.fillText('Software a medida', 198, 304);
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.font = '12px system-ui, sans-serif'; ctx.fillText('Sistemas claros y escalables', 198, 328);
  rr(ctx, 198, 346, 92, 10, 5, '#00afe1');

  rr(ctx, 406, 274, 212, 100, 14, 'rgba(7,204,186,0.14)', 'rgba(7,204,186,0.45)');
  ctx.fillStyle = '#dff6ff'; ctx.font = '700 15px system-ui, sans-serif'; ctx.fillText('Web & UI', 424, 304);
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.font = '12px system-ui, sans-serif'; ctx.fillText('Responsive y profesional', 424, 328);
  rr(ctx, 424, 346, 92, 10, 5, '#24e9af');

  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

function createTabletScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 320; c.height = 440;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#05183f'; ctx.fillRect(0, 0, 320, 440);

  rr(ctx, 20, 24, 280, 128, 18, 'rgba(10,108,244,0.24)', 'rgba(0,175,225,0.45)');
  ctx.fillStyle = '#e8f7ff'; ctx.font = '700 20px system-ui, sans-serif'; ctx.fillText('Diseño Web', 40, 66);
  ctx.fillStyle = '#9fdfff'; ctx.font = '13px system-ui, sans-serif'; ctx.fillText('UI moderna • responsive', 40, 92);
  rr(ctx, 40, 110, 120, 22, 11, '#00afe1');

  rr(ctx, 20, 170, 132, 118, 14, 'rgba(255,255,255,0.05)', 'rgba(0,175,225,0.28)');
  rr(ctx, 34, 186, 104, 56, 8, 'rgba(10,108,244,0.35)');
  rr(ctx, 34, 252, 78, 8, 4, '#7fd4ff');
  rr(ctx, 168, 170, 132, 118, 14, 'rgba(255,255,255,0.05)', 'rgba(7,204,186,0.28)');
  ['#0a6cf4', '#00afe1', '#07ccba', '#24e9af'].forEach((color, i) => {
    ctx.beginPath(); ctx.arc(196 + i * 24, 214, 10, 0, TAU); ctx.fillStyle = color; ctx.fill();
  });
  rr(ctx, 184, 242, 100, 8, 4, '#9ff5e9');
  rr(ctx, 184, 258, 72, 8, 4, 'rgba(255,255,255,0.25)');

  rr(ctx, 20, 306, 280, 110, 14, 'rgba(6,26,64,0.92)', 'rgba(255,255,255,0.1)');
  ctx.beginPath(); ctx.moveTo(42, 386); ctx.bezierCurveTo(100, 320, 190, 410, 278, 332);
  ctx.strokeStyle = '#24e9af'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(42, 396); ctx.bezierCurveTo(110, 360, 180, 380, 278, 350);
  ctx.strokeStyle = '#0a6cf4'; ctx.lineWidth = 3; ctx.stroke();

  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

function createPhoneScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 220; c.height = 440;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#041436'; ctx.fillRect(0, 0, 220, 440);

  rr(ctx, 18, 36, 184, 112, 18, 'rgba(7,204,186,0.2)', 'rgba(36,233,175,0.45)');
  ctx.fillStyle = '#e8f7ff'; ctx.font = '700 20px system-ui, sans-serif'; ctx.fillText('ONTEK', 36, 76);
  ctx.fillStyle = '#9ff5e9'; ctx.font = '12px system-ui, sans-serif'; ctx.fillText('Soluciones digitales', 36, 98);
  rr(ctx, 36, 114, 90, 10, 5, '#24e9af');

  [168, 250, 332].forEach((y, i) => {
    rr(ctx, 18, y, 184, 68, 14, i === 1 ? 'rgba(10,108,244,0.24)' : 'rgba(255,255,255,0.06)', 'rgba(0,175,225,0.26)');
    rr(ctx, 34, y + 18, 96, 10, 5, '#7fd4ff');
    rr(ctx, 34, y + 36, 132, 8, 4, 'rgba(255,255,255,0.3)');
  });

  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

function createHoloTexture(title, subtitle, accent, chip) {
  const c = document.createElement('canvas');
  c.width = 320; c.height = 170;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 320, 170);

  rr(ctx, 6, 6, 308, 158, 20, 'rgba(4, 20, 56, 0.72)', accent);
  rr(ctx, 6, 6, 308, 158, 20, null, 'rgba(255,255,255,0.08)');
  ctx.beginPath(); ctx.arc(36, 44, 7, 0, TAU); ctx.fillStyle = accent; ctx.fill();
  ctx.fillStyle = '#eaf8ff'; ctx.font = '700 26px system-ui, sans-serif'; ctx.fillText(title, 56, 52);
  ctx.fillStyle = '#a8d9f2'; ctx.font = '500 16px system-ui, sans-serif'; ctx.fillText(subtitle, 28, 90);
  rr(ctx, 28, 112, 120, 28, 14, accent);
  ctx.fillStyle = '#03153d'; ctx.font = '700 13px system-ui, sans-serif'; ctx.fillText(chip, 46, 131);
  rr(ctx, 164, 118, 120, 8, 4, 'rgba(255,255,255,0.35)');
  rr(ctx, 164, 134, 84, 8, 4, accent);

  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

function makeGlowTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(10,108,244,0.55)');
  g.addColorStop(0.45, 'rgba(0,175,225,0.2)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

function disposeObject(root) {
  root.traverse((node) => {
    if (node.geometry) node.geometry.dispose();
    if (node.material) {
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((mat) => { if (mat.map) mat.map.dispose(); mat.dispose(); });
    }
  });
}

export async function createServiciosScene(container, { reducedMotion = false } = {}) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity 700ms ease';

  const scene = new Scene();
  const envTexture = createEnvironmentMap();
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.set(0, 0.25, 7.1);

  scene.add(new HemisphereLight(0x9fdfff, BRAND.navy, 1.2));
  const key = new DirectionalLight(0xffffff, 2.0);
  key.position.set(4.5, 5.5, 5.5);
  scene.add(key);
  const rimCyan = new PointLight(BRAND.cyan, 4.8, 18);
  rimCyan.position.set(-3.8, 2.2, 3.2);
  scene.add(rimCyan);
  const rimMint = new PointLight(BRAND.mint, 3.4, 16);
  rimMint.position.set(3.6, -1.4, 2.8);
  scene.add(rimMint);
  const backBlue = new PointLight(BRAND.electric, 2.8, 14);
  backBlue.position.set(0.5, 1.8, -3.5);
  scene.add(backBlue);

  const stage = new Group();
  scene.add(stage);

  // Background glow plane (subtle depth)
  const glowMat = new MeshBasicMaterial({ map: makeGlowTexture(), transparent: true, opacity: 0.85, depthWrite: false, blending: AdditiveBlending });
  const glowPlane = new Mesh(new PlaneGeometry(6.5, 6.5), glowMat);
  glowPlane.position.set(0.1, 0.1, -1.8);
  stage.add(glowPlane);

  // Load optimized GLB devices
  const loader = new GLTFLoader();
  const [laptopGltf, tabletGltf, phoneGltf] = await Promise.all([
    loader.loadAsync('/assets/models/laptop.glb'),
    loader.loadAsync('/assets/models/tablet.glb'),
    loader.loadAsync('/assets/models/smartphone.glb')
  ]);

  const laptop = laptopGltf.scene;
  const tablet = tabletGltf.scene;
  const phone = phoneGltf.scene;

  const screens = {
    'laptop-screen': createLaptopScreenTexture(),
    'tablet-screen': createTabletScreenTexture(),
    'phone-screen': createPhoneScreenTexture()
  };
  [laptop, tablet, phone].forEach((model) => {
    model.traverse((child) => {
      if (child.isMesh && screens[child.name]) {
        child.material = new MeshBasicMaterial({ map: screens[child.name] });
      }
    });
  });

  // Protagonist: laptop center, angled toward viewer
  laptop.scale.setScalar(1.05);
  laptop.position.set(-0.18, -0.72, 0.35);
  laptop.rotation.set(0.2, 0.42, -0.015);
  stage.add(laptop);

  // Secondary devices (independent depth/motion)
  tablet.scale.setScalar(0.72);
  tablet.position.set(1.72, 0.42, -0.55);
  tablet.rotation.set(-0.1, -0.52, -0.16);
  stage.add(tablet);

  phone.scale.setScalar(0.74);
  phone.position.set(-1.78, -0.28, 0.85);
  phone.rotation.set(0.12, 0.56, 0.14);
  stage.add(phone);

  // Holographic panels (code / web UI / digital docs)
  const panelMatBase = { transparent: true, opacity: 0.95, side: DoubleSide, depthWrite: false };
  const holoDefs = [
    { title: '</> CÓDIGO', subtitle: 'Software y automatización', accent: '#00afe1', chip: 'DESARROLLO', pos: [-1.55, 1.22, -0.05], rot: [0.06, 0.28, -0.03], scale: 1.05 },
    { title: 'UI / WEB', subtitle: 'Diseño responsive y claro', accent: '#24e9af', chip: 'EXPERIENCIA', pos: [1.62, -0.92, 0.72], rot: [-0.05, -0.34, 0.04], scale: 0.98 },
    { title: 'PDF / BRAND', subtitle: 'Portafolios y piezas digitales', accent: '#0a6cf4', chip: 'IDENTIDAD', pos: [0.32, 1.58, -0.62], rot: [0.12, -0.1, 0.02], scale: 0.92 }
  ];
  const holoPanels = holoDefs.map((def) => {
    const tex = createHoloTexture(def.title, def.subtitle, def.accent, def.chip);
    const mesh = new Mesh(new PlaneGeometry(1.36, 0.72), new MeshBasicMaterial({ ...panelMatBase, map: tex }));
    mesh.position.set(...def.pos);
    mesh.rotation.set(...def.rot);
    mesh.scale.setScalar(def.scale);
    mesh.userData.base = mesh.position.clone();
    mesh.userData.baseRot = mesh.rotation.clone();
    stage.add(mesh);
    return mesh;
  });

  // Glass/metal accent frames behind panels for depth
  const frameGeo = new RoundedBoxGeometry(1.44, 0.8, 0.03, 2, 0.06);
  const frameMat = new MeshPhysicalMaterial({
    color: new Color(BRAND.deep),
    metalness: 0.75,
    roughness: 0.18,
    transparent: true,
    opacity: 0.28,
    transmission: 0.15,
    envMapIntensity: 1.1
  });
  const frames = holoPanels.map((panel, i) => {
    const frame = new Mesh(frameGeo, frameMat);
    frame.position.copy(panel.position);
    frame.position.z -= 0.05;
    frame.rotation.copy(panel.rotation);
    frame.scale.copy(panel.scale);
    frame.userData.base = frame.position.clone();
    frame.userData.phase = i * 1.7;
    stage.add(frame);
    return frame;
  });

  // Digital orbit rings
  const ringGeo = new RingGeometry(2.35, 2.39, 96);
  const ringMat = new MeshBasicMaterial({ color: BRAND.cyan, transparent: true, opacity: 0.22, side: DoubleSide, depthWrite: false });
  const ringA = new Mesh(ringGeo, ringMat);
  ringA.rotation.set(1.22, 0.28, -0.18);
  stage.add(ringA);
  const ringB = new Mesh(new RingGeometry(2.85, 2.88, 96), new MeshBasicMaterial({ color: BRAND.turquoise, transparent: true, opacity: 0.16, side: DoubleSide, depthWrite: false }));
  ringB.rotation.set(1.4, -0.4, 0.35);
  stage.add(ringB);

  // Floating tech cubes / nodes
  const cubeGeo = new RoundedBoxGeometry(0.18, 0.18, 0.18, 2, 0.04);
  const cubeMat = new MeshStandardMaterial({ color: BRAND.cyan, metalness: 0.72, roughness: 0.2, emissive: new Color(BRAND.electric), emissiveIntensity: 0.5, envMapIntensity: 1.0 });
  const nodes = [
    [-2.15, 0.82, -0.15, 1],
    [2.18, 1.25, -0.35, 0.9],
    [0.95, -1.42, 0.35, 0.85],
    [-0.9, 1.62, 0.2, 0.7]
  ].map(([x, y, z, s]) => {
    const m = new Mesh(cubeGeo, cubeMat);
    m.position.set(x, y, z);
    m.scale.setScalar(s);
    m.userData.baseY = y;
    m.userData.phase = x + y;
    stage.add(m);
    return m;
  });

  // Small accent spheres
  const sphereGeo = new RoundedBoxGeometry(0.08, 0.08, 0.08, 1, 0.04); // tiny diamond-like cubes (cheap)
  const dotMat = new MeshBasicMaterial({ color: BRAND.mint });
  const dots = [
    [-0.62, 1.42, 0.5],
    [2.05, -0.2, 0.2],
    [-1.9, -0.95, 0.15]
  ].map(([x, y, z]) => {
    const d = new Mesh(sphereGeo, dotMat);
    d.position.set(x, y, z);
    d.rotation.set(0.6, 0.6, 0);
    d.userData.baseY = y;
    stage.add(d);
    return d;
  });

  // Particle field
  const count = 64;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * TAU * 3.2;
    const r = 2.2 + (i % 7) * 0.36;
    positions[i * 3] = Math.cos(a) * r;
    positions[i * 3 + 1] = ((i % 9) - 4) * 0.46;
    positions[i * 3 + 2] = Math.sin(a) * r * 0.72;
  }
  const pGeo = new BufferGeometry();
  pGeo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  const particles = new Points(pGeo, new PointsMaterial({ color: 0x8fe7ff, size: 0.042, transparent: true, opacity: 0.7, blending: AdditiveBlending, depthWrite: false }));
  stage.add(particles);

  container.appendChild(renderer.domElement);

  const resize = () => {
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const maxDpr = width < 640 ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = width < 520 ? 8.0 : 7.1;
    camera.updateProjectionMatrix();
  };

  const timer = new Timer();
  let running = false;
  let rafId = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let currentX = 0;
  let currentY = 0;
  let intro = 0;

  const base = {
    laptopY: laptop.position.y,
    tabletY: tablet.position.y,
    phoneY: phone.position.y,
    stageY: 0
  };

  const renderFrame = (deltaLimit = 0.05) => {
    timer.update();
    const delta = Math.min(timer.getDelta(), deltaLimit);
    const t = timer.getElapsed();
    intro = Math.min(intro + delta * 0.9, 1);
    const easeIntro = 1 - Math.pow(1 - intro, 3);

    currentX += (parallaxX - currentX) * 0.05;
    currentY += (parallaxY - currentY) * 0.05;

    stage.rotation.y = (1 - easeIntro) * -0.35 + currentX * 0.16 + Math.sin(t * 0.18) * 0.02;
    stage.rotation.x = (1 - easeIntro) * 0.08 - currentY * 0.09;
    stage.position.y = base.stageY + Math.sin(t * 0.45) * 0.04;

    laptop.position.y = base.laptopY + Math.sin(t * 0.85) * 0.055;
    laptop.rotation.y = 0.42 + Math.sin(t * 0.5) * 0.05 + currentX * 0.04;
    laptop.rotation.x = 0.2 - currentY * 0.03;

    tablet.position.y = base.tabletY + Math.sin(t * 1.1 + 1.1) * 0.085;
    tablet.rotation.y = -0.52 + Math.cos(t * 0.62) * 0.07;
    tablet.rotation.x = -0.1 - Math.sin(t * 0.5 + 0.4) * 0.03;

    phone.position.y = base.phoneY + Math.sin(t * 1.25 + 2.2) * 0.095;
    phone.rotation.y = 0.56 + Math.sin(t * 0.72) * 0.08;
    phone.rotation.z = 0.14 + Math.sin(t * 0.6) * 0.02;

    holoPanels.forEach((panel, i) => {
      panel.position.y = panel.userData.base.y + Math.sin(t * 0.95 + i * 1.5) * 0.075;
      panel.position.x = panel.userData.base.x + Math.cos(t * 0.4 + i) * 0.03;
      panel.rotation.y = panel.userData.baseRot.y + Math.sin(t * 0.55 + i) * 0.04;
      const frame = frames[i];
      frame.position.copy(panel.position);
      frame.position.z -= 0.05;
      frame.rotation.copy(panel.rotation);
    });

    nodes.forEach((node, i) => {
      node.position.y = node.userData.baseY + Math.sin(t * 1.2 + node.userData.phase) * 0.085;
      node.rotation.x = t * 0.35 + i;
      node.rotation.y = t * 0.5 + i * 0.7;
    });
    dots.forEach((d, i) => {
      d.position.y = d.userData.baseY + Math.cos(t * 1.1 + i * 1.7) * 0.07;
      d.rotation.y = t * 0.4;
    });

    ringA.rotation.z = -0.18 + t * 0.05;
    ringB.rotation.z = 0.35 - t * 0.035;
    particles.rotation.y = t * 0.03;
    glowPlane.material.opacity = 0.65 + Math.sin(t * 0.8) * 0.1;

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
    timer.update();
    renderFrame();
    renderer.render(scene, camera);
  };

  const onPointerMove = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const hero = container.closest('.hero, .page-hero') || container;
    const rect = hero.getBoundingClientRect();
    parallaxX = Math.min(Math.max(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1), 1);
    parallaxY = Math.min(Math.max(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1), 1);
  };
  const onPointerLeave = () => { parallaxX = 0; parallaxY = 0; };

  const hero = container.closest('.hero, .page-hero');
  if (!reducedMotion && hero) {
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);
  }

  const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(container);
  resize();
  // first paint (hidden) then fade in
  renderer.render(scene, camera);
  requestAnimationFrame(() => { renderer.domElement.style.opacity = '1'; });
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
      disposeObject(scene);
      envTexture.dispose();
      glowMat.map?.dispose();
      glowMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}

