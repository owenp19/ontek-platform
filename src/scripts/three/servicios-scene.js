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
  SphereGeometry,
  SRGBColorSpace,
  Timer,
  Vector3,
  WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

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

function createEnvironmentMap(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const base = ctx.createLinearGradient(0, 0, 0, canvas.height);
  base.addColorStop(0, '#1049b8');
  base.addColorStop(0.5, '#072462');
  base.addColorStop(1, '#020e28');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const glowA = ctx.createRadialGradient(32, 20, 2, 32, 20, 32);
  glowA.addColorStop(0, 'rgba(36, 233, 175, 0.8)');
  glowA.addColorStop(1, 'rgba(36, 233, 175, 0)');
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const glowB = ctx.createRadialGradient(96, 24, 2, 96, 24, 34);
  glowB.addColorStop(0, 'rgba(10, 108, 244, 0.9)');
  glowB.addColorStop(1, 'rgba(10, 108, 244, 0)');
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;

  const isWebGL = renderer?.capabilities?.isWebGL2 || true;
  if (!isWebGL) {
    return texture;
  }

  return texture;
}

function drawRoundedRect(ctx, x, y, width, height, radius, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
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

function createLaptopScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, '#041436');
  bg.addColorStop(1, '#08255c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Top bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(0, 0, 512, 36);
  ['#0a6cf4', '#00afe1', '#24e9af'].forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(24 + idx * 16, 18, 5, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  });

  ctx.fillStyle = '#7fd4ff';
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText('ONTEK · SOFTWARE & WEB', 84, 22);

  // Left sidebar
  drawRoundedRect(ctx, 18, 52, 114, 246, 12, 'rgba(10, 35, 80, 0.85)', 'rgba(0, 175, 225, 0.28)');
  [78, 108, 138, 168].forEach((y, i) => {
    drawRoundedRect(
      ctx,
      32,
      y,
      86,
      18,
      6,
      i === 0 ? 'rgba(10, 108, 244, 0.45)' : 'rgba(255, 255, 255, 0.08)'
    );
  });

  // Main code/UI panel
  drawRoundedRect(ctx, 148, 52, 346, 152, 14, 'rgba(3, 19, 49, 0.92)', 'rgba(0, 175, 225, 0.4)');
  const codeLines = [
    ['#00afe1', 84, 78],
    ['#24e9af', 140, 78],
    ['#0a6cf4', 110, 102],
    ['rgba(255,255,255,0.35)', 160, 102],
    ['#07ccba', 130, 126],
    ['rgba(255,255,255,0.28)', 110, 126],
    ['#7fd4ff', 190, 150],
    ['#24e9af', 124, 174]
  ];
  let xCursor = 170;
  let lastY = 78;
  codeLines.forEach(([color, w, y]) => {
    if (y !== lastY) {
      xCursor = 170;
      lastY = y;
    }
    drawRoundedRect(ctx, xCursor, y, w, 10, 5, color);
    xCursor += w + 12;
  });

  // Bottom 2 cards
  drawRoundedRect(ctx, 148, 218, 166, 80, 12, 'rgba(10, 108, 244, 0.2)', 'rgba(10, 108, 244, 0.5)');
  drawRoundedRect(ctx, 164, 236, 68, 10, 5, '#7fd4ff');
  drawRoundedRect(ctx, 164, 258, 124, 8, 4, 'rgba(255, 255, 255, 0.35)');
  drawRoundedRect(ctx, 164, 274, 92, 8, 4, 'rgba(255, 255, 255, 0.2)');

  drawRoundedRect(ctx, 328, 218, 166, 80, 12, 'rgba(7, 204, 186, 0.16)', 'rgba(7, 204, 186, 0.5)');
  drawRoundedRect(ctx, 344, 236, 74, 10, 5, '#9ff5e9');
  drawRoundedRect(ctx, 344, 258, 120, 8, 4, 'rgba(255, 255, 255, 0.35)');
  drawRoundedRect(ctx, 344, 274, 84, 8, 4, 'rgba(36, 233, 175, 0.55)');

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createTabletScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 440;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#05173d';
  ctx.fillRect(0, 0, 320, 440);

  drawRoundedRect(ctx, 20, 22, 280, 120, 16, 'rgba(10, 108, 244, 0.26)', 'rgba(0, 175, 225, 0.45)');
  ctx.fillStyle = '#dff6ff';
  ctx.font = '700 18px system-ui, sans-serif';
  ctx.fillText('DISEÑO WEB & UI', 38, 62);
  drawRoundedRect(ctx, 38, 82, 164, 10, 5, 'rgba(255, 255, 255, 0.42)');
  drawRoundedRect(ctx, 38, 102, 118, 20, 10, '#00afe1');

  // Responsive grid preview + palette
  drawRoundedRect(ctx, 20, 160, 132, 120, 14, 'rgba(255, 255, 255, 0.06)', 'rgba(0, 175, 225, 0.3)');
  drawRoundedRect(ctx, 168, 160, 132, 120, 14, 'rgba(255, 255, 255, 0.06)', 'rgba(7, 204, 186, 0.3)');
  drawRoundedRect(ctx, 34, 178, 104, 52, 8, 'rgba(10, 108, 244, 0.35)');
  drawRoundedRect(ctx, 34, 242, 76, 8, 4, '#7fd4ff');

  ['#0a6cf4', '#00afe1', '#07ccba', '#24e9af'].forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(198 + idx * 24, 206, 10, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  });
  drawRoundedRect(ctx, 184, 236, 96, 8, 4, '#9ff5e9');

  drawRoundedRect(ctx, 20, 298, 280, 118, 14, 'rgba(6, 26, 64, 0.9)', 'rgba(255, 255, 255, 0.12)');
  ctx.beginPath();
  ctx.moveTo(40, 384);
  ctx.bezierCurveTo(100, 312, 180, 404, 276, 326);
  ctx.strokeStyle = '#24e9af';
  ctx.lineWidth = 4;
  ctx.stroke();

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createPhoneScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 220;
  canvas.height = 440;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#041436';
  ctx.fillRect(0, 0, 220, 440);

  drawRoundedRect(ctx, 18, 34, 184, 108, 18, 'rgba(7, 204, 186, 0.22)', 'rgba(36, 233, 175, 0.5)');
  ctx.fillStyle = '#dff6ff';
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.fillText('ONTEK', 34, 74);
  drawRoundedRect(ctx, 34, 92, 120, 8, 4, 'rgba(255, 255, 255, 0.45)');
  drawRoundedRect(ctx, 34, 108, 86, 8, 4, '#24e9af');

  [162, 246, 330].forEach((y, idx) => {
    drawRoundedRect(
      ctx,
      18,
      y,
      184,
      70,
      14,
      idx === 1 ? 'rgba(10, 108, 244, 0.25)' : 'rgba(255, 255, 255, 0.06)',
      'rgba(0, 175, 225, 0.28)'
    );
    drawRoundedRect(ctx, 34, y + 20, 96, 9, 4.5, '#7fd4ff');
    drawRoundedRect(ctx, 34, y + 38, 134, 7, 3.5, 'rgba(255, 255, 255, 0.3)');
  });

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createHoloTexture(title, subtitle, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawRoundedRect(ctx, 8, 8, 240, 128, 18, 'rgba(5, 26, 72, 0.78)', accent);

  ctx.beginPath();
  ctx.arc(34, 38, 6, 0, TAU);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.fillStyle = '#dff6ff';
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.fillText(title, 52, 46);

  ctx.fillStyle = '#9fdff9';
  ctx.font = '500 14px system-ui, sans-serif';
  ctx.fillText(subtitle, 28, 78);

  drawRoundedRect(ctx, 28, 96, 152, 8, 4, accent);
  drawRoundedRect(ctx, 28, 112, 106, 8, 4, 'rgba(255, 255, 255, 0.28)');

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createOrbitArc(rx, ry, color, opacity) {
  const curve = new EllipseCurve(0, 0, rx, ry, 0, TAU, false, 0);
  const points = curve.getPoints(96).map((p) => new Vector3(p.x, p.y, 0));
  const geometry = new BufferGeometry().setFromPoints(points);
  const material = new LineBasicMaterial({
    color,
    transparent: true,
    opacity
  });
  return new Line(geometry, material);
}

function createParticles(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * TAU * 3.1;
    const radius = 2.1 + (i % 7) * 0.34;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = ((i % 9) - 4) * 0.42;
    positions[i * 3 + 2] = Math.sin(angle) * radius * 0.7;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  const material = new PointsMaterial({
    color: 0x7fd4ff,
    size: 0.045,
    transparent: true,
    opacity: 0.72,
    blending: AdditiveBlending,
    depthWrite: false
  });
  return new Points(geometry, material);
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

export async function createServiciosScene(container, { reducedMotion = false } = {}) {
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
  const envTexture = createEnvironmentMap(renderer);
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.set(0, 0.35, 6.7);

  scene.add(new HemisphereLight(0x7fd4ff, BRAND.navy, 1.35));

  const keyLight = new DirectionalLight(0xffffff, 1.9);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const rimCyan = new PointLight(BRAND.cyan, 4.2, 16);
  rimCyan.position.set(-3.4, 2.2, 2.8);
  scene.add(rimCyan);

  const rimMint = new PointLight(BRAND.mint, 3.2, 14);
  rimMint.position.set(3.2, -1.6, 2.6);
  scene.add(rimMint);

  const stage = new Group();
  scene.add(stage);

  // Load optimized GLB devices on demand
  const loader = new GLTFLoader();
  const [laptopGltf, tabletGltf, phoneGltf] = await Promise.all([
    loader.loadAsync('/assets/models/laptop.glb'),
    loader.loadAsync('/assets/models/tablet.glb'),
    loader.loadAsync('/assets/models/smartphone.glb')
  ]);

  const laptopGroup = laptopGltf.scene;
  const tabletGroup = tabletGltf.scene;
  const phoneGroup = phoneGltf.scene;

  const screenTextures = {
    'laptop-screen': createLaptopScreenTexture(),
    'tablet-screen': createTabletScreenTexture(),
    'phone-screen': createPhoneScreenTexture()
  };

  [laptopGroup, tabletGroup, phoneGroup].forEach((model) => {
    model.traverse((child) => {
      if (child.isMesh && screenTextures[child.name]) {
        child.material = new MeshBasicMaterial({ map: screenTextures[child.name] });
      }
    });
  });

  // Hero spatial composition
  laptopGroup.scale.setScalar(0.95);
  laptopGroup.position.set(-0.22, -0.58, 0);
  laptopGroup.rotation.set(0.18, 0.36, -0.02);
  stage.add(laptopGroup);

  tabletGroup.scale.setScalar(0.76);
  tabletGroup.position.set(1.52, 0.52, -0.45);
  tabletGroup.rotation.set(-0.12, -0.44, -0.14);
  stage.add(tabletGroup);

  phoneGroup.scale.setScalar(0.78);
  phoneGroup.position.set(-1.58, -0.12, 0.65);
  phoneGroup.rotation.set(0.1, 0.48, 0.12);
  stage.add(phoneGroup);

  // Holographic digital interface panels
  const holoConfigs = [
    {
      title: '</> CODE',
      subtitle: 'Software & APIs',
      accent: '#00afe1',
      pos: [-1.42, 1.24, -0.15],
      rot: [0.08, 0.24, -0.04]
    },
    {
      title: 'UI / WEB',
      subtitle: 'Diseño responsive',
      accent: '#24e9af',
      pos: [1.48, -0.78, 0.62],
      rot: [-0.06, -0.32, 0.05]
    },
    {
      title: 'PDF · DOCS',
      subtitle: 'Portafolios & Flyers',
      accent: '#0a6cf4',
      pos: [0.22, 1.48, -0.55],
      rot: [0.14, -0.08, 0.02]
    }
  ];

  const holoPanels = holoConfigs.map((cfg) => {
    const tex = createHoloTexture(cfg.title, cfg.subtitle, cfg.accent);
    const panel = new Mesh(
      new PlaneGeometry(1.18, 0.66),
      new MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.94,
        side: DoubleSide,
        depthWrite: false
      })
    );
    panel.position.set(...cfg.pos);
    panel.rotation.set(...cfg.rot);
    panel.userData.basePos = panel.position.clone();
    stage.add(panel);
    return panel;
  });

  // Complementary orbital data arcs & floating tech cubes
  const orbitA = createOrbitArc(2.45, 1.15, BRAND.cyan, 0.32);
  orbitA.rotation.set(1.18, 0.28, -0.2);
  stage.add(orbitA);

  const orbitB = createOrbitArc(2.85, 1.35, BRAND.turquoise, 0.22);
  orbitB.rotation.set(1.34, -0.36, 0.35);
  stage.add(orbitB);

  const cubeGeo = new RoundedBoxGeometry(0.16, 0.16, 0.16, 1, 0.03);
  const cubeMat = new MeshStandardMaterial({
    color: new Color(BRAND.cyan),
    metalness: 0.7,
    roughness: 0.2,
    emissive: new Color(BRAND.electric),
    emissiveIntensity: 0.45
  });
  const nodes = [
    [-2.05, 0.72, -0.2],
    [2.02, 1.18, -0.25],
    [0.92, -1.35, 0.3]
  ].map((pos) => {
    const mesh = new Mesh(cubeGeo, cubeMat);
    mesh.position.set(...pos);
    mesh.userData.baseY = pos[1];
    stage.add(mesh);
    return mesh;
  });

  const accentDot = new Mesh(
    new SphereGeometry(0.06, 12, 12),
    new MeshBasicMaterial({ color: BRAND.mint })
  );
  accentDot.position.set(-0.7, 1.38, 0.35);
  stage.add(accentDot);

  const particles = createParticles(56);
  stage.add(particles);

  container.appendChild(renderer.domElement);

  const resize = () => {
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const maxDpr = width < 640 ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = width < 520 ? 7.6 : 6.7;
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
    laptopY: laptopGroup.position.y,
    tabletY: tabletGroup.position.y,
    phoneY: phoneGroup.position.y,
    dotY: accentDot.position.y
  };

  const renderFrame = () => {
    timer.update();
    const elapsed = timer.getElapsed();

    currentX += (parallaxX - currentX) * 0.06;
    currentY += (parallaxY - currentY) * 0.06;

    stage.rotation.y = currentX * 0.14;
    stage.rotation.x = -currentY * 0.08;

    laptopGroup.position.y = basePositions.laptopY + Math.sin(elapsed * 0.9) * 0.06;
    laptopGroup.rotation.y = 0.36 + Math.sin(elapsed * 0.55) * 0.06;

    tabletGroup.position.y = basePositions.tabletY + Math.sin(elapsed * 1.15 + 1.2) * 0.08;
    tabletGroup.rotation.y = -0.44 + Math.cos(elapsed * 0.65) * 0.07;

    phoneGroup.position.y = basePositions.phoneY + Math.sin(elapsed * 1.25 + 2.4) * 0.09;
    phoneGroup.rotation.y = 0.48 + Math.sin(elapsed * 0.7) * 0.08;

    holoPanels.forEach((panel, idx) => {
      panel.position.y = panel.userData.basePos.y + Math.sin(elapsed * 1.05 + idx * 1.6) * 0.07;
    });

    nodes.forEach((node, idx) => {
      node.position.y = node.userData.baseY + Math.sin(elapsed * 1.3 + idx * 2.1) * 0.08;
      node.rotation.x = elapsed * 0.4 + idx;
      node.rotation.y = elapsed * 0.55 + idx;
    });

    accentDot.position.y = basePositions.dotY + Math.cos(elapsed * 1.4) * 0.07;
    orbitA.rotation.z = -0.2 + elapsed * 0.05;
    orbitB.rotation.z = 0.35 - elapsed * 0.04;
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
      timer.dispose();
      resizeObserver?.disconnect();
      hero?.removeEventListener('pointermove', onPointerMove);
      hero?.removeEventListener('pointerleave', onPointerLeave);
      disposeScene(scene, renderer, envTexture);
      renderer.domElement.remove();
    }
  };
}

