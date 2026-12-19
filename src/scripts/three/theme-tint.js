/* Ajusta los materiales 3D existentes al tema activo sin reconstruir escenas. */

import { THEME_EVENT, getTheme } from '../core/theme.js';

const TINTS = {
  original: [1, 1, 1],
  emerald: [0.82, 1.12, 0.96],
  black: [0.72, 0.88, 1.18]
};

function tint(color, base, factors) {
  color.setRGB(
    Math.min(1, base.r * factors[0]),
    Math.min(1, base.g * factors[1]),
    Math.min(1, base.b * factors[2])
  );
}

function applyToMaterial(material) {
  if (!material || !material.color) {
    return;
  }

  if (!material.userData.ontekBaseColor) {
    material.userData.ontekBaseColor = material.color.clone();
    if (material.emissive) {
      material.userData.ontekBaseEmissive = material.emissive.clone();
    }
  }

  const factors = TINTS[getTheme()] || TINTS.original;
  tint(material.color, material.userData.ontekBaseColor, factors);
  if (material.emissive && material.userData.ontekBaseEmissive) {
    tint(material.emissive, material.userData.ontekBaseEmissive, factors);
  }
  material.needsUpdate = true;
}

function applyToRoot(root) {
  root.traverse((object) => {
    if (!object.material) {
      return;
    }
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach(applyToMaterial);
  });
}

export function watchThreeTheme(root) {
  applyToRoot(root);
  const onThemeChange = () => applyToRoot(root);
  window.addEventListener(THEME_EVENT, onThemeChange);
  return () => window.removeEventListener(THEME_EVENT, onThemeChange);
}
