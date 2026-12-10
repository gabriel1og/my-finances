// @vitest-environment jsdom
// O tema mexe no <html> e no localStorage: este arquivo precisa do DOM,
// ao contrário do resto do projeto `unit`.
import { afterEach, describe, expect, it } from 'vitest';
import {
  THEME_STORAGE_KEY,
  parseThemePreference,
  readThemePreference,
  saveThemePreference,
  themeBootScript,
  tokenColor,
} from './theme';

afterEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('parseThemePreference', () => {
  it('aceita só claro e escuro; o resto vira sistema', () => {
    expect(parseThemePreference('light')).toBe('light');
    expect(parseThemePreference('dark')).toBe('dark');
    expect(parseThemePreference(null)).toBe('system');
    expect(parseThemePreference('sepia')).toBe('system');
  });
});

describe('saveThemePreference', () => {
  it('marca o html e lembra a escolha explícita', () => {
    saveThemePreference('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(readThemePreference()).toBe('dark');
  });

  it('em "sistema" tira a marca e esquece a chave', () => {
    saveThemePreference('light');
    saveThemePreference('system');
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });
});

describe('themeBootScript', () => {
  it('aplica a escolha guardada antes da hidratação', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    new Function(themeBootScript())();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('ignora valor desconhecido', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'sepia');
    new Function(themeBootScript())();
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });
});

describe('tokenColor', () => {
  it('lê a variável do token, com ou sem opacidade', () => {
    expect(tokenColor('income')).toBe('rgb(var(--income))');
    expect(tokenColor('accent', 0.35)).toBe('rgb(var(--accent) / 0.35)');
  });
});
