/* global console */
import { Buffer } from 'node:buffer';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob
        .arrayBuffer()
        .then((buffer) => {
          this.result = buffer;
          this.onloadend?.({ target: this });
        })
        .catch((error) => this.onerror?.(error));
    }
  };
}
import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = resolve(ROOT_DIR, 'public/assets/models');

const COLORS = {
  navyDark: 0x03153d,
  navyPanel: 0x061a40,
  deepBlue: 0x052a7f,
  royalBlue: 0x0d52e2,
  electricBlue: 0x0a6cf4,
  cyan: 0x00afe1,
  turquoise: 0x07ccba,
  mint: 0x24e9af,
  screenDark: 0x041331
};

function makeMat(hex, { metalness = 0.45, roughness = 0.32, emissive = 0x000000, emissiveIntensity = 0 } = {}) {
  return new MeshStandardMaterial({
    color: new Color(hex),
    metalness,
    roughness,
    emissive: new Color(emissive),
    emissiveIntensity
  });
}

function createLaptopModel() {
  const laptop = new Group();
  laptop.name = 'ontek-laptop';

  const chassisMat = makeMat(COLORS.navyDark, { metalness: 0.72, roughness: 0.24 });
  const rimMat = makeMat(COLORS.deepBlue, { metalness: 0.8, roughness: 0.2 });
  const deckMat = makeMat(COLORS.navyPanel, { metalness: 0.35, roughness: 0.48 });
  const keyGlowMat = makeMat(COLORS.electricBlue, {
    metalness: 0.2,
    roughness: 0.4,
    emissive: COLORS.cyan,
    emissiveIntensity: 0.38
  });
  const screenMat = makeMat(COLORS.screenDark, {
    metalness: 0.1,
    roughness: 0.18,
    emissive: COLORS.electricBlue,
    emissiveIntensity: 0.16
  });

  // Base deck
  const base = new Mesh(new RoundedBoxGeometry(2.6, 0.085, 1.76, 1, 0.03), chassisMat);
  base.name = 'laptop-base';
  base.position.set(0, 0, 0);
  laptop.add(base);

  // Subtle front accent lip
  const frontLip = new Mesh(new RoundedBoxGeometry(0.62, 0.025, 0.06, 1, 0.01), keyGlowMat);
  frontLip.position.set(0, 0.01, 0.87);
  laptop.add(frontLip);

  // Keyboard recess & rows
  const keyboardBed = new Mesh(new RoundedBoxGeometry(2.2, 0.016, 0.84, 1, 0.008), deckMat);
  keyboardBed.position.set(0, 0.044, -0.22);
  laptop.add(keyboardBed);

  for (let row = 0; row < 4; row += 1) {
    const rowStrip = new Mesh(new BoxGeometry(2.04, 0.012, 0.13), keyGlowMat);
    rowStrip.position.set(0, 0.052, -0.5 + row * 0.18);
    laptop.add(rowStrip);
  }

  // Trackpad
  const trackpad = new Mesh(new RoundedBoxGeometry(0.76, 0.012, 0.48, 1, 0.006), rimMat);
  trackpad.position.set(0, 0.046, 0.5);
  laptop.add(trackpad);

  // Hinge
  const hinge = new Mesh(new CylinderGeometry(0.042, 0.042, 2.1, 16), rimMat);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.055, -0.86);
  laptop.add(hinge);

  // Lid pivot
  const lid = new Group();
  lid.name = 'laptop-lid';
  lid.position.set(0, 0.055, -0.86);
  lid.rotation.x = -0.3;

  const lidBack = new Mesh(new RoundedBoxGeometry(2.6, 1.66, 0.055, 1, 0.025), chassisMat);
  lidBack.position.set(0, 0.84, -0.02);
  lid.add(lidBack);

  const screenBezel = new Mesh(new RoundedBoxGeometry(2.48, 1.54, 0.02, 1, 0.01), deckMat);
  screenBezel.position.set(0, 0.84, 0.004);
  lid.add(screenBezel);

  const screen = new Mesh(new PlaneGeometry(2.34, 1.42), screenMat);
  screen.name = 'laptop-screen';
  screen.position.set(0, 0.84, 0.016);
  lid.add(screen);

  // Subtle glowing logo emblem on back of lid
  const backEmblem = new Mesh(new CylinderGeometry(0.11, 0.11, 0.01, 6), keyGlowMat);
  backEmblem.rotation.x = Math.PI / 2;
  backEmblem.position.set(0, 0.86, -0.05);
  lid.add(backEmblem);

  laptop.add(lid);
  return laptop;
}

function createTabletModel() {
  const tablet = new Group();
  tablet.name = 'ontek-tablet';

  const bodyMat = makeMat(COLORS.navyPanel, { metalness: 0.65, roughness: 0.25 });
  const rimMat = makeMat(COLORS.electricBlue, {
    metalness: 0.78,
    roughness: 0.22,
    emissive: COLORS.electricBlue,
    emissiveIntensity: 0.14
  });
  const screenMat = makeMat(COLORS.screenDark, {
    metalness: 0.1,
    roughness: 0.16,
    emissive: COLORS.cyan,
    emissiveIntensity: 0.15
  });

  const body = new Mesh(new RoundedBoxGeometry(1.42, 1.94, 0.065, 1, 0.03), bodyMat);
  tablet.add(body);

  const frameRim = new Mesh(new RoundedBoxGeometry(1.36, 1.88, 0.07, 1, 0.025), rimMat);
  frameRim.scale.set(1, 1, 0.88);
  tablet.add(frameRim);

  const screen = new Mesh(new PlaneGeometry(1.24, 1.74), screenMat);
  screen.name = 'tablet-screen';
  screen.position.set(0, 0, 0.035);
  tablet.add(screen);

  const cameraDot = new Mesh(
    new CylinderGeometry(0.018, 0.018, 0.01, 12),
    makeMat(COLORS.turquoise, { emissive: COLORS.mint, emissiveIntensity: 0.6 })
  );
  cameraDot.rotation.x = Math.PI / 2;
  cameraDot.position.set(0, 0.91, 0.034);
  tablet.add(cameraDot);

  return tablet;
}

function createSmartphoneModel() {
  const phone = new Group();
  phone.name = 'ontek-smartphone';

  const bodyMat = makeMat(COLORS.navyDark, { metalness: 0.72, roughness: 0.22 });
  const rimMat = makeMat(COLORS.cyan, {
    metalness: 0.82,
    roughness: 0.2,
    emissive: COLORS.cyan,
    emissiveIntensity: 0.18
  });
  const screenMat = makeMat(COLORS.screenDark, {
    metalness: 0.08,
    roughness: 0.15,
    emissive: COLORS.turquoise,
    emissiveIntensity: 0.15
  });

  const body = new Mesh(new RoundedBoxGeometry(0.68, 1.38, 0.07, 1, 0.032), bodyMat);
  phone.add(body);

  const edge = new Mesh(new RoundedBoxGeometry(0.7, 1.4, 0.045, 1, 0.03), rimMat);
  phone.add(edge);

  const screen = new Mesh(new PlaneGeometry(0.58, 1.24), screenMat);
  screen.name = 'phone-screen';
  screen.position.set(0, 0, 0.037);
  phone.add(screen);

  const pill = new Mesh(
    new RoundedBoxGeometry(0.16, 0.026, 0.01, 1, 0.01),
    makeMat(COLORS.navyPanel, { metalness: 0.3, roughness: 0.5 })
  );
  pill.position.set(0, 0.57, 0.038);
  phone.add(pill);

  return phone;
}

function exportGlb(object, outPath) {
  const exporter = new GLTFExporter();
  return new Promise((resolveExport, rejectExport) => {
    exporter.parse(
      object,
      async (result) => {
        try {
          if (!(result instanceof ArrayBuffer)) {
            throw new Error(`Expected binary ArrayBuffer for ${outPath}`);
          }
          await writeFile(outPath, Buffer.from(result));
          resolveExport(result.byteLength);
        } catch (error) {
          rejectExport(error);
        }
      },
      (error) => rejectExport(error),
      { binary: true }
    );
  });
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const results = await Promise.all([
    exportGlb(createLaptopModel(), resolve(OUT_DIR, 'laptop.glb')),
    exportGlb(createTabletModel(), resolve(OUT_DIR, 'tablet.glb')),
    exportGlb(createSmartphoneModel(), resolve(OUT_DIR, 'smartphone.glb'))
  ]);
  console.log(
    `Generated GLB models: laptop.glb (${results[0]} B), tablet.glb (${results[1]} B), smartphone.glb (${results[2]} B)`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
