import { afterEach, expect, it, vi } from 'vitest';
import { get } from 'svelte/store';
import {
  createPreferences,
  messages,
  translations,
} from '../../src/lib/preferences';
afterEach(() => vi.unstubAllGlobals());
it('uses regional locales and the shared English fallback without browser globals', () => {
  const labels = translations({ en: { home: 'Home' }, de: { home: 'Start' } });
  expect(labels('de-AT').home).toBe('Start');
  expect(labels('es').home).toBe('Home');
  expect(messages('DE-de').settings).toBe('Einstellungen');
  const p = createPreferences('one');
  p.initialize();
  p.setLocale('de');
  expect(get(createPreferences('two')).locale).toBe('en');
});
it('keeps preferences in memory when Node exposes storage without a window', () => {
  const setItem = vi.fn();
  vi.stubGlobal('localStorage', { setItem });
  const p = createPreferences('server');
  p.setLocale('de');
  p.setTheme('dark');
  expect(get(p)).toEqual({ locale: 'de', theme: 'dark' });
  expect(setItem).not.toHaveBeenCalled();
});
it('detects preferences, persists explicit choices per app and tolerates blocked storage', () => {
  const data = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => data.get(k),
    setItem: (k: string, v: string) => data.set(k, v),
  });
  vi.stubGlobal('navigator', { language: 'de-DE' });
  vi.stubGlobal('window', { matchMedia: () => ({ matches: true }) });
  vi.stubGlobal('document', { documentElement: { dataset: {} } });
  const p = createPreferences('a');
  p.initialize();
  expect(get(p)).toEqual({ locale: 'de', theme: 'dark' });
  p.setLocale('en');
  p.setTheme('light');
  const restored = createPreferences('a');
  restored.initialize();
  expect(get(restored)).toEqual({ locale: 'en', theme: 'light' });
  expect(document.documentElement.lang).toBe('en');
  vi.stubGlobal('localStorage', undefined);
  p.initialize();
  p.setTheme('light');
  expect(get(p)).toEqual({ locale: 'de', theme: 'light' });
});
