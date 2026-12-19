import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  EllipseCurve,
  EquirectangularReflectionMapping,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  Timer,
  Vector3,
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

// World box the camera is framed against. Every element stays inside it so
// nothing gets clipped between 375 px and 1440 px.
const DESIGN_WIDTH = 6.1;
const DESIGN_HEIGHT = 4.05;

function createEnvironmentMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#1150c8');
  grad.addColorStop(0.48, '#06205a');
  grad.addColorStop(1, '#020d26');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const spot = (x, y, radius, color) => {
    const g = ctx.createRadialGradient(x, y, 2, x, y, radius);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  spot(58, 34, 62, 'rgba(0, 175, 225, 0.95)');
  spot(192, 44, 66, 'rgba(36, 233, 175, 0.85)');
  spot(128, 96, 70, 'rgba(10, 108, 244, 0.55)');

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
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

function wrapTexture(canvas) {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makePill(ctx, x, y, w, h, fill) {
  drawRoundRect(ctx, x, y, w, h, h / 2, fill);
}

// Left page of the hero spread: case-study layout.
function createSpreadLeftTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 340;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 340, 480);
  bg.addColorStop(0, '#06255f');
  bg.addColorStop(1, '#031338');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 340, 480);

  ctx.fillStyle = '#7fd4ff';
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.letterSpacing = '3px';
  ctx.fillText('ONTEK · PORTAFOLIO', 26, 36);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(26, 48, 288, 1.5);

  const hero = ctx.createLinearGradient(26, 66, 314, 214);
  hero.addColorStop(0, 'rgba(10, 108, 244, 0.55)');
  hero.addColorStop(1, 'rgba(7, 204, 186, 0.32)');
  drawRoundRect(ctx, 26, 66, 288, 148, 16, hero, 'rgba(0, 175, 225, 0.55)');
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.beginPath();
  ctx.arc(272, 96, 34, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#dff6ff';
  ctx.font = '800 30px system-ui, sans-serif';
  ctx.fillText('DISEÑO', 44, 120);
  ctx.fillText('+ CÓDIGO', 44, 156);
  ctx.fillStyle = '#9ff5e9';
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText('PRODUCTOS DIGITALES REALES', 44, 186);
  makePill(ctx, 44, 194, 92, 8, 'rgba(36, 233, 175, 0.9)');

  const rows = [
    { y: 244, label: 'Sitio corporativo', tag: 'WEB', color: '#00afe1' },
    { y: 302, label: 'Sistema de reservas', tag: 'SOFTWARE', color: '#0a6cf4' },
    { y: 360, label: 'Catálogo PDF', tag: 'DISEÑO', color: '#24e9af' }
  ];
  rows.forEach((row) => {
    drawRoundRect(ctx, 26, row.y, 288, 46, 12, 'rgba(8, 32, 78, 0.9)', 'rgba(127, 212, 255, 0.22)');
    ctx.fillStyle = row.color;
    ctx.beginPath();
    ctx.arc(48, row.y + 23, 7, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#e6f6ff';
    ctx.font = '600 14px system-ui, sans-serif';
    ctx.fillText(row.label, 66, row.y + 27);
    ctx.fillStyle = 'rgba(127, 212, 255, 0.65)';
    ctx.font = '700 10px system-ui, sans-serif';
    ctx.fillText(row.tag, 248, row.y + 27);
  });

  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.fillText('01', 26, 452);
  ctx.fillText('GALERÍA DIGITAL', 226, 452);

  return wrapTexture(canvas);
}

// Right page of the hero spread: project thumbnail grid.
function createSpreadRightTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 340;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 340, 480);
  bg.addColorStop(0, '#031333');
  bg.addColorStop(1, '#052159');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 340, 480);

  ctx.fillStyle = '#dff6ff';
  ctx.font = '800 20px system-ui, sans-serif';
  ctx.fillText('MUESTRA CREATIVA', 26, 44);
  ctx.fillStyle = 'rgba(127, 212, 255, 0.7)';
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.fillText('CAPAS · MARCOS · DOCUMENTOS', 26, 66);

  const cards = [
    { x: 26, y: 86, accent: '#0a6cf4', title: 'Web UI' },
    { x: 176, y: 86, accent: '#00afe1', title: 'Landing' },
    { x: 26, y: 214, accent: '#07ccba', title: 'Branding' },
    { x: 176, y: 214, accent: '#24e9af', title: 'Catálogo' }
  ];
  cards.forEach((card, idx) => {
    drawRoundRect(ctx, card.x, card.y, 138, 112, 12, 'rgba(6, 24, 60, 0.95)', 'rgba(127, 212, 255, 0.25)');
    drawRoundRect(ctx, card.x + 10, card.y + 10, 118, 58, 8, 'rgba(10, 108, 244, 0.2)');
    if (idx % 2 === 0) {
      for (let i = 0; i < 3; i += 1) {
        drawRoundRect(ctx, card.x + 20, card.y + 22 + i * 12, 58 - i * 10, 5, 2.5, card.accent);
        drawRoundRect(ctx, card.x + 86, card.y + 22 + i * 12, 30, 5, 2.5, 'rgba(255,255,255,0.18)');
      }
    } else {
      ctx.strokeStyle = card.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(card.x + 22, card.y + 54);
      ctx.bezierCurveTo(card.x + 48, card.y + 22, card.x + 78, card.y + 66, card.x + 112, card.y + 30);
      ctx.stroke();
    }
    ctx.fillStyle = '#dff6ff';
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.fillText(card.title, card.x + 12, card.y + 92);
    ctx.fillStyle = card.accent;
    ctx.beginPath();
    ctx.arc(card.x + 122, card.y + 88, 4, 0, TAU);
    ctx.fill();
  });

  drawRoundRect(ctx, 26, 348, 288, 74, 14, 'rgba(7, 204, 186, 0.14)', 'rgba(36, 233, 175, 0.4)');
  ctx.fillStyle = '#9ff5e9';
  ctx.font = '700 14px system-ui, sans-serif';
  ctx.fillText('EXHIBICIÓN TRIDIMENSIONAL', 44, 380);
  ctx.fillStyle = 'rgba(223, 246, 255, 0.7)';
  ctx.font = '500 12px system-ui, sans-serif';
  ctx.fillText('Proyectos conceptuales y demostraciones', 44, 400);

  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.fillText('02', 296, 452);

  return wrapTexture(canvas);
}

// Floating website thumbnail.
function createSiteTexture(variant) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 220;
  const ctx = canvas.getContext('2d');
  const accent = variant === 'mint' ? '#24e9af' : variant === 'cyan' ? '#00afe1' : '#0a6cf4';

  const bg = ctx.createLinearGradient(0, 0, 320, 220);
  bg.addColorStop(0, '#04173f');
  bg.addColorStop(1, '#072a63');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 320, 220);

  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fillRect(0, 0, 320, 24);
  ['#0a6cf4', '#00afe1', '#24e9af'].forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(16 + idx * 12, 12, 3.4, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  });
  drawRoundRect(ctx, 62, 6, 190, 12, 6, 'rgba(255,255,255,0.12)');

  drawRoundRect(ctx, 16, 38, 176, 96, 12, 'rgba(10, 108, 244, 0.22)', `rgba(${variant === 'mint' ? '36, 233, 175' : '0, 175, 225'}, 0.45)`);
  drawRoundRect(ctx, 30, 54, 96, 11, 5.5, '#dff6ff');
  drawRoundRect(ctx, 30, 74, 136, 7, 3.5, 'rgba(255,255,255,0.42)');
  drawRoundRect(ctx, 30, 88, 118, 7, 3.5, 'rgba(255,255,255,0.28)');
  drawRoundRect(ctx, 30, 106, 66, 18, 9, accent);

  drawRoundRect(ctx, 204, 38, 100, 44, 10, 'rgba(255,255,255,0.06)', 'rgba(127,212,255,0.22)');
  drawRoundRect(ctx, 204, 90, 100, 44, 10, 'rgba(255,255,255,0.06)', 'rgba(127,212,255,0.22)');

  [16, 124, 232].forEach((x, idx) => {
    drawRoundRect(ctx, x, 148, 92, 56, 10, 'rgba(6, 26, 64, 0.95)', 'rgba(127, 212, 255, 0.18)');
    drawRoundRect(ctx, x + 12, 162, 52, 6, 3, idx === 1 ? accent : 'rgba(223,246,255,0.8)');
    drawRoundRect(ctx, x + 12, 176, 68, 5, 2.5, 'rgba(255,255,255,0.24)');
    drawRoundRect(ctx, x + 12, 188, 44, 5, 2.5, 'rgba(255,255,255,0.18)');
  });

  return wrapTexture(canvas);
}

// Graphic design poster.
function createPosterTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 300;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 300, 400);
  bg.addColorStop(0, '#041a48');
  bg.addColorStop(1, '#082a66');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 300, 400);

  ctx.strokeStyle = 'rgba(0, 175, 225, 0.35)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, i * 66);
    ctx.lineTo(300, i * 66);
    ctx.stroke();
  }

  ctx.fillStyle = '#dff6ff';
  ctx.font = '800 62px system-ui, sans-serif';
  ctx.fillText('Aa', 26, 94);
  ctx.fillStyle = '#24e9af';
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.fillText('IDENTIDAD VISUAL', 26, 122);

  ['#0a6cf4', '#00afe1', '#07ccba', '#24e9af'].forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(48 + idx * 58, 172, 20, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  });

  drawRoundRect(ctx, 26, 216, 248, 108, 14, 'rgba(10, 108, 244, 0.24)', 'rgba(0, 175, 225, 0.45)');
  ctx.fillStyle = 'rgba(223, 246, 255, 0.92)';
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillText('PIEZAS DIGITALES', 44, 250);
  ctx.fillStyle = 'rgba(223, 246, 255, 0.6)';
  ctx.font = '500 12px system-ui, sans-serif';
  ctx.fillText('Campañas · Flyers · Portadas', 44, 272);
  makePill(ctx, 44, 290, 74, 8, '#00afe1');

  drawRoundRect(ctx, 26, 344, 110, 32, 8, 'rgba(36, 233, 175, 0.16)', 'rgba(36, 233, 175, 0.4)');
  ctx.fillStyle = '#9ff5e9';
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.fillText('BRAND SYSTEM', 38, 364);

  return wrapTexture(canvas);
}

// Brochure / PDF spread page.
function createBrochureTexture(side) {
  const canvas = document.createElement('canvas');
  canvas.width = 240;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 240, 340);
  bg.addColorStop(0, '#051c4a');
  bg.addColorStop(1, '#07285e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 240, 340);

  if (side === 'left') {
    drawRoundRect(ctx, 18, 20, 204, 118, 12, 'rgba(10, 108, 244, 0.34)', 'rgba(0, 175, 225, 0.55)');
    ctx.fillStyle = '#dff6ff';
    ctx.font = '800 19px system-ui, sans-serif';
    ctx.fillText('PORTAFOLIO', 32, 62);
    ctx.fillStyle = '#9ff5e9';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText('CATÁLOGO PDF', 32, 86);
    makePill(ctx, 32, 102, 82, 12, '#07ccba');

    [156, 188, 220, 252].forEach((y, idx) => {
      drawRoundRect(ctx, 20, y, idx === 2 ? 154 : 200, 12, 6, 'rgba(255,255,255,0.13)');
    });
    drawRoundRect(ctx, 20, 284, 200, 38, 10, 'rgba(36,233,175,0.12)', 'rgba(36,233,175,0.34)');
  } else {
    drawRoundRect(ctx, 18, 20, 204, 84, 12, 'rgba(7, 204, 186, 0.18)', 'rgba(7, 204, 186, 0.45)');
    drawRoundRect(ctx, 32, 38, 96, 9, 4.5, '#9ff5e9');
    drawRoundRect(ctx, 32, 58, 154, 7, 3.5, 'rgba(255,255,255,0.34)');
    drawRoundRect(ctx, 32, 74, 128, 7, 3.5, 'rgba(255,255,255,0.22)');

    drawRoundRect(ctx, 18, 120, 96, 88, 10, 'rgba(6, 24, 60, 0.95)', 'rgba(0, 175, 225, 0.35)');
    drawRoundRect(ctx, 126, 120, 96, 88, 10, 'rgba(6, 24, 60, 0.95)', 'rgba(0, 175, 225, 0.35)');
    drawRoundRect(ctx, 18, 222, 204, 40, 10, 'rgba(10, 108, 244, 0.22)', 'rgba(10, 108, 244, 0.45)');
    drawRoundRect(ctx, 18, 276, 204, 46, 10, 'rgba(255,255,255,0.05)', 'rgba(127,212,255,0.2)');
  }

  return wrapTexture(canvas);
}

function createBlobTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(2, 10, 28, 0.55)');
  grad.addColorStop(0.55, 'rgba(2, 10, 28, 0.28)');
  grad.addColorStop(1, 'rgba(2, 10, 28, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return wrapTexture(canvas);
}

function createPanel(width, height, texture, frameColor, depth = 0.07) {
  const group = new Group();
  const frame = new Mesh(
    new RoundedBoxGeometry(width + 0.1, height + 0.1, depth, 1, 0.03),
    new MeshStandardMaterial({
      color: new Color(BRAND.navy),
      metalness: 0.82,
      roughness: 0.22,
      emissive: new Color(frameColor),
      emissiveIntensity: 0.24
    })
  );
  group.add(frame);

  const screen = new Mesh(
    new PlaneGeometry(width, height),
    new MeshStandardMaterial({
      map: texture,
      emissive: new Color(0xffffff),
      emissiveMap: texture,
      emissiveIntensity: 0.42,
      metalness: 0.12,
      roughness: 0.36
    })
  );
  screen.position.z = depth / 2 + 0.004;
  group.add(screen);

  const glowBar = new Mesh(
    new PlaneGeometry(width * 0.42, 0.018),
    new MeshBasicMaterial({ color: new Color(frameColor), transparent: true, opacity: 0.85 })
  );
  glowBar.position.set(0, -height / 2 - 0.075, depth / 2 + 0.006);
  group.add(glowBar);

  return group;
}

function createRail(rx, ry, color, opacity) {
  const curve = new EllipseCurve(0, 0, rx, ry, 0, TAU, false, 0);
  const points = curve.getPoints(96).map((p) => new Vector3(p.x, p.y, 0));
  const geometry = new BufferGeometry().setFromPoints(points);
  const material = new LineBasicMaterial({ color, transparent: true, opacity });
  return new Line(geometry, material);
}

function createParticles(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * TAU * 2.6;
    const radius = 2.45 + (i % 6) * 0.4;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = ((i % 9) - 4) * 0.42;
    positions[i * 3 + 2] = Math.sin(angle) * radius * 0.62;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  const material = new PointsMaterial({
    color: 0x7fd4ff,
    size: 0.04,
    transparent: true,
    opacity: 0.7,
    blending: AdditiveBlending,
    depthWrite: false
  });
  return new Points(geometry, material);
}

function disposeScene(scene, renderer, textures) {
  scene.traverse((node) => {
    if (node.geometry) {
      node.geometry.dispose();
    }
    if (node.material) {
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      materials.forEach((mat) => {
        if (mat.map) mat.map.dispose();
        mat.dispose();
      });
    }
  });
  textures.forEach((texture) => texture?.dispose?.());
  renderer.dispose();
}

const easeOutCubic = (value) => 1 - (1 - value) ** 3;
const clamp01 = (value) => Math.min(1, Math.max(0, value));

export function createPortafolioScene(container, { reducedMotion = false } = {}) {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const envTexture = createEnvironmentMap();
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(32, 1, 0.1, 40);

  scene.add(new HemisphereLight(0x9fdcff, BRAND.navy, 1.4));

  const keyLight = new DirectionalLight(0xffffff, 2.0);
  keyLight.position.set(3.4, 4.6, 5.4);
  scene.add(keyLight);

  const rimCyan = new PointLight(BRAND.cyan, 16, 18);
  rimCyan.position.set(-3.0, 2.2, 2.6);
  scene.add(rimCyan);

  const rimMint = new PointLight(BRAND.mint, 12, 16);
  rimMint.position.set(3.0, -1.8, 2.4);
  scene.add(rimMint);

  const stage = new Group();
  scene.add(stage);

  // Textures are created once and shared/disposed by the scene traversal.
  const spreadLeftTex = createSpreadLeftTexture();
  const spreadRightTex = createSpreadRightTexture();
  const siteTexA = createSiteTexture('electric');
  const siteTexB = createSiteTexture('cyan');
  const siteTexC = createSiteTexture('mint');
  const posterTex = createPosterTexture();
  const brochureLeftTex = createBrochureTexture('left');
  const brochureRightTex = createBrochureTexture('right');
  const blobTex = createBlobTexture();
  const textures = [
    envTexture,
    spreadLeftTex,
    spreadRightTex,
    siteTexA,
    siteTexB,
    siteTexC,
    posterTex,
    brochureLeftTex,
    brochureRightTex,
    blobTex
  ];

  // 1. Hero protagonist: open digital portfolio spread.
  const spread = new Group();
  spread.position.set(0, 0.16, 0.3);
  spread.rotation.set(-0.04, 0, 0);
  spread.scale.setScalar(1.12);
  stage.add(spread);

  const leftHinge = new Group();
  const rightHinge = new Group();
  spread.add(leftHinge, rightHinge);

  const leftPage = createPanel(1.32, 1.9, spreadLeftTex, BRAND.electric, 0.075);
  leftPage.position.x = -0.66;
  leftHinge.add(leftPage);

  const rightPage = createPanel(1.32, 1.9, spreadRightTex, BRAND.turquoise, 0.075);
  rightPage.position.x = 0.66;
  rightHinge.add(rightPage);

  const spine = new Mesh(
    new RoundedBoxGeometry(0.07, 1.94, 0.1, 1, 0.02),
    new MeshStandardMaterial({
      color: new Color(BRAND.deep),
      metalness: 0.9,
      roughness: 0.18,
      emissive: new Color(BRAND.cyan),
      emissiveIntensity: 0.5
    })
  );
  spine.position.set(0, 0, 0.02);
  spread.add(spine);

  // 2. Floating website thumbnails (background layers).
  const sitePanelA = createPanel(1.2, 0.82, siteTexA, BRAND.electric);
  sitePanelA.position.set(-2.22, 1.2, -0.62);
  sitePanelA.rotation.set(0.06, 0.48, 0.02);
  stage.add(sitePanelA);

  const sitePanelB = createPanel(1.26, 0.86, siteTexB, BRAND.cyan);
  sitePanelB.position.set(2.24, 1.02, -0.68);
  sitePanelB.rotation.set(0.05, -0.46, -0.02);
  stage.add(sitePanelB);

  const sitePanelC = createPanel(1.02, 0.7, siteTexC, BRAND.mint);
  sitePanelC.position.set(0.42, -1.52, -0.5);
  sitePanelC.rotation.set(-0.04, -0.2, 0.03);
  stage.add(sitePanelC);

  // 3. Graphic design poster (front-left).
  const posterPanel = createPanel(0.94, 1.26, posterTex, BRAND.turquoise);
  posterPanel.position.set(-2.14, -1.12, 0.24);
  posterPanel.rotation.set(0.05, 0.42, -0.05);
  posterPanel.scale.setScalar(0.94);
  stage.add(posterPanel);

  // 4. Deployable brochure / PDF spread (front-right).
  const brochure = new Group();
  brochure.position.set(2.12, -0.98, 0.3);
  brochure.rotation.set(-0.06, -0.38, -0.03);
  brochure.scale.setScalar(0.96);
  stage.add(brochure);

  const brochureHingeLeft = new Group();
  const brochureHingeRight = new Group();
  brochure.add(brochureHingeLeft, brochureHingeRight);

  const brochureLeft = createPanel(0.68, 0.98, brochureLeftTex, BRAND.electric, 0.05);
  brochureLeft.position.x = -0.33;
  brochureHingeLeft.add(brochureLeft);

  const brochureRight = createPanel(0.68, 0.98, brochureRightTex, BRAND.mint, 0.05);
  brochureRight.position.x = 0.33;
  brochureHingeRight.add(brochureRight);

  // 5. Depth comes from the layered panels and rails.

  // 6. Orbit rails and particles behind the composition.
  const railA = createRail(2.95, 1.32, BRAND.cyan, 0.18);
  railA.rotation.set(1.22, 0.2, -0.16);
  stage.add(railA);

  const railB = createRail(3.2, 1.46, BRAND.turquoise, 0.12);
  railB.rotation.set(1.36, -0.3, 0.28);
  stage.add(railB);

  const particles = createParticles(64);
  stage.add(particles);

  // 7. Soft contact shadows for depth.
  const shadowMaterial = new MeshBasicMaterial({
    map: blobTex,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });
  const addShadow = (x, y, z, scaleX, scaleY) => {
    const shadow = new Mesh(new PlaneGeometry(1, 1), shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(x, y, z);
    shadow.scale.set(scaleX, scaleY, 1);
    stage.add(shadow);
  };
  addShadow(0, -1.24, 0.34, 3.2, 1.15);
  addShadow(-2.14, -1.82, 0.3, 1.5, 0.72);
  addShadow(2.12, -1.7, 0.34, 1.6, 0.76);

  container.appendChild(renderer.domElement);

  const frameCamera = () => {
    const vFov = (camera.fov * Math.PI) / 180;
    const halfTan = Math.tan(vFov / 2);
    const distanceForHeight = DESIGN_HEIGHT / 2 / halfTan;
    const distanceForWidth = DESIGN_WIDTH / 2 / (halfTan * camera.aspect);
    camera.position.set(0, 0.18, Math.max(distanceForHeight, distanceForWidth));
    camera.lookAt(0, 0.02, 0);
    camera.updateProjectionMatrix();
  };

  const resize = () => {
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const maxDpr = width < 640 ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    frameCamera();
  };

  const timer = new Timer();
  let running = false;
  let rafId = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let currentX = 0;
  let currentY = 0;

  const floaters = [
    { object: sitePanelA, baseY: sitePanelA.position.y, baseRotY: sitePanelA.rotation.y, baseScale: 1, amp: 0.075, speed: 0.85, phase: 0.4, delay: 0.32 },
    { object: sitePanelB, baseY: sitePanelB.position.y, baseRotY: sitePanelB.rotation.y, baseScale: 1, amp: 0.085, speed: 0.95, phase: 1.6, delay: 0.42 },
    { object: sitePanelC, baseY: sitePanelC.position.y, baseRotY: sitePanelC.rotation.y, baseScale: 1, amp: 0.07, speed: 1.1, phase: 2.6, delay: 0.52 },
    { object: posterPanel, baseY: posterPanel.position.y, baseRotY: posterPanel.rotation.y, baseScale: 0.94, amp: 0.08, speed: 1.05, phase: 3.4, delay: 0.22 },
    { object: brochure, baseY: brochure.position.y, baseRotY: brochure.rotation.y, baseScale: 0.96, amp: 0.07, speed: 0.9, phase: 4.2, delay: 0.3 },
    { object: spread, baseY: spread.position.y, baseRotY: spread.rotation.y, baseScale: 1.12, amp: 0.03, speed: 0.7, phase: 0, delay: 0 }
  ];

  const animateAt = (elapsed) => {
    currentX += (parallaxX - currentX) * 0.06;
    currentY += (parallaxY - currentY) * 0.06;

    stage.rotation.y = currentX * 0.12;
    stage.rotation.x = -currentY * 0.07;

    // Page opening entrance.
    const openProgress = reducedMotion ? 1 : easeOutCubic(clamp01(elapsed / 1.25));
    leftHinge.rotation.y = 0.02 + openProgress * 0.44;
    rightHinge.rotation.y = -0.02 - openProgress * 0.44;
    const brochureOpen = reducedMotion ? 1 : easeOutCubic(clamp01((elapsed - 0.25) / 1.1));
    brochureHingeLeft.rotation.y = 0.03 + brochureOpen * 0.4;
    brochureHingeRight.rotation.y = -0.03 - brochureOpen * 0.4;

    floaters.forEach((item) => {
      const local = reducedMotion ? 1 : easeOutCubic(clamp01((elapsed - item.delay) / 0.9));
      item.object.position.y = item.baseY + Math.sin(elapsed * item.speed + item.phase) * item.amp - (1 - local) * 0.32;
      item.object.rotation.y = item.baseRotY + Math.sin(elapsed * item.speed * 0.62 + item.phase) * 0.05;
      const scale = item.baseScale * (0.9 + local * 0.1);
      item.object.scale.setScalar(scale);
    });

    railA.rotation.z = -0.16 + elapsed * 0.045;
    railB.rotation.z = 0.28 - elapsed * 0.038;
    particles.rotation.y = elapsed * 0.022;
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
      disposeScene(scene, renderer, textures);
      renderer.domElement.remove();
    }
  };
}
