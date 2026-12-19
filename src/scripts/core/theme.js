/* ONTEK: tema visual global con persistencia local. */

export const DEFAULT_THEME = 'original';
export const THEME_STORAGE_KEY = 'ontek.theme';
export const THEME_EVENT = 'ontek:themechange';

export const THEMES = [
  { id: 'original', label: 'ONTEK Original' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'black', label: 'Black' }
];

const THEME_META = {
  original: { themeColor: '#03153d', colorScheme: 'light' },
  emerald: { themeColor: '#022c22', colorScheme: 'light' },
  black: { themeColor: '#05080e', colorScheme: 'dark' }
};

let currentTheme = null;
let initialized = false;

export function isSupportedTheme(theme) {
  return Object.prototype.hasOwnProperty.call(THEME_META, theme);
}

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isSupportedTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function persistTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Sin almacenamiento disponible el tema se mantiene durante la sesión.
  }
}

function applyDocumentTheme(theme) {
  const meta = THEME_META[theme];
  document.documentElement.dataset.theme = theme;

  const themeColor = document.head.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute('content', meta.themeColor);
  }

  const colorScheme = document.head.querySelector('meta[name="color-scheme"]');
  if (colorScheme) {
    colorScheme.setAttribute('content', meta.colorScheme);
  }
}

export function getTheme() {
  if (!currentTheme) {
    currentTheme = readStoredTheme() || DEFAULT_THEME;
  }
  return currentTheme;
}

export function setTheme(theme, options = {}) {
  if (!isSupportedTheme(theme)) {
    return;
  }

  const previous = getTheme();
  currentTheme = theme;
  if (options.persist !== false) {
    persistTheme(theme);
  }
  applyDocumentTheme(theme);

  if (previous !== theme || initialized) {
    window.dispatchEvent(
      new CustomEvent(THEME_EVENT, { detail: { theme, previous } })
    );
  }
}

export function initTheme() {
  if (!initialized) {
    initialized = true;
    setTheme(readStoredTheme() || DEFAULT_THEME);

    window.addEventListener('storage', (event) => {
      if (event.key !== THEME_STORAGE_KEY) {
        return;
      }
      if (isSupportedTheme(event.newValue) && event.newValue !== getTheme()) {
        setTheme(event.newValue, { persist: false });
      }
    });
  }
  return getTheme();
}
