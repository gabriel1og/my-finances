# Flowly — Personal Finance

A desktop web app for personal finance with 100% manual entry (no bank integration).
Inspiration: YNAB (zero-based budgeting) + Organizze (clean UX).

## Stack

Next.js 15 (App Router) · TypeScript · Supabase (auth + Postgres + RLS) · Tailwind CSS · Recharts · Deploy na Vercel.

## Structure

```
src/
  app/
    (app)/            layout with sidebar + authenticated routes
      dashboard/      KPIs, monthly flow, budget, latest transactions
      transactions/   list with filters + server actions
      categories/     cards with progress bar and 85% alert
      reports/        quarterly summary + expenses by category
      settings/       goals and preferences
    login/            sign-in / sign-up via Supabase Auth
  components/         layout, UI, charts, transactions
  lib/                Supabase (client/server/middleware), format, queries, constants
  types/              database.types.ts
supabase/migrations/  schema, views, and seeds
```

## Design System Conventions (flowly · Mono)

- Light and dark themes. Color values live as CSS variables in `src/app/globals.css`; `tailwind.config.ts` maps them to classes — always use the classes (`bg-surface`, `text-income`, ...). Outside Tailwind (Recharts, inline styles) use `tokenColor()` from `src/lib/theme.ts`.
- Mono is black and white: the primary (`accent`) is the ink itself. Color is reserved for money (`income`, `expense`), the budget alert (`warning`) and the person's category colors.
- The theme is chosen per device in Settings (System / Light / Dark) and applied before first paint by the script in `src/app/layout.tsx`.
- Geist for all text; numbers, dates and percentages use tabular figures (`.num` / `.money`). Geist Mono only for code.
- Icons: Lucide (`lucide-react`), stroke 1.5.
- Border-radius: sm 6 / md 10 / lg 12 / xl 16. Cards are flat (no shadow); only floating layers use `shadow-popover`. Glassmorphism is reserved for the mobile navigation bar. No gradients.
- Budget alert starting at 85% of the limit (`BUDGET_ALERT_THRESHOLD`).
