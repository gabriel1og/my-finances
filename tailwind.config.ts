import type { Config } from 'tailwindcss';

// Tokens do design system flowly · Mono (v2, 25/11/2026). Os nomes são os mesmos
// da v1 para que as classes (`bg-surface`, `text-income`…) sigam valendo; os
// valores agora vêm de variáveis CSS em `globals.css`, definidas para o tema
// claro e para o escuro. Cada variável guarda só os canais RGB ("244 244 244")
// para que os modificadores de opacidade (`bg-bg/95`, `border-income/40`)
// continuem funcionando.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        surfaceAlt: token('surfaceAlt'),
        border: token('border'),
        borderHover: token('borderHover'),
        textPrimary: token('textPrimary'),
        textSecondary: token('textSecondary'),
        textMuted: token('textMuted'),
        // No Mono o primário é a própria tinta: preto no claro, branco no escuro.
        accent: token('accent'),
        accentDim: token('accentDim'),
        onAccent: token('onAccent'),
        income: token('income'),
        incomeDim: token('incomeDim'),
        expense: token('expense'),
        expenseDim: token('expenseDim'),
        warning: token('warning'),
        warningDim: token('warningDim'),
        // Véu atrás de modais e gavetas: já vem com a opacidade de cada tema.
        overlay: 'var(--overlay)',
      },
      // Escala tipográfica fechada: cada passo carrega o line-height, para a
      // densidade não depender de quem escreve a classe. Subiu 2px em todos os
      // passos (02/09) — o texto estava pequeno demais na tela real. O Mono
      // mantém essa escala e não adota os 8–10px da referência.
      fontSize: {
        '3xs': ['0.75rem', { lineHeight: '1rem' }], // 12px — selo, contador
        '2xs': ['0.8rem', { lineHeight: '1.1rem' }], // 13px — legenda, meta
        xs: ['0.9rem', { lineHeight: '1.25rem' }], // 14px — apoio
        sm: ['1rem', { lineHeight: '1.5rem' }], // 16px — corpo
        base: ['1.1rem', { lineHeight: '1.6rem' }], // 18px — título de modal
        lg: ['1.2rem', { lineHeight: '1.75rem' }], // 20px — marca
        xl: ['1.3rem', { lineHeight: '1.8rem' }], // 22px — número-título de card
        '2xl': ['1.4rem', { lineHeight: '2rem' }], // 26px — KPI
        'page-title': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.03em' }], // 24px
        hero: ['2.5rem', { lineHeight: '2.75rem', letterSpacing: '-0.04em' }], // 40px — um por tela
      },
      // A Geist vem do next/font em app/layout.tsx, que define as variáveis e
      // auto-hospeda os arquivos. Números usam `tabular-nums` (.num / .money),
      // não a mono; a Geist Mono fica para <code> e tabelas densas.
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: { sm: '6px', md: '10px', lg: '12px', xl: '16px' },
      boxShadow: {
        popover: 'var(--shadow-popover)',
        knob: 'var(--shadow-knob)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        barGrow: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
      },
      animation: {
        fadeUp: 'fadeUp 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        barGrow: 'barGrow 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
