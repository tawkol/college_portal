/**
 * This is a placeholder implementation of i18n functionality.
 * When packages are installed, this will be replaced with actual i18next implementation.
 */

// Import locale files
import enTranslation from "./locales/en/translation.json";
import arTranslation from "./locales/ar/translation.json";

// Define supported languages
export const LANGUAGES = {
  en: { nativeName: "English", translation: enTranslation },
  ar: { nativeName: "العربية", translation: arTranslation },
};

// Default language
let currentLanguage = "en";

// Mock i18n instance
const i18n = {
  // Change language
  changeLanguage: (lng: string) => {
    if (LANGUAGES[lng as keyof typeof LANGUAGES]) {
      currentLanguage = lng;
      return Promise.resolve();
    }
    return Promise.reject(new Error(`Language ${lng} is not supported`));
  },

  // Get current language
  language: currentLanguage,

  // Resolve a translation key
  t: (key: string, options?: Record<string, any>): string => {
    const translations =
      LANGUAGES[currentLanguage as keyof typeof LANGUAGES].translation;
    const parts = key.split(".");

    let result: any = translations;

    // Navigate the nested structure
    for (const part of parts) {
      if (!result || typeof result !== "object") {
        return key; // Return the key if translation not found
      }
      result = result[part];
    }

    if (typeof result !== "string") {
      return key; // Return the key if result is not a string
    }

    // Handle interpolation
    if (options) {
      return result.replace(/{{([^{}]*)}}/g, (_, param) => {
        return options[param] !== undefined ? String(options[param]) : "";
      });
    }

    return result;
  },
};

export default i18n;

// Mock useTranslation hook for export
export function useTranslation() {
  return {
    t: i18n.t,
    i18n,
  };
}

// Helper for formatting dates
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat(currentLanguage).format(date);
};
