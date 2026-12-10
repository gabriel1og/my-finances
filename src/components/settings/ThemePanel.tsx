'use client';

import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import {
  THEME_LABELS,
  THEME_OPTIONS,
  readThemePreference,
  saveThemePreference,
  type ThemePreference,
} from '@/lib/theme';

const ICONS = { system: Monitor, light: Sun, dark: Moon } as const;

/**
 * Onde o tema é escolhido. Por aparelho, como o cadeado: o celular pode ficar
 * no escuro e o notebook no claro.
 */
export function ThemePanel() {
  const [theme, setTheme] = useState<ThemePreference>('system');

  useEffect(() => {
    setTheme(readThemePreference());
  }, []);

  function choose(next: ThemePreference) {
    saveThemePreference(next);
    setTheme(next);
  }

  return (
    <div className="card flex flex-col">
      <span className="label-caps">Aparência</span>
      <p className="mt-1 text-xs text-textSecondary">
        Vale só para este aparelho. Em “Sistema”, o flowly acompanha o modo claro ou escuro do
        aparelho.
      </p>
      <div
        role="radiogroup"
        aria-label="Tema"
        className="mt-4 grid grid-cols-3 gap-0.5 rounded-md bg-surfaceAlt p-[3px]"
      >
        {THEME_OPTIONS.map((option) => {
          const Icon = ICONS[option];
          const selected = theme === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => choose(option)}
              className={[
                'flex min-h-11 items-center justify-center gap-1.5 rounded-[7px] text-xs font-medium transition-colors sm:min-h-9',
                selected
                  ? 'bg-surface text-textPrimary shadow-knob'
                  : 'text-textSecondary hover:text-textPrimary',
              ].join(' ')}
            >
              <Icon size={16} strokeWidth={1.5} aria-hidden />
              {THEME_LABELS[option]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
