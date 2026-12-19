import {
  DEFAULT_LOCALE,
  LOCALE_META,
  LOCALES,
  STORAGE_KEY,
  isSupportedLocale
} from './config.js';
import { PAGE_META, resolvePageKey } from './seo.js';
import { THEMES, getTheme, initTheme, setTheme } from '../scripts/core/theme.js';
import en from './locales/en.json';
import icr from './locales/icr.json';

const DICTIONARIES = {
  en,
  icr
};

const TRANSLATABLE_ATTRIBUTES = ['aria-label', 'placeholder', 'title', 'alt'];
const SKIP_SELECTOR = 'script, style, noscript, template, svg, [data-i18n-ignore]';

let currentLocale = null;
let initialized = false;
let textRecords = [];
let attrRecords = [];
let jsonLdRecords = [];

function readStoredLocale() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isSupportedLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

function persistLocale(locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Sin almacenamiento disponible se mantiene el idioma durante la sesión actual.
  }
}

function normalizeSource(value) {
  return String(value).replace(/\s+/g, ' ').trim();
}

export function getLocale() {
  if (!currentLocale) {
    currentLocale = readStoredLocale() || DEFAULT_LOCALE;
  }
  return currentLocale;
}

export function getLocaleMeta(locale = getLocale()) {
  return LOCALE_META[locale] || LOCALE_META[DEFAULT_LOCALE];
}

export function t(source, vars) {
  if (typeof source !== 'string' || source === '') {
    return source || '';
  }

  const key = normalizeSource(source);
  const locale = getLocale();
  let value;

  if (locale === 'es-CO') {
    value = key;
  } else {
    const candidate = DICTIONARIES[locale]?.[key];
    value = typeof candidate === 'string' && candidate.trim() !== '' ? candidate : key;
  }

  if (vars && typeof vars === 'object') {
    return value.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
    );
  }

  return value;
}

export function hasTranslation(source, locale = getLocale()) {
  if (locale === 'es-CO') {
    return true;
  }
  const key = normalizeSource(source);
  const candidate = DICTIONARIES[locale]?.[key];
  return typeof candidate === 'string' && candidate.trim() !== '';
}

function setMeta(attributeName, attributeValue, content) {
  const selector = `meta[${attributeName}="${attributeValue}"]`;
  const meta = document.head.querySelector(selector);
  if (meta) {
    meta.setAttribute('content', content);
  }
}

function localizeJsonLd(value) {
  if (typeof value === 'string') {
    return t(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => localizeJsonLd(item));
  }
  if (value && typeof value === 'object') {
    const output = {};
    Object.entries(value).forEach(([key, item]) => {
      output[key] = localizeJsonLd(item);
    });
    return output;
  }
  return value;
}

function collectJsonLd() {
  document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
    jsonLdRecords.push({ script, original: script.textContent || '' });
  });
}

function applySeo() {
  const localeMeta = getLocaleMeta();
  const pageKey = resolvePageKey(window.location.pathname);
  const meta = PAGE_META[pageKey] || PAGE_META.home;

  document.title = t(meta.title);
  setMeta('name', 'description', t(meta.description));
  setMeta('property', 'og:title', t(meta.ogTitle));
  setMeta('property', 'og:description', t(meta.ogDescription));
  setMeta('property', 'og:locale', localeMeta.ogLocale);
  setMeta('name', 'twitter:title', t(meta.twitterTitle));
  setMeta('name', 'twitter:description', t(meta.twitterDescription));

  jsonLdRecords.forEach(({ script, original }) => {
    try {
      const parsed = JSON.parse(original);
      if (parsed && typeof parsed === 'object') {
        parsed.inLanguage = localeMeta.htmlLang;
        script.textContent = JSON.stringify(localizeJsonLd(parsed));
      }
    } catch {
      // Si el JSON-LD no se puede leer, se conserva intacto.
    }
  });
}

function collectStaticDom(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP_SELECTOR)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  while (walker.nextNode()) {
    textRecords.push({ node: walker.currentNode, raw: walker.currentNode.nodeValue });
  }

  root.querySelectorAll('*').forEach((element) => {
    if (element.closest(SKIP_SELECTOR)) {
      return;
    }
    TRANSLATABLE_ATTRIBUTES.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) {
        return;
      }
      const raw = element.getAttribute(attribute);
      if (!raw || !raw.trim()) {
        return;
      }
      attrRecords.push({ element, attribute, raw });
    });
  });
}

function applyStaticDom() {
  textRecords.forEach(({ node, raw }) => {
    if (!node.isConnected) {
      return;
    }
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    const next = `${leading}${t(normalizeSource(raw))}${trailing}`;
    if (node.nodeValue !== next) {
      node.nodeValue = next;
    }
  });

  attrRecords.forEach(({ element, attribute, raw }) => {
    if (!element.isConnected) {
      return;
    }
    const next = t(normalizeSource(raw));
    if (element.getAttribute(attribute) !== next) {
      element.setAttribute(attribute, next);
    }
  });
}

function settingsMarkup() {
  return `
    <dialog class="settings-dialog" id="settings-dialog" data-settings-dialog aria-labelledby="settings-title">
      <div class="settings-card">
        <header class="settings-head">
          <div>
            <p class="eyebrow" data-settings-eyebrow></p>
            <h2 class="settings-title" id="settings-title" data-settings-title></h2>
          </div>
          <button class="settings-close" type="button" data-settings-close>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </header>
        <div class="settings-body">
          <label class="settings-label" for="settings-language" data-settings-label></label>
          <p class="settings-desc" data-settings-desc></p>
          <select class="settings-select" id="settings-language" name="language" data-settings-language>
            ${LOCALES.map(
              (locale) =>
                `<option value="${locale.id}">${locale.label}</option>`
            ).join('')}
          </select>
          <fieldset class="settings-group">
            <legend class="settings-label" data-settings-theme-label></legend>
            <p class="settings-desc" data-settings-theme-desc></p>
            <div class="theme-options">
              ${THEMES.map(
                (theme) => `
                  <label class="theme-option" for="settings-theme-${theme.id}">
                    <input
                      class="theme-option-input"
                      type="radio"
                      id="settings-theme-${theme.id}"
                      name="theme"
                      value="${theme.id}"
                      data-settings-theme
                    >
                    <span class="theme-swatch theme-swatch-${theme.id}" aria-hidden="true"></span>
                    <span class="theme-option-label" data-settings-theme-name="${theme.id}">${t(theme.label)}</span>
                  </label>
                `
              ).join('')}
            </div>
          </fieldset>
          <p class="settings-review" data-settings-review></p>
        </div>
      </div>
    </dialog>
  `;
}

function gearIcon() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 8.98 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.62 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.64 8.98a1.7 1.7 0 0 0-.34-1.87l-.06-.06 2.83-2.83.06.06a1.7 1.7 0 0 0 1.87.34A1.7 1.7 0 0 0 10.03 3.08V3h4v.08a1.7 1.7 0 0 0 1.04 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06 2.83 2.83-.06.06a1.7 1.7 0 0 0-.34 1.87A1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"></path></svg>';
}

let settingsElements = null;

function injectSettingsUi() {
  const header = document.querySelector('[data-header]');
  const toggle = header?.querySelector('[data-nav-toggle]');
  if (header && !header.querySelector('[data-open-settings]')) {
    const trigger = document.createElement('button');
    trigger.className = 'header-settings';
    trigger.type = 'button';
    trigger.setAttribute('data-open-settings', '');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', 'settings-dialog');
    trigger.innerHTML = gearIcon();
    const tools = document.createElement('div');
    tools.className = 'header-tools';
    if (toggle && toggle.parentNode) {
      toggle.parentNode.insertBefore(tools, toggle);
      tools.append(trigger, toggle);
    } else {
      tools.append(trigger);
      header.querySelector('.header-inner')?.append(tools);
    }
  }

  if (!document.querySelector('[data-settings-dialog]')) {
    document.body.insertAdjacentHTML('beforeend', settingsMarkup());
  }

  const dialog = document.querySelector('[data-settings-dialog]');
  const trigger = document.querySelector('[data-open-settings]');
  const select = dialog?.querySelector('[data-settings-language]');
  const themeInputs = Array.from(dialog?.querySelectorAll('[data-settings-theme]') || []);
  const closeButton = dialog?.querySelector('[data-settings-close]');
  if (!dialog || !select || themeInputs.length === 0) {
    return;
  }

  const open = () => {
    select.value = getLocale();
    themeInputs.forEach((input) => {
      input.checked = input.value === getTheme();
    });
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute('open', '');
    }
  };

  const close = () => {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  };

  trigger?.addEventListener('click', open);
  closeButton?.addEventListener('click', close);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      close();
    }
  });
  dialog.addEventListener('close', () => {
    trigger?.focus({ preventScroll: true });
  });
  select.addEventListener('change', () => {
    setLocale(select.value);
  });
  themeInputs.forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) {
        setTheme(input.value);
      }
    });
  });

  settingsElements = { trigger, dialog, select, closeButton, themeInputs };
}

function syncSettingsUi() {
  if (!settingsElements) {
    return;
  }
  const { trigger, dialog, select, closeButton, themeInputs } = settingsElements;
  const label = t('Configuración');
  trigger?.setAttribute('aria-label', label);
  trigger?.setAttribute('title', label);
  dialog.querySelector('[data-settings-eyebrow]').textContent = t('Preferencias');
  dialog.querySelector('[data-settings-title]').textContent = label;
  dialog.querySelector('[data-settings-label]').textContent = t('Idioma');
  dialog.querySelector('[data-settings-desc]').textContent = t(
    'Elige el idioma de la interfaz. El cambio se aplica de inmediato y se guarda en este dispositivo.'
  );
  closeButton?.setAttribute('aria-label', t('Cerrar'));
  dialog.querySelector('[data-settings-theme-label]').textContent = t('Tema visual');
  dialog.querySelector('[data-settings-theme-desc]').textContent = t(
    'Elige el aspecto de ONTEK. El cambio se aplica de inmediato y se guarda en este dispositivo.'
  );
  themeInputs.forEach((input) => {
    input.checked = input.value === getTheme();
  });
  THEMES.forEach((theme) => {
    const name = dialog.querySelector(`[data-settings-theme-name="${theme.id}"]`);
    if (name) {
      name.textContent = t(theme.label);
    }
  });
  const review = dialog.querySelector('[data-settings-review]');
  if (review) {
    const isKriol = getLocale() === 'icr';
    review.hidden = !isKriol;
    review.textContent = isKriol
      ? t(
          'La traducción inicial al kriol está pendiente de revisión por un hablante nativo raizal. El español se usa como respaldo cuando falta una traducción.'
        )
      : '';
  }
  select.value = getLocale();
}

function applyDocumentLocale() {
  const locale = getLocale();
  const meta = getLocaleMeta(locale);
  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = 'ltr';
  document.documentElement.dataset.locale = locale;
}

function applyCurrentLocale() {
  applyDocumentLocale();
  applySeo();
  applyStaticDom();
  syncSettingsUi();
}

export function setLocale(locale) {
  if (!isSupportedLocale(locale)) {
    return;
  }
  const previous = getLocale();
  currentLocale = locale;
  persistLocale(locale);
  applyCurrentLocale();

  if (previous !== locale || initialized) {
    window.dispatchEvent(
      new CustomEvent('ontek:localechange', { detail: { locale } })
    );
  }
}

export function initI18n() {
  if (!initialized) {
    initialized = true;
    initTheme();
    collectJsonLd();
    const initialLocale = getLocale();
    persistLocale(initialLocale);
    collectStaticDom(document.body);
    injectSettingsUi();
    applyCurrentLocale();

    window.addEventListener('storage', (event) => {
      if (event.key !== STORAGE_KEY) {
        return;
      }
      if (isSupportedLocale(event.newValue) && event.newValue !== getLocale()) {
        setLocale(event.newValue);
      }
    });
  }
  return getLocale();
}
