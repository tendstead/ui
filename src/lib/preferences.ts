import { writable, type Readable } from 'svelte/store';
import { getMessages } from './internal/messages';

export type Locale = 'en' | 'de';
export type Theme = 'light' | 'dark';
export interface Preferences extends Readable<{
  locale: Locale;
  theme: Theme;
}> {
  initialize(): void;
  setLocale(locale: Locale): void;
  setTheme(theme: Theme): void;
}

export function resolveLocale(tag?: string): Locale {
  return tag?.toLowerCase().split('-')[0] === 'de' ? 'de' : 'en';
}

const common = {
  en: {
    language: 'Language',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    retry: 'Try again',
    loading: 'Loading…',
    settings: 'Settings',
    save: 'Save',
    cancel: 'Cancel',
  },
  de: {
    language: 'Sprache',
    lightMode: 'Heller Modus',
    darkMode: 'Dunkler Modus',
    retry: 'Erneut versuchen',
    loading: 'Wird geladen…',
    settings: 'Einstellungen',
    save: 'Speichern',
    cancel: 'Abbrechen',
  },
};

export function messages(locale: string) {
  return { ...getMessages(locale), ...common[resolveLocale(locale)] };
}

// Requiring both catalogs catches missing translations at build time.
export function translations<K extends string>(
  catalog: Record<Locale, Record<K, string>>,
) {
  return (locale: string) => catalog[resolveLocale(locale)];
}

// Instance scoped so SSR requests and independent applications cannot share state.
export function createPreferences(namespace: string): Preferences {
  const state = writable<{ locale: Locale; theme: Theme }>({
    locale: 'en',
    theme: 'light',
  });
  function read(key: string) {
    try {
      return localStorage.getItem(namespace + '.' + key);
    } catch {
      return null;
    }
  }
  function persist(key: string, value: string) {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(namespace + '.' + key, value);
    } catch {
      /* session-only */
    }
  }
  function apply(locale: Locale, theme: Theme) {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.documentElement.dataset.theme = theme;
    }
    state.set({ locale, theme });
  }
  return {
    subscribe: state.subscribe,
    initialize() {
      if (typeof window === 'undefined') return;
      const language = read('locale');
      const theme = read('theme');
      apply(
        language === 'de' || language === 'en'
          ? language
          : resolveLocale(navigator.language),
        theme === 'dark' || theme === 'light'
          ? theme
          : window.matchMedia?.('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light',
      );
    },
    setLocale(locale) {
      persist('locale', locale);
      if (typeof document !== 'undefined')
        document.documentElement.lang = locale;
      state.update((current) => ({ ...current, locale }));
    },
    setTheme(theme) {
      persist('theme', theme);
      if (typeof document !== 'undefined')
        document.documentElement.dataset.theme = theme;
      state.update((current) => ({ ...current, theme }));
    },
  };
}
