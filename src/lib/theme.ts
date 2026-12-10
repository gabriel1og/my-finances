/**
 * Tema do flowly · Mono: claro, escuro ou o do sistema.
 *
 * É um ajuste **por aparelho**, como o cadeado biométrico: vive no
 * localStorage, não em `profiles`. "Sistema" é guardado como ausência da
 * chave — o CSS (`prefers-color-scheme`) resolve sozinho, sem script.
 * "Claro" e "Escuro" viram `data-theme` no `<html>`, posto antes da primeira
 * pintura por `ThemeScript` para a tela não piscar no tema errado.
 */
export const THEME_STORAGE_KEY = 'flowly-theme';

export const THEME_OPTIONS = ['system', 'light', 'dark'] as const;

export type ThemePreference = (typeof THEME_OPTIONS)[number];

export const THEME_LABELS: Record<ThemePreference, string> = {
  system: 'Sistema',
  light: 'Claro',
  dark: 'Escuro',
};

export function parseThemePreference(raw: string | null | undefined): ThemePreference {
  return raw === 'light' || raw === 'dark' ? raw : 'system';
}

export function readThemePreference(): ThemePreference {
  try {
    return parseThemePreference(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'system';
  }
}

/** Aplica no `<html>` e lembra a escolha. */
export function saveThemePreference(preference: ThemePreference): void {
  const root = document.documentElement;
  if (preference === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', preference);

  try {
    if (preference === 'system') window.localStorage.removeItem(THEME_STORAGE_KEY);
    else window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Armazenamento bloqueado (aba anônima): o tema vale só nesta visita.
  }
}

/** Script síncrono do `<head>`: repete `parseThemePreference` sem imports. */
export function themeBootScript(): string {
  return (
    '(function(){try{' +
    `var t=window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});` +
    "if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);" +
    '}catch(e){}})();'
  );
}

/**
 * Cor de um token para quem não usa classe do Tailwind — gráficos do Recharts,
 * `style` inline. Resolve no navegador, então acompanha a troca de tema.
 */
export function tokenColor(name: string, alpha?: number): string {
  return alpha === undefined ? `rgb(var(--${name}))` : `rgb(var(--${name}) / ${alpha})`;
}
