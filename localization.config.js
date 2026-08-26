/**
 * ============================================================
 * Centralized Localization & Language Configuration
 * ============================================================
 * Set the application test execution language below.
 * Supported values: 'English' | 'German' (also accepts 'en' | 'de')
 * Can be overridden via TEST_LANGUAGE environment variable.
 */
const localizationConfig = {
  Language: process.env.TEST_LANGUAGE || 'English',
};

/**
 * Normalizes the configured language to a standard short code ('en' | 'de')
 * @returns {'en' | 'de'}
 */
function getLocale() {
  const lang = (localizationConfig.Language || '').trim().toLowerCase();
  return lang.startsWith('de') ? 'de' : 'en';
}

/**
 * Appends the current locale query parameter to a target URL/path
 * @param {string} url
 * @returns {string}
 */
function withLocale(url) {
  const locale = getLocale();
  if (!url) return `?locale=${locale}`;
  return url.includes('?') ? `${url}&locale=${locale}` : `${url}?locale=${locale}`;
}

module.exports = {
  localizationConfig,
  getLocale,
  withLocale,
};
