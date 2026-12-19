import {
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  CapsuleGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  Timer,
  TorusGeometry,
  WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { watchThreeTheme } from './theme-tint.js';

const TAU = Math.PI * 2;

const BRAND = {
  electric: 0x0a6cf4,
  cyan: 0x00afe1,
  turquoise: 0x07ccba,
  mint: 0x24e9af,
  amber: 0xf6b24a
};

/**
 * Pose per conversational state. Angles in radians.
 * Arm convention: rotation.z = 0 hangs down; ~1.6 horizontal out; ~2.4 raised.
 */
const POSES = {
  idle: {
    bodyPitch: 0.02,
    headPitch: -0.02,
    headRoll: 0,
    armLz: -0.14,
    armRz: 0.14,
    elbowL: -0.16,
    elbowR: -0.16,
    glow: 1,
    eye: 1
  },
  greeting: {
    bodyPitch: -0.02,
    headPitch: 0.05,
    headRoll: -0.05,
    armLz: -0.16,
    armRz: 2.35,
    elbowL: -0.16,
    elbowR: 0.55,
    glow: 1.35,
    eye: 1.08,
    wave: true
  },
  listening: {
    bodyPitch: 0.06,
    headPitch: 0.09,
    headRoll: 0.12,
    armLz: -0.1,
    armRz: 0.1,
    elbowL: -0.24,
    elbowR: -0.24,
    glow: 0.92,
    eye: 1.14
  },
  thinking: {
    bodyPitch: 0.02,
    headPitch: -0.07,
    headRoll: -0.12,
    armLz: -0.14,
    armRz: 2.6,
    elbowL: -0.18,
    elbowR: 1.02,
    glow: 1.12,
    eye: 0.86,
    indicators: true
  },
  responding: {
    bodyPitch: -0.01,
    headPitch: 0.02,
    headRoll: 0.03,
    armLz: -0.95,
    armRz: 1.05,
    elbowL: -0.85,
    elbowR: -0.7,
    glow: 1.4,
    eye: 1
  },
  error: {
    bodyPitch: 0.07,
    headPitch: 0.17,
    headRoll: -0.18,
    armLz: -0.06,
    armRz: 0.06,
    elbowL: -0.3,
    elbowR: -0.3,
    glow: 0.55,
    eye: 0.38,
    amber: true
  }
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(pointer: fine)').matches;

function createAmbientParticles() {
  const count = 26;
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const radius = 1.55 + Math.random() * 0.85;
    const theta = Math.random() * TAU;
    positions[index * 3] = radius * Math.cos(theta);
    positions[index * 3 + 1] = -0.9 + Math.random() * 2.1;
    positions[index * 3 + 2] = radius * Math.sin(theta) - 0.4;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));

  return new Points(
    geometry,
    new PointsMaterial({
      color: 0x9fe9ff,
      size: 0.035,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: AdditiveBlending
    })
  );
}

function createRobot() {
  const rig = new Group();

  const metal = new MeshStandardMaterial({ color: 0xa8bcd8, metalness: 0.9, roughness: 0.3 });
  const metalDark = new MeshStandardMaterial({ color: 0x16213c, metalness: 0.86, roughness: 0.36 });
  const glass = new MeshStandardMaterial({
    color: 0x0a1b3c,
    metalness: 0.94,
    roughness: 0.08,
    transparent: true,
    opacity: 0.58
  });
  const visorMat = new MeshStandardMaterial({ color: 0x04101f, metalness: 1, roughness: 0.14 });
  const eyeMat = new MeshStandardMaterial({
    color: BRAND.mint,
    emissive: BRAND.mint,
    emissiveIntensity: 2,
    roughness: 0.24
  });
  const glowCyan = new MeshStandardMaterial({
    color: BRAND.cyan,
    emissive: BRAND.cyan,
    emissiveIntensity: 1.6,
    roughness: 0.26
  });
  const glowTurq = new MeshStandardMaterial({
    color: BRAND.turquoise,
    emissive: BRAND.turquoise,
    emissiveIntensity: 1.3,
    roughness: 0.28
  });
  const glowMint = new MeshStandardMaterial({
    color: BRAND.mint,
    emissive: BRAND.mint,
    emissiveIntensity: 1.2,
    roughness: 0.3
  });

  const body = new Group();
  rig.add(body);

  // Compact hover base
  const pad = new Mesh(new CylinderGeometry(0.28, 0.36, 0.11, 24), metalDark);
  pad.position.y = -1.36;
  rig.add(pad);

  const padRing = new Mesh(new TorusGeometry(0.4, 0.028, 8, 48), glowTurq);
  padRing.rotation.x = Math.PI / 2;
  padRing.position.y = -1.33;
  rig.add(padRing);

  const padGlow = new Mesh(
    new CircleGeometry(0.52, 24),
    new MeshBasicMaterial({
      color: BRAND.turquoise,
      transparent: true,
      opacity: 0.16,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
  padGlow.rotation.x = -Math.PI / 2;
  padGlow.position.y = -1.4;
  rig.add(padGlow);

  // Support struts
  for (const side of [-1, 1]) {
    const strut = new Mesh(new CylinderGeometry(0.05, 0.075, 0.62, 12), metal);
    strut.position.set(side * 0.19, -0.92, 0);
    strut.rotation.z = side * 0.08;
    rig.add(strut);

    const joint = new Mesh(new SphereGeometry(0.085, 14, 12), metalDark);
    joint.position.set(side * 0.21, -1.21, 0);
    rig.add(joint);
  }

  // Torso
  const torsoMesh = new Mesh(new RoundedBoxGeometry(0.84, 0.9, 0.5, 5, 0.14), metal);
  torsoMesh.position.y = -0.12;
  body.add(torsoMesh);

  const chestPanel = new Mesh(new RoundedBoxGeometry(0.6, 0.5, 0.07, 4, 0.06), glass);
  chestPanel.position.set(0, -0.1, 0.25);
  body.add(chestPanel);

  const chestCore = new Mesh(new CircleGeometry(0.072, 22), glowCyan);
  chestCore.position.set(0, -0.02, 0.3);
  body.add(chestCore);

  const chestHalo = new Mesh(
    new CircleGeometry(0.14, 22),
    new MeshBasicMaterial({
      color: BRAND.cyan,
      transparent: true,
      opacity: 0.2,
      blending: AdditiveBlending,
      depthWrite: false
    })
  );
  chestHalo.position.set(0, -0.02, 0.29);
  body.add(chestHalo);

  const indicators = [-1, 0, 1].map((slot) => {
    const dot = new Mesh(new CircleGeometry(0.021, 14), glowMint);
    dot.position.set(slot * 0.075, -0.3, 0.3);
    body.add(dot);
    return dot;
  });

  // Neck + head pivot
  const neck = new Mesh(new CylinderGeometry(0.1, 0.12, 0.12, 14), metalDark);
  neck.position.y = 0.4;
  body.add(neck);

  const headPivot = new Group();
  headPivot.position.set(0, 0.46, 0);
  body.add(headPivot);

  const head = new Mesh(new RoundedBoxGeometry(0.72, 0.58, 0.52, 5, 0.16), metal);
  head.position.y = 0.3;
  headPivot.add(head);

  const headBand = new Mesh(new RoundedBoxGeometry(0.74, 0.06, 0.54, 3, 0.03), metalDark);
  headBand.position.y = 0.52;
  headPivot.add(headBand);

  const visor = new Mesh(new RoundedBoxGeometry(0.56, 0.28, 0.08, 4, 0.07), visorMat);
  visor.position.set(0, 0.31, 0.24);
  headPivot.add(visor);

  const eyeRig = new Group();
  eyeRig.position.set(0, 0.31, 0.285);
  headPivot.add(eyeRig);

  const eyeGeo = new RoundedBoxGeometry(0.1, 0.14, 0.035, 3, 0.03);
  for (const side of [-1, 1]) {
    const eye = new Mesh(eyeGeo, eyeMat);
    eye.position.x = side * 0.145;
    eyeRig.add(eye);
  }

  // Ear pods
  for (const side of [-1, 1]) {
    const pod = new Mesh(new CylinderGeometry(0.1, 0.1, 0.08, 16), metalDark);
    pod.rotation.z = Math.PI / 2;
    pod.position.set(side * 0.37, 0.3, 0);
    headPivot.add(pod);

    const podRing = new Mesh(new TorusGeometry(0.1, 0.018, 8, 24), glowTurq);
    podRing.rotation.y = Math.PI / 2;
    podRing.position.set(side * 0.405, 0.3, 0);
    headPivot.add(podRing);
  }

  // Antenna
  const antenna = new Mesh(new CylinderGeometry(0.014, 0.014, 0.16, 8), metalDark);
  antenna.position.set(0, 0.65, 0);
  headPivot.add(antenna);

  const antennaTip = new Mesh(new SphereGeometry(0.045, 14, 12), glowMint);
  antennaTip.position.set(0, 0.74, 0);
  headPivot.add(antennaTip);

  // Arms
  const makeArm = (side) => {
    const shoulder = new Group();
    shoulder.position.set(side * 0.5, 0.06, 0);
    body.add(shoulder);

    const pad = new Mesh(new SphereGeometry(0.115, 16, 12), metalDark);
    shoulder.add(pad);

    const upper = new Mesh(new CapsuleGeometry(0.072, 0.26, 4, 10), metal);
    upper.position.y = -0.2;
    shoulder.add(upper);

    const elbow = new Group();
    elbow.position.y = -0.4;
    shoulder.add(elbow);

    const joint = new Mesh(new SphereGeometry(0.075, 12, 10), metalDark);
    elbow.add(joint);

    const fore = new Mesh(new CapsuleGeometry(0.058, 0.24, 4, 10), metal);
    fore.position.y = -0.17;
    elbow.add(fore);

    const wrist = new Group();
    wrist.position.y = -0.33;
    elbow.add(wrist);

    const palm = new Mesh(new RoundedBoxGeometry(0.13, 0.15, 0.095, 3, 0.04), metalDark);
    palm.position.y = -0.05;
    wrist.add(palm);

    for (let finger = 0; finger < 3; finger += 1) {
      const digit = new Mesh(new BoxGeometry(0.03, 0.1, 0.038), metal);
      digit.position.set((finger - 1) * 0.038, -0.15, 0);
      wrist.add(digit);
    }

    return { shoulder, elbow, wrist };
  };

  const armL = makeArm(-1);
  const armR = makeArm(1);

  return {
    rig,
    body,
    torsoMesh,
    headPivot,
    eyeRig,
    armL,
    armR,
    padRing,
    padGlow,
    chestCore,
    chestHalo,
    indicators,
    eyeMat,
    glowMats: [eyeMat, glowCyan, glowTurq, glowMint]
  };
}

export function createAiCoreScene(container, options = {}) {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'low-power'
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = 'srgb';

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 30);
  camera.position.set(0, 0.1, 6.2);
  camera.lookAt(0, -0.05, 0);

  scene.add(new AmbientLight(0x2a4372, 1.6));

  const cyanLight = new PointLight(BRAND.cyan, 10, 15);
  cyanLight.position.set(-2.3, 1.8, 3);
  scene.add(cyanLight);

  const mintLight = new PointLight(BRAND.mint, 7, 15);
  mintLight.position.set(2.3, -1.2, 2.6);
  scene.add(mintLight);

  const fillLight = new PointLight(0xbfe4ff, 3.2, 12);
  fillLight.position.set(0, 2.2, 4.5);
  scene.add(fillLight);

  const parts = createRobot();
  scene.add(parts.rig);

  const particles = createAmbientParticles();
  scene.add(particles);

  container.appendChild(renderer.domElement);
  const unwatchTheme = watchThreeTheme(scene);

  const cur = {
    bodyPitch: 0.02,
    bodyRoll: 0,
    headPitch: -0.02,
    headYaw: 0,
    headRoll: 0,
    armLx: 0,
    armLz: -0.14,
    armRx: 0,
    armRz: 0.14,
    elbowL: -0.16,
    elbowR: -0.16,
    glow: 1,
    eye: 1
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let state = 'idle';
  let running = false;
  let rafId = 0;
  let pulse = 0;
  let greetTimer = 0;
  let blinkAt = 0;
  let blinkUntil = 0;
  let eyeScale = 1;
  let glowColor = new Color(BRAND.cyan);
  const tintTarget = new Color(BRAND.mint);
  const amberColor = new Color(BRAND.amber);

  const timer = new Timer();

  const resize = () => {
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const onPointerMove = (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointer.tx = Math.max(-1, Math.min(1, nx));
    pointer.ty = Math.max(-1, Math.min(1, ny));
  };

  const applyPose = (elapsed, pose) => {
    const wave = pose.wave ? Math.sin(elapsed * 7) : 0;
    const gesture = state === 'responding' ? Math.sin(elapsed * 2.4) : 0;
    const gestureAlt = state === 'responding' ? Math.sin(elapsed * 2.4 + 1.1) : 0;

    const target = {
      bodyPitch: pose.bodyPitch + Math.sin(elapsed * 1.6) * (state === 'idle' ? 0.012 : 0.004),
      bodyRoll: Math.sin(elapsed * 0.5) * (state === 'idle' ? 0.018 : 0.006),
      headPitch: pose.headPitch - pointer.ty * 0.1 + Math.sin(elapsed * 0.6) * 0.02,
      headYaw: pointer.x * 0.22 + Math.sin(elapsed * 0.4) * (state === 'idle' ? 0.09 : 0.03),
      headRoll: pose.headRoll,
      armLx: 0,
      armLz: pose.armLz + (state === 'responding' ? gesture * 0.22 : 0),
      armRx: 0,
      armRz: pose.armRz + wave * 0.36 + (state === 'responding' ? gestureAlt * 0.18 : 0),
      elbowL: pose.elbowL + (state === 'responding' ? gestureAlt * 0.2 : 0),
      elbowR: pose.elbowR + wave * 0.32 + gesture * 0.16,
      glow: pose.glow,
      eye: pose.eye
    };

    Object.keys(cur).forEach((key) => {
      cur[key] += (target[key] - cur[key]) * 0.12;
    });

    parts.body.rotation.x = cur.bodyPitch;
    parts.body.rotation.z = cur.bodyRoll;
    parts.headPivot.rotation.x = cur.headPitch;
    parts.headPivot.rotation.y = cur.headYaw;
    parts.headPivot.rotation.z = cur.headRoll;

    parts.armL.shoulder.rotation.z = cur.armLz;
    parts.armR.shoulder.rotation.z = cur.armRz;
    parts.armL.elbow.rotation.z = cur.elbowL;
    parts.armR.elbow.rotation.z = cur.elbowR;

    // Breathing / hover
    const breathe = state === 'idle' ? Math.sin(elapsed * 1.6) : Math.sin(elapsed * 1.2) * 0.4;
    parts.torsoMesh.scale.y = 1 + breathe * 0.012;
    parts.rig.position.y = Math.sin(elapsed * 1.1) * 0.012 + pulse * 0.05;
    parts.rig.rotation.y = Math.sin(elapsed * 0.32) * (state === 'idle' ? 0.05 : 0.02) + pointer.x * 0.05;

    // Base ring + chest glow
    parts.padRing.rotation.z = elapsed * 0.5;
    parts.padRing.material.emissiveIntensity = 1.1 + pulse * 1.4;
    parts.padGlow.material.opacity = 0.13 + pulse * 0.2;
    parts.chestHalo.material.opacity = 0.16 + pulse * 0.3 + (state === 'responding' ? 0.08 : 0);
    parts.chestCore.scale.setScalar(1 + pulse * 0.35);

    // Indicator lights (thinking sequence)
    parts.indicators.forEach((dot, index) => {
      if (state === 'thinking') {
        dot.material.emissiveIntensity = 0.5 + Math.abs(Math.sin(elapsed * 3 - index * 0.7)) * 1.9;
      } else {
        dot.material.emissiveIntensity = 0.45 + Math.abs(Math.sin(elapsed * 0.9 + index * 0.5)) * 0.35;
      }
    });

    // Blink (only while animated)
    if (elapsed > blinkAt && blinkUntil === 0) {
      blinkUntil = elapsed + 0.13;
      blinkAt = elapsed + 2.6 + Math.random() * 3.4;
    }
    if (blinkUntil && elapsed > blinkUntil) blinkUntil = 0;

    const eyeTarget = blinkUntil ? 0.06 : cur.eye;
    eyeScale += (eyeTarget - eyeScale) * (blinkUntil ? 0.55 : 0.28);
    parts.eyeRig.scale.y = eyeScale;

    // Cursor influence on eyes (subtle)
    parts.eyeRig.position.x = pointer.x * 0.012;

    // Color tint (cyan family / amber on error)
    tintTarget.copy(state === 'error' ? amberColor : glowColor);
    walkGlow(tintTarget);
    pulse *= 0.94;
    particles.rotation.y = elapsed * 0.04;
  };

  function walkGlow(targetColor) {
    parts.glowMats.forEach((material) => {
      material.emissive.lerp(targetColor, 0.06);
    });
    parts.eyeMat.color.lerp(targetColor, 0.06);
    cyanLight.color.lerp(targetColor, 0.05);
  }

  const renderFrame = () => {
    timer.update();
    const elapsed = timer.getElapsed();
    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    const pose = POSES[state] || POSES.idle;
    applyPose(elapsed, pose);
    renderer.render(scene, camera);
  };

  const loop = () => {
    rafId = requestAnimationFrame(loop);
    renderFrame();
  };

  const start = () => {
    if (running || options.reducedMotion || reducedMotion()) return;
    running = true;
    if (finePointer()) window.addEventListener('pointermove', onPointerMove, { passive: true });
    timer.reset();
    loop();
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
  };

  const renderStatic = () => {
    const pose = POSES[state] || POSES.idle;
    Object.assign(cur, {
      bodyPitch: pose.bodyPitch,
      bodyRoll: 0,
      headPitch: pose.headPitch,
      headYaw: 0,
      headRoll: pose.headRoll,
      armLz: pose.armLz,
      armRz: pose.armRz,
      elbowL: pose.elbowL,
      elbowR: pose.elbowR,
      glow: pose.glow,
      eye: pose.eye
    });
    pointer.x = 0;
    pointer.y = 0;
    applyPose(1.4, pose);
    parts.eyeRig.scale.y = state === 'error' ? 0.4 : 1;
    renderer.render(scene, camera);
  };

  const setState = (nextState) => {
    if (!POSES[nextState]) return;
    state = nextState;
    container.dataset.state = nextState;
    if (options.reducedMotion || reducedMotion()) {
      renderStatic();
      return;
    }
    if (nextState === 'greeting') {
      window.clearTimeout(greetTimer);
      greetTimer = window.setTimeout(() => {
        if (state === 'greeting') setState('idle');
      }, 2600);
    }
  };

  const greet = () => setState('greeting');

  const triggerPulse = () => {
    pulse = Math.min(pulse + 0.45, 0.8);
  };

  const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(container);
  resize();
  renderStatic();

  const reduced = options.reducedMotion || reducedMotion();

  return {
    mode: reduced ? 'static' : 'animated',
    start,
    stop,
    setState,
    greet,
    pulse: triggerPulse,
    renderOnce: renderStatic,
    dispose: () => {
      stop();
      unwatchTheme();
      window.clearTimeout(greetTimer);
      timer.dispose();
      resizeObserver?.disconnect();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    }
  };
}
