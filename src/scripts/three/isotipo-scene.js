import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  EllipseCurve,
  EquirectangularReflectionMapping,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Timer,
  Vector2,
  Vector3,
  WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { watchThreeTheme } from './theme-tint.js';

const TAU = Math.PI * 2;
const RAD_TO_DEG = 180 / Math.PI;
const BRAND = {
  navy: 0x03153d,
  deep: 0x052a7f,
  royal: 0x0d52e2,
  electric: 0x0a6cf4,
  cyan: 0x00afe1,
  turquoise: 0x07ccba
};

/**
 * Radius of a pointy-top regular hexagon at a given angle.
 * Keeps the exact silhouette of the ONTEK isotipo before corner rounding.
 */
function hexRadius(theta) {
  const local = (((theta - Math.PI / 2) % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3);
  const phi = local - Math.PI / 6;
  return Math.cos(Math.PI / 6) / Math.cos(phi);
}

/** Rounded hexagonal outline sampled in polar coordinates. */
function buildOutline(samples = 480, blur = 22) {
  const raw = new Float32Array(samples);

  for (let index = 0; index < samples; index += 1) {
    raw[index] = hexRadius((index / samples) * TAU);
  }

  const smooth = new Float32Array(samples);
  let max = 0;

  for (let index = 0; index < samples; index += 1) {
    let sum = 0;

    for (let offset = -blur; offset <= blur; offset += 1) {
      sum += raw[(index + offset + samples) % samples];
    }

    smooth[index] = sum / (blur * 2 + 1);
    max = Math.max(max, smooth[index]);
  }

  for (let index = 0; index < samples; index += 1) {
    smooth[index] /= max;
  }

  return smooth;
}

const OUTLINE = buildOutline();

function radiusAt(theta) {
  const samples = OUTLINE.length;
  const position = ((((theta % TAU) + TAU) % TAU) / TAU) * samples;
  const index = Math.floor(position);
  const fraction = position - index;
  const current = OUTLINE[index % samples];
  const next = OUTLINE[(index + 1) % samples];

  return current * (1 - fraction) + next * fraction;
}

function makeGradientLut(stops, size = 160) {
  const lut = [];

  for (let index = 0; index < size; index += 1) {
    const t = index / (size - 1);
    let from = stops[0];
    let to = stops[stops.length - 1];

    for (let stopIndex = 1; stopIndex < stops.length; stopIndex += 1) {
      if (t <= stops[stopIndex].t) {
        from = stops[stopIndex - 1];
        to = stops[stopIndex];
        break;
      }
    }

    const span = to.t - from.t || 1;
    const local = Math.min(Math.max((t - from.t) / span, 0), 1);
    lut.push(new Color(from.color).lerp(new Color(to.color), local));
  }

  return lut;
}

function paintBand(geometry, startAngle, spanAngle, lut) {
  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  const startDeg = (((startAngle * RAD_TO_DEG) % 360) + 360) % 360;
  const spanDeg = spanAngle * RAD_TO_DEG;

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    const deg = ((Math.atan2(y, x) * RAD_TO_DEG) % 360 + 360) % 360;
    const delta = ((deg - startDeg) % 360 + 360) % 360;
    const t = Math.min(delta / spanDeg, 1);
    const color = lut[Math.round(t * (lut.length - 1))];

    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
}

function createBand({
  outerStart,
  outerEnd,
  innerStart,
  innerEnd,
  innerScale,
  z,
  stops
}) {
  const shape = new Shape();
  const segments = 128;
  const outer = [];

  for (let index = 0; index <= segments; index += 1) {
    const theta = outerStart + ((outerEnd - outerStart) * index) / segments;
    const radius = radiusAt(theta);
    outer.push(new Vector2(Math.cos(theta) * radius, Math.sin(theta) * radius));
  }

  const inner = [];

  for (let index = 0; index <= segments; index += 1) {
    const theta = innerStart + ((innerEnd - innerStart) * index) / segments;
    const radius = radiusAt(theta) * innerScale;
    inner.push(new Vector2(Math.cos(theta) * radius, Math.sin(theta) * radius));
  }

  inner.reverse();
  shape.setFromPoints(outer.concat(inner));

  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.34,
    steps: 1,
    curveSegments: 8,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.055,
    bevelSegments: 2
  });

  geometry.translate(0, 0, -0.17);
  paintBand(geometry, outerStart, outerEnd - outerStart, makeGradientLut(stops));

  const material = new MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.4,
    roughness: 0.3,
    envMapIntensity: 0.85,
    emissive: 0x031a3d,
    emissiveIntensity: 0.35
  });

  const mesh = new Mesh(geometry, material);
  mesh.position.z = z;
  return mesh;
}

function createRoundedCube(size, color, position) {
  const geometry = new RoundedBoxGeometry(size, size, size, 3, size * 0.26);
  const material = new MeshStandardMaterial({
    color,
    metalness: 0.35,
    roughness: 0.28,
    envMapIntensity: 0.9,
    emissive: new Color(color).multiplyScalar(0.16)
  });

  const mesh = new Mesh(geometry, material);
  mesh.position.copy(position);
  mesh.userData.baseY = position.y;
  return mesh;
}

function makeGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);

  gradient.addColorStop(0, 'rgba(10, 108, 244, 0.55)');
  gradient.addColorStop(0.42, 'rgba(0, 175, 225, 0.22)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function makeEnvironment() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 0, 256);

  gradient.addColorStop(0, '#0a6cf4');
  gradient.addColorStop(0.42, '#052a7f');
  gradient.addColorStop(0.72, '#03153d');
  gradient.addColorStop(1, '#010a1f');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 256);

  const spot = (x, y, radius, color) => {
    const glow = context.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, color);
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    context.fillStyle = glow;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  };

  spot(120, 52, 92, 'rgba(0, 220, 255, 0.9)');
  spot(388, 44, 74, 'rgba(7, 204, 186, 0.8)');
  spot(304, 196, 84, 'rgba(10, 108, 244, 0.6)');

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function roundedRectPath(context, x, y, width, height, radius) {
  if (typeof context.roundRect === 'function') {
    context.roundRect(x, y, width, height, radius);
    return;
  }

  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function makePanelTexture(label) {
  const width = 256;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');

  context.beginPath();
  roundedRectPath(context, 4, 4, width - 8, height - 8, 20);
  context.fillStyle = 'rgba(6, 24, 52, 0.72)';
  context.fill();
  context.strokeStyle = 'rgba(0, 175, 225, 0.75)';
  context.lineWidth = 3;
  context.stroke();

  context.beginPath();
  context.arc(30, 34, 6, 0, TAU);
  context.fillStyle = '#07ccba';
  context.fill();

  context.fillStyle = '#dff6ff';
  context.font = '600 36px "Segoe UI", system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(label, width / 2, height / 2 + 12);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createOrbit(radius, tiltX, tiltZ, color, opacity, nodeAngles) {
  const group = new Group();
  const curve = new EllipseCurve(0, 0, radius, radius, 0, TAU, false, 0);
  const points = curve.getPoints(140).map((point) => new Vector3(point.x, 0, point.y));
  const geometry = new BufferGeometry().setFromPoints(points);
  const line = new Line(
    geometry,
    new LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false })
  );

  group.add(line);

  nodeAngles.forEach((angle) => {
    const node = new Mesh(
      new SphereGeometry(0.032, 12, 12),
      new MeshBasicMaterial({ color, toneMapped: false })
    );
    node.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    group.add(node);
  });

  group.rotation.set(tiltX, 0, tiltZ);
  return group;
}

function createParticles(count) {
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const radius = 2.2 + Math.random() * 2.1;
    const theta = Math.random() * TAU;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = radius * Math.cos(phi) * 0.75;
    positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 0.6;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));

  return new Points(
    geometry,
    new PointsMaterial({
      color: 0x9fe8ff,
      size: 0.036,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: AdditiveBlending,
      sizeAttenuation: true
    })
  );
}

function createPanels() {
  const group = new Group();
  const definitions = [
    { label: '</>', position: new Vector3(1.46, 0.42, 0.62), scale: 0.62 },
    { label: 'UI', position: new Vector3(-1.36, 0.72, 0.42), scale: 0.56 },
    { label: 'API', position: new Vector3(-1.18, -0.82, 0.66), scale: 0.58 }
  ];

  definitions.forEach(({ label, position, scale }, index) => {
    const sprite = new Sprite(
      new SpriteMaterial({
        map: makePanelTexture(label),
        transparent: true,
        depthWrite: false,
        opacity: 0.94
      })
    );

    sprite.position.copy(position);
    sprite.scale.set(scale, scale * 0.5, 1);
    sprite.userData.baseY = position.y;
    sprite.userData.phase = index * 1.7;
    group.add(sprite);
  });

  return group;
}

function disposeScene(scene, renderer) {
  scene.traverse((object) => {
    object.geometry?.dispose?.();
    const materials = Array.isArray(object.material) ? object.material : [object.material];

    materials.forEach((material) => {
      if (!material) {
        return;
      }

      material.map?.dispose?.();
      material.dispose?.();
    });
  });

  renderer.dispose();
}

export function createIsotipoScene(container, { reducedMotion = false } = {}) {
  const mobile = window.matchMedia('(max-width: 767px)').matches;
  const staticMode = reducedMotion;
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 6.3);

  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.appendChild(renderer.domElement);

  scene.environment = makeEnvironment();
  scene.environmentIntensity = 1.05;

  const root = new Group();
  root.rotation.set(-0.06, -0.12, 0.02);
  root.scale.setScalar(1.16);
  scene.add(root);

  const leftBand = createBand({
    outerStart: (78 * Math.PI) / 180,
    outerEnd: (282 * Math.PI) / 180,
    innerStart: (90 * Math.PI) / 180,
    innerEnd: (270 * Math.PI) / 180,
    innerScale: 0.52,
    z: 0.05,
    stops: [
      { t: 0, color: BRAND.electric },
      { t: 0.44, color: BRAND.royal },
      { t: 0.78, color: BRAND.deep },
      { t: 1, color: BRAND.navy }
    ]
  });

  const rightBand = createBand({
    outerStart: (258 * Math.PI) / 180,
    outerEnd: (462 * Math.PI) / 180,
    innerStart: (270 * Math.PI) / 180,
    innerEnd: (450 * Math.PI) / 180,
    innerScale: 0.52,
    z: -0.05,
    stops: [
      { t: 0, color: BRAND.electric },
      { t: 0.26, color: BRAND.cyan },
      { t: 0.62, color: BRAND.turquoise },
      { t: 1, color: BRAND.turquoise }
    ]
  });

  root.add(leftBand, rightBand);

  const cubes = new Group();
  cubes.add(
    createRoundedCube(0.46, BRAND.turquoise, new Vector3(1.16, 1.34, 0.3)),
    createRoundedCube(0.32, BRAND.cyan, new Vector3(0.86, 0.98, 0.42)),
    createRoundedCube(0.23, BRAND.royal, new Vector3(1.3, 0.82, 0.24))
  );
  root.add(cubes);

  const orbitA = createOrbit(1.42, 1.18, 0.12, BRAND.cyan, 0.34, [0.6, 2.4, 4.3]);
  const orbitB = createOrbit(1.68, 1.32, -0.34, BRAND.turquoise, 0.26, [1.2, 3.6]);
  root.add(orbitA, orbitB);

  const panels = createPanels();
  root.add(panels);

  const particles = createParticles(mobile ? 50 : 100);
  root.add(particles);

  const glow = new Sprite(
    new SpriteMaterial({
      map: makeGlowTexture(),
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      opacity: 0.85
    })
  );
  glow.position.set(0, 0, -1.4);
  glow.scale.set(5.2, 5.2, 1);
  glow.renderOrder = -1;
  root.add(glow);

  scene.add(new HemisphereLight(0xbfefff, BRAND.navy, 1.35));

  const keyLight = new DirectionalLight(0xffffff, 2.8);
  keyLight.position.set(4, 6, 8);
  scene.add(keyLight);

  const rimLight = new DirectionalLight(BRAND.turquoise, 1.6);
  rimLight.position.set(0, 4, -8);
  scene.add(rimLight);

  const cyanLight = new PointLight(BRAND.cyan, 60, 20, 2);
  cyanLight.position.set(-3, 2, 3);
  scene.add(cyanLight);

  const turquoiseLight = new PointLight(BRAND.turquoise, 70, 20, 2);
  turquoiseLight.position.set(3.5, 0.5, 3);
  scene.add(turquoiseLight);

  let running = false;
  let rafId = 0;
  let elapsed = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  const timer = new Timer();
  timer.connect(document);

  const resize = () => {
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    const maxPixelRatio = mobile ? 1.25 : 1.5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    if (staticMode) {
      renderer.render(scene, camera);
    }
  };

  const renderFrame = () => {
    timer.update();
    const delta = Math.min(timer.getDelta(), 0.05);
    elapsed += delta;

    const targetY = -0.12 + Math.sin(elapsed * 0.32) * 0.32 + parallaxX * 0.2;
    const targetX = -0.06 + Math.sin(elapsed * 0.25 + 1) * 0.05 + parallaxY * 0.12;

    root.rotation.y += (targetY - root.rotation.y) * Math.min(delta * 4, 1);
    root.rotation.x += (targetX - root.rotation.x) * Math.min(delta * 4, 1);
    root.position.y = Math.sin(elapsed * 0.8) * 0.06;

    cubes.children.forEach((cube, index) => {
      cube.position.y = cube.userData.baseY + Math.sin(elapsed * 1.2 + index * 1.9) * 0.03;
      cube.rotation.z = Math.sin(elapsed * 0.6 + index) * 0.08;
    });

    panels.children.forEach((panel) => {
      panel.position.y =
        panel.userData.baseY + Math.sin(elapsed * 0.9 + panel.userData.phase) * 0.04;
    });

    orbitA.rotation.y = elapsed * 0.16;
    orbitB.rotation.y = -elapsed * 0.12;
    particles.rotation.y = elapsed * 0.03;
    particles.rotation.x = elapsed * 0.012;

    renderer.render(scene, camera);
  };

  const loop = () => {
    rafId = requestAnimationFrame(loop);
    renderFrame();
  };

  const start = () => {
    if (running || staticMode) {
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

  if (!staticMode && hero) {
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);
  }

  const resizeObserver =
    'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(container);
  resize();
  renderOnce();
  const unwatchTheme = watchThreeTheme(scene);

  return {
    mode: staticMode ? 'static' : 'animated',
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
      disposeScene(scene, renderer);
      renderer.domElement.remove();
    }
  };
}
