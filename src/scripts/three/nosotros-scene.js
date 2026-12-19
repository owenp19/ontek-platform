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
  IcosahedronGeometry,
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

// World box the camera is framed against. Everything stays inside it so the
// composition never gets clipped between 375 px and 1440 px.
const DESIGN_WIDTH = 6.2;
const DESIGN_HEIGHT = 4.1;

function createEnvironmentMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#1150c8');
  grad.addColorStop(0.5, '#06205a');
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
  spot(60, 34, 64, 'rgba(0, 175, 225, 0.95)');
  spot(190, 46, 68, 'rgba(36, 233, 175, 0.8)');
  spot(126, 94, 72, 'rgba(10, 108, 244, 0.55)');

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createModuleTexture(label, tone) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 168;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 256, 168);
  bg.addColorStop(0, '#08215a');
  bg.addColorStop(1, '#031338');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 168);

  ctx.strokeStyle = tone;
  ctx.globalAlpha = 0.6;
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, 244, 156);
  ctx.globalAlpha = 1;

  ctx.fillStyle = tone;
  ctx.fillRect(22, 24, 38, 5);
  ctx.fillRect(22, 36, 58, 5);

  ctx.fillStyle = '#e6f7ff';
  ctx.font = '700 26px system-ui, sans-serif';
  ctx.fillText(label, 22, 92);

  ctx.strokeStyle = 'rgba(0, 175, 225, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(22, 112);
  ctx.lineTo(118, 112);
  ctx.moveTo(22, 126);
  ctx.lineTo(92, 126);
  ctx.stroke();

  ctx.fillStyle = tone;
  ctx.beginPath();
  ctx.arc(212, 120, 18, 0, TAU);
  ctx.globalAlpha = 0.4;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#03153d';
  ctx.beginPath();
  ctx.arc(212, 120, 7, 0, TAU);
  ctx.fill();

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createBlobTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(1, 8, 24, 0.8)');
  grad.addColorStop(0.55, 'rgba(1, 8, 24, 0.34)');
  grad.addColorStop(1, 'rgba(1, 8, 24, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createCrystalCore() {
  const group = new Group();

  const shell = new Mesh(
    new IcosahedronGeometry(0.92, 1),
    new MeshStandardMaterial({
      color: new Color(0x0a3579),
      metalness: 0.75,
      roughness: 0.16,
      transparent: true,
      opacity: 0.55,
      emissive: new Color(BRAND.cyan),
      emissiveIntensity: 0.35,
      side: DoubleSide
    })
  );
  group.add(shell);

  const nucleus = new Mesh(
    new IcosahedronGeometry(0.5, 1),
    new MeshStandardMaterial({
      color: new Color(BRAND.mint),
      metalness: 0.4,
      roughness: 0.24,
      emissive: new Color(BRAND.mint),
      emissiveIntensity: 1.1
    })
  );
  group.add(nucleus);

  const spark = new Mesh(
    new SphereGeometry(0.22, 24, 24),
    new MeshBasicMaterial({ color: 0xdffcff, transparent: true, opacity: 0.9 })
  );
  spark.scale.set(1, 1, 1);
  group.add(spark);

  return { group, shell, nucleus, spark };
}

function createOrbitRing(radius, color, opacity, tiltX, tiltZ) {
  const ring = new Mesh(
    new TorusGeometry(radius, 0.012, 8, 128),
    new MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
  ring.rotation.set(tiltX, 0, tiltZ);
  return ring;
}

function createNode(position, size, color) {
  const group = new Group();
  group.position.copy(position);

  const sphere = new Mesh(
    new SphereGeometry(size, 24, 24),
    new MeshStandardMaterial({
      color: new Color(color),
      metalness: 0.45,
      roughness: 0.2,
      emissive: new Color(color),
      emissiveIntensity: 0.85
    })
  );
  group.add(sphere);

  const halo = new Mesh(
    new TorusGeometry(size * 1.7, 0.008, 6, 64),
    new MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.55,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
  halo.rotation.set(Math.PI / 2.4, 0.2, 0);
  group.add(halo);

  return { group, halo };
}

function createConnector(from, to, color, opacity) {
  const geometry = new BufferGeometry().setFromPoints([from, to]);
  const material = new LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: AdditiveBlending,
    depthWrite: false
  });
  return new Line(geometry, material);
}

function createParticles(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 6.4;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3.2 - 0.4;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  const material = new PointsMaterial({
    color: 0x7fd4ff,
    size: 0.035,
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

export function createNosotrosScene(container, { reducedMotion = false } = {}) {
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

  const camera = new PerspectiveCamera(32, 1, 0.1, 40);

  scene.add(new HemisphereLight(0x9fdcff, BRAND.navy, 1.35));

  const keyLight = new DirectionalLight(0xffffff, 1.9);
  keyLight.position.set(3.2, 4.4, 5.2);
  scene.add(keyLight);

  const rimCyan = new PointLight(BRAND.cyan, 15, 18);
  rimCyan.position.set(-3.1, 2.1, 2.6);
  scene.add(rimCyan);

  const rimMint = new PointLight(BRAND.mint, 12, 16);
  rimMint.position.set(2.9, -1.9, 2.4);
  scene.add(rimMint);

  const stage = new Group();
  scene.add(stage);

  const moduleTextures = [
    createModuleTexture('IDEA', '#00afe1'),
    createModuleTexture('DISEÑO', '#07ccba'),
    createModuleTexture('CÓDIGO', '#24e9af'),
    createModuleTexture('ENTREGA', '#0a6cf4')
  ];
  const blobTex = createBlobTexture();
  const textures = [envTexture, ...moduleTextures, blobTex];

  // 1. Protagonist: crystal core of the ecosystem.
  const core = createCrystalCore();
  core.group.position.set(0, 0.12, 0);
  core.group.scale.setScalar(0.001);
  stage.add(core.group);

  // 2. Orbital rings around the core.
  const orbitA = createOrbitRing(1.5, BRAND.cyan, 0.5, 1.18, -0.18);
  const orbitB = createOrbitRing(1.82, BRAND.turquoise, 0.34, 1.42, 0.42);
  const orbitC = createOrbitRing(1.16, BRAND.mint, 0.38, 0.68, -0.62);
  stage.add(orbitA, orbitB, orbitC);

  // 3. Connected spheres: people, ideas and technology.
  const nodeDefinitions = [
    { position: new Vector3(-1.95, 0.92, 0.32), size: 0.19, color: BRAND.cyan, phase: 0.4 },
    { position: new Vector3(1.88, 1.12, -0.22), size: 0.16, color: BRAND.turquoise, phase: 1.5 },
    { position: new Vector3(2.02, -0.72, 0.2), size: 0.2, color: BRAND.mint, phase: 2.4 },
    { position: new Vector3(-1.78, -1.02, -0.32), size: 0.17, color: BRAND.electric, phase: 3.2 },
    { position: new Vector3(0.08, 1.58, -0.44), size: 0.14, color: BRAND.mint, phase: 4.1 },
    { position: new Vector3(0.44, -1.58, -0.3), size: 0.15, color: BRAND.cyan, phase: 5 }
  ];
  const nodes = nodeDefinitions.map((definition) => {
    const node = createNode(definition.position, definition.size, definition.color);
    node.group.scale.setScalar(0.001);
    stage.add(node.group);
    stage.add(
      createConnector(new Vector3(0, 0.12, 0), definition.position, definition.color, 0.22)
    );
    return { ...node, ...definition };
  });

  // 4. Floating digital modules around the ecosystem.
  const moduleDefinitions = [
    { position: new Vector3(-2.52, 0.28, 0.18), rotation: 0.34, phase: 0.6 },
    { position: new Vector3(2.48, 0.38, -0.2), rotation: -0.34, phase: 1.7 },
    { position: new Vector3(-2.18, -1.32, -0.28), rotation: 0.26, phase: 2.8 },
    { position: new Vector3(2.25, -1.28, -0.24), rotation: -0.26, phase: 3.9 }
  ];
  const modules = moduleDefinitions.map((definition, index) => {
    const group = new Group();
    const isPortrait = index === 1 || index === 2;

    const panel = new Mesh(
      new RoundedBoxGeometry(isPortrait ? 0.62 : 0.78, isPortrait ? 0.78 : 0.52, 0.045, 2, 0.03),
      new MeshStandardMaterial({
        map: moduleTextures[index],
        metalness: 0.55,
        roughness: 0.28,
        emissive: new Color(BRAND.deep),
        emissiveIntensity: 0.28
      })
    );
    group.add(panel);

    group.position.copy(definition.position);
    group.rotation.set(0.02, definition.rotation, 0);
    group.scale.setScalar(0.001);
    stage.add(group);
    return { group, ...definition };
  });

  // 5. Depth: ambient particles behind the composition.
  const particles = createParticles(86);
  stage.add(particles);

  // 6. Soft contact shadow under the core.
  const shadow = new Mesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({ map: blobTex, transparent: true, opacity: 0.5, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -1.62, 0.2);
  shadow.scale.set(2.6, 1.2, 1);
  stage.add(shadow);

  container.appendChild(renderer.domElement);

  const frameCamera = () => {
    const vFov = (camera.fov * Math.PI) / 180;
    const halfTan = Math.tan(vFov / 2);
    const distanceForHeight = DESIGN_HEIGHT / 2 / halfTan;
    const distanceForWidth = DESIGN_WIDTH / 2 / (halfTan * camera.aspect);
    camera.position.set(0, 0.14, Math.max(distanceForHeight, distanceForWidth));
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

  const animateAt = (elapsed) => {
    currentX += (parallaxX - currentX) * 0.06;
    currentY += (parallaxY - currentY) * 0.06;

    stage.rotation.y = currentX * 0.11;
    stage.rotation.x = -currentY * 0.06;

    // Entrance: the ecosystem assembles from the core outwards.
    const coreIn = reducedMotion ? 1 : easeOutCubic(clamp01(elapsed / 0.95));
    core.group.scale.setScalar(0.7 + coreIn * 0.3);
    core.group.rotation.y = elapsed * 0.18;
    core.shell.rotation.x = -elapsed * 0.12;
    core.nucleus.rotation.y = elapsed * 0.3;
    core.spark.scale.setScalar(0.9 + Math.sin(elapsed * 2.2) * 0.08);

    nodes.forEach((node, index) => {
      const local = reducedMotion ? 1 : easeOutCubic(clamp01((elapsed - 0.3 - index * 0.11) / 0.85));
      node.group.scale.setScalar(local);
      node.group.position.y = node.position.y + Math.sin(elapsed * 0.9 + node.phase) * 0.055;
      node.halo.rotation.z = elapsed * 0.5 + node.phase;
    });

    modules.forEach((module, index) => {
      const local = reducedMotion ? 1 : easeOutCubic(clamp01((elapsed - 0.45 - index * 0.1) / 0.9));
      module.group.scale.setScalar(local);
      module.group.position.y = module.position.y + Math.sin(elapsed * 0.8 + module.phase) * 0.07;
      module.group.rotation.y = module.rotation + Math.sin(elapsed * 0.55 + module.phase) * 0.06;
    });

    orbitA.rotation.z = -0.18 + elapsed * 0.06;
    orbitB.rotation.z = 0.42 - elapsed * 0.048;
    orbitC.rotation.z = -0.62 + elapsed * 0.075;
    particles.rotation.y = elapsed * 0.02;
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
