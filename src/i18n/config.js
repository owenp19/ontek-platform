export const STORAGE_KEY = 'ontek.locale';
export const DEFAULT_LOCALE = 'es-CO';

export const LOCALES = [
  {
    id: 'es-CO',
    htmlLang: 'es-CO',
    ogLocale: 'es_CO',
    label: 'Español (Colombia)',
    reviewStatus: 'reviewed'
  },
  {
    id: 'icr',
    htmlLang: 'icr',
    ogLocale: 'icr_CO',
    label: 'Kriol de San Andrés',
    reviewStatus: 'pending-native-review'
  },
  {
    id: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    label: 'English',
    reviewStatus: 'reviewed'
  }
];

export const SUPPORTED_LOCALES = LOCALES.map((locale) => locale.id);

export const LOCALE_META = Object.fromEntries(
  LOCALES.map((locale) => [locale.id, locale])
);

export function isSupportedLocale(value) {
  return typeof value === 'string' && SUPPORTED_LOCALES.includes(value);
}
