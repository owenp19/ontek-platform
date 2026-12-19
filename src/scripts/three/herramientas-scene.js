import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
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
  TorusGeometry,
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

function createEnvironmentMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#0f47b8');
  grad.addColorStop(0.55, '#06205a');
  grad.addColorStop(1, '#020e28');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const glow = ctx.createRadialGradient(20, 12, 1, 20, 12, 18);
  glow.addColorStop(0, 'rgba(36, 233, 175, 0.8)');
  glow.addColorStop(1, 'rgba(36, 233, 175, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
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

function createToolkitCardTexture(title, lines, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#041436';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawRoundRect(ctx, 8, 8, 240, 160, 16, 'rgba(8, 29, 72, 0.92)', accent);

  ctx.beginPath();
  ctx.arc(32, 34, 6, 0, TAU);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.fillStyle = '#dff6ff';
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.fillText(title, 48, 40);

  lines.forEach(([w, color], index) => {
    drawRoundRect(ctx, 26, 66 + index * 24, w, 10, 5, color);
  });

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function createInvoiceModuleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 240;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#051942';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawRoundRect(ctx, 10, 10, 220, 280, 16, 'rgba(7, 24, 62, 0.95)', '#00afe1');

  drawRoundRect(ctx, 24, 26, 192, 54, 10, 'rgba(10, 108, 244, 0.28)', 'rgba(0, 175, 225, 0.45)');
  ctx.fillStyle = '#dff6ff';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.fillText('ONTEK FACTURADOR', 36, 52);
  drawRoundRect(ctx, 36, 62, 92, 7, 3.5, '#24e9af');

  [102, 134, 166, 198].forEach((y, idx) => {
    drawRoundRect(ctx, 24, y, 122, 12, 6, idx === 0 ? '#7fd4ff' : 'rgba(255,255,255,0.22)');
    drawRoundRect(ctx, 160, y, 56, 12, 6, 'rgba(7, 204, 186, 0.42)');
  });

  drawRoundRect(ctx, 24, 236, 192, 34, 10, '#07ccba');

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function createPanel(width, height, texture, frameColor) {
  const group = new Group();
  const frame = new Mesh(
    new RoundedBoxGeometry(width + 0.1, height + 0.1, 0.05, 1, 0.02),
    new MeshStandardMaterial({
      color: new Color(BRAND.navy),
      metalness: 0.72,
      roughness: 0.24,
      emissive: new Color(frameColor),
      emissiveIntensity: 0.2
    })
  );
  group.add(frame);

  const face = new Mesh(
    new PlaneGeometry(width, height),
    new MeshBasicMaterial({ map: texture, side: DoubleSide })
  );
  face.position.z = 0.03;
  group.add(face);
  return group;
}

function createGearRing(radius, teethCount, color) {
  const gear = new Group();
  const mat = new MeshStandardMaterial({
    color: new Color(color),
    metalness: 0.75,
    roughness: 0.22,
    emissive: new Color(BRAND.electric),
    emissiveIntensity: 0.25
  });

  const ring = new Mesh(new TorusGeometry(radius, 0.075, 10, 42), mat);
  gear.add(ring);

  const toothGeo = new RoundedBoxGeometry(0.14, 0.22, 0.12, 1, 0.02);
  for (let i = 0; i < teethCount; i += 1) {
    const angle = (i / teethCount) * TAU;
    const tooth = new Mesh(toothGeo, mat);
    tooth.position.set(Math.cos(angle) * (radius + 0.12), Math.sin(angle) * (radius + 0.12), 0);
    tooth.rotation.z = angle + Math.PI / 2;
    gear.add(tooth);
  }
  return gear;
}

function createOrbit(rx, ry, color, opacity) {
  const curve = new EllipseCurve(0, 0, rx, ry, 0, TAU, false, 0);
  const points = curve.getPoints(72).map((p) => new Vector3(p.x, p.y, 0));
  return new Line(
    new BufferGeometry().setFromPoints(points),
    new LineBasicMaterial({ color, transparent: true, opacity })
  );
}

function createParticles(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * TAU * 2.5;
    const radius = 2.0 + (i % 5) * 0.4;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = ((i % 7) - 3) * 0.45;
    positions[i * 3 + 2] = Math.sin(angle) * radius * 0.7;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  return new Points(
    geometry,
    new PointsMaterial({
      color: 0x7fd4ff,
      size: 0.045,
      transparent: true,
      opacity: 0.72,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
}

function disposeScene(scene, renderer, envTexture) {
  scene.traverse((node) => {
    if (node.geometry) {
      node.geometry.dispose();
    }
    if (node.material) {
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      materials.forEach((mat) => {
        if (mat.map) {
          mat.map.dispose();
        }
        mat.dispose();
      });
    }
  });
  envTexture?.dispose();
  renderer.dispose();
}

export function createHerramientasScene(container, { reducedMotion = false } = {}) {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const envTexture = createEnvironmentMap();
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.set(0, 0.2, 6.8);

  scene.add(new HemisphereLight(0x7fd4ff, BRAND.navy, 1.35));

  const keyLight = new DirectionalLight(0xffffff, 1.8);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const rimCyan = new PointLight(BRAND.cyan, 4.0, 15);
  rimCyan.position.set(-3.2, 2.0, 2.6);
  scene.add(rimCyan);

  const rimMint = new PointLight(BRAND.mint, 3.0, 14);
  rimMint.position.set(3.2, -1.6, 2.4);
  scene.add(rimMint);

  const stage = new Group();
  scene.add(stage);

  // Central precision gear & modular core
  const gearMain = createGearRing(0.86, 10, BRAND.cyan);
  gearMain.position.set(-0.55, 0.15, -0.2);
  gearMain.rotation.set(0.18, 0.28, 0);
  stage.add(gearMain);

  const gearSecondary = createGearRing(0.46, 8, BRAND.turquoise);
  gearSecondary.position.set(-1.62, -0.65, 0.35);
  gearSecondary.rotation.set(-0.14, 0.4, 0.2);
  stage.add(gearSecondary);

  // Protagonist Invoice / Utility Document Panel (ONTEK Facturador)
  const invoicePanel = createPanel(1.36, 1.7, createInvoiceModuleTexture(), BRAND.electric);
  invoicePanel.position.set(0.46, 0.08, 0.35);
  invoicePanel.rotation.set(0.06, -0.28, 0.02);
  stage.add(invoicePanel);

  // Secondary tool cards
  const calcPanel = createPanel(
    1.28,
    0.88,
    createToolkitCardTexture(
      'CALC · COTIZADOR',
      [
        [152, '#00afe1'],
        [188, 'rgba(255,255,255,0.3)'],
        [118, '#24e9af']
      ],
      '#00afe1'
    ),
    BRAND.cyan
  );
  calcPanel.position.set(-1.35, 1.05, 0.2);
  calcPanel.rotation.set(0.1, 0.35, -0.05);
  stage.add(calcPanel);

  const utilPanel = createPanel(
    1.24,
    0.85,
    createToolkitCardTexture(
      'QR · PDF · COLOR',
      [
        [140, '#24e9af'],
        [176, 'rgba(255,255,255,0.28)'],
        [104, '#0a6cf4']
      ],
      '#24e9af'
    ),
    BRAND.turquoise
  );
  utilPanel.position.set(1.48, -0.95, 0.55);
  utilPanel.rotation.set(-0.08, -0.36, 0.06);
  stage.add(utilPanel);

  // Complementary orbital rings & precision cubes
  const orbitA = createOrbit(2.45, 1.15, BRAND.cyan, 0.3);
  orbitA.rotation.set(1.2, 0.24, -0.18);
  stage.add(orbitA);

  const orbitB = createOrbit(2.8, 1.32, BRAND.turquoise, 0.22);
  orbitB.rotation.set(1.34, -0.32, 0.28);
  stage.add(orbitB);

  const cubeGeo = new RoundedBoxGeometry(0.16, 0.16, 0.16, 1, 0.03);
  const cubeMat = new MeshStandardMaterial({
    color: new Color(BRAND.mint),
    metalness: 0.68,
    roughness: 0.22,
    emissive: new Color(BRAND.turquoise),
    emissiveIntensity: 0.36
  });
  const nodes = [
    [1.66, 1.18, -0.25],
    [-1.85, 0.05, -0.35],
    [0.12, -1.28, 0.5]
  ].map((pos) => {
    const mesh = new Mesh(cubeGeo, cubeMat);
    mesh.position.set(...pos);
    mesh.userData.baseY = pos[1];
    stage.add(mesh);
    return mesh;
  });

  const particles = createParticles(42);
  stage.add(particles);

  const unwatchTheme = watchThreeTheme(stage);
  container.appendChild(renderer.domElement);

  const resize = () => {
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const maxDpr = width < 640 ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = width < 520 ? 7.8 : 6.8;
    camera.updateProjectionMatrix();
  };

  const timer = new Timer();
  let running = false;
  let rafId = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let currentX = 0;
  let currentY = 0;

  const basePositions = {
    invoiceY: invoicePanel.position.y,
    calcY: calcPanel.position.y,
    utilY: utilPanel.position.y
  };

  const renderFrame = () => {
    timer.update();
    const elapsed = timer.getElapsed();

    currentX += (parallaxX - currentX) * 0.06;
    currentY += (parallaxY - currentY) * 0.06;

    stage.rotation.y = currentX * 0.14;
    stage.rotation.x = -currentY * 0.08;

    gearMain.rotation.z = elapsed * 0.22;
    gearSecondary.rotation.z = -elapsed * 0.35;

    invoicePanel.position.y = basePositions.invoiceY + Math.sin(elapsed * 0.95) * 0.07;
    invoicePanel.rotation.y = -0.28 + Math.sin(elapsed * 0.55) * 0.06;

    calcPanel.position.y = basePositions.calcY + Math.sin(elapsed * 1.15 + 1.4) * 0.08;
    utilPanel.position.y = basePositions.utilY + Math.sin(elapsed * 1.25 + 2.5) * 0.08;

    nodes.forEach((node, idx) => {
      node.position.y = node.userData.baseY + Math.sin(elapsed * 1.2 + idx * 1.8) * 0.07;
      node.rotation.x = elapsed * 0.4 + idx;
      node.rotation.y = elapsed * 0.5 + idx;
    });

    orbitA.rotation.z = -0.18 + elapsed * 0.05;
    orbitB.rotation.z = 0.28 - elapsed * 0.04;
    particles.rotation.y = elapsed * 0.025;

    renderer.render(scene, camera);
  };

  const loop = () => {
    rafId = requestAnimationFrame(loop);
    renderFrame();
  };

  const start = () => {
    if (running || reducedMotion) {
      return;
    }
    running = true;
    timer.reset();
    loop();
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  const renderOnce = () => {
    renderer.render(scene, camera);
  };

  const onPointerMove = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') {
      return;
    }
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
      disposeScene(scene, renderer, envTexture);
      renderer.domElement.remove();
    }
  };
}
