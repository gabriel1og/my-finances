'use client';

import { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { CollapseIcon, ExpandIcon } from '@/components/layout/NavIcons';
import { MonthPicker } from '@/components/layout/MonthPicker';
import { isNavigationActive } from '@/components/layout/navigation';
import { NAV_ITEMS, SUB_ROUTES } from '@/lib/constants';

/**
 * Cabeçalho global fixo: identidade da página à esquerda, seletor de mês à
 * direita.
 *
 * O mês vale para o app inteiro, não para uma tela específica — no topo ele
 * fica sempre no mesmo lugar, em vez de dividir espaço com o logo na sidebar.
 *
 * Título e subtítulo vêm de `NAV_ITEMS`, então cada rota descreve a si mesma
 * num lugar só.
 */
export function AppHeader({
  collapsed,
  onToggleCollapse,
  fallbackMonth,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
  fallbackMonth?: string | null;
}) {
  const pathname = usePathname();
  // Sub-rota primeiro: "/settings/import" também começa com "/settings".
  // A comparação usa `match`, e não `href`: a fatura é uma rota dinâmica, e o
  // pathname traz o id no lugar de "[id]".
  const item =
    SUB_ROUTES.find((entry) => pathname.startsWith(entry.match)) ??
    NAV_ITEMS.find((entry) => isNavigationActive(pathname, entry.href));

  return (
    <header
      className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-bg/95 py-3 pl-[max(var(--header-gutter),env(safe-area-inset-left,0px))] pr-[max(var(--header-gutter),env(safe-area-inset-right,0px))] backdrop-blur [--header-gutter:1rem] sm:[--header-gutter:1.5rem] lg:[--header-gutter:2rem]"
      // viewportFit: 'cover' faz o conteúdo ir até a borda física.
      style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top))' }}
    >
      {/* Recolher o menu mora aqui, e não no rodapé da sidebar: no rodapé o
          botão dependia de sobrar altura dentro da barra, e sumia de vista
          quando o menu crescia. No cabeçalho ele está sempre no mesmo lugar. */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
        aria-pressed={collapsed}
        title={collapsed ? 'Expandir menu' : 'Recolher menu'}
        className="-ml-1 hidden rounded-md p-1 text-textMuted transition-colors hover:text-textPrimary lg:block"
      >
        {collapsed ? <ExpandIcon /> : <CollapseIcon />}
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-sm font-semibold tracking-tight sm:text-base">
          {item?.title ?? 'flowly'}
        </h1>
        {item?.subtitle ? (
          <p className="truncate text-2xs text-textSecondary sm:text-xs">{item.subtitle}</p>
        ) : null}
      </div>

      <div className="shrink-0">
        <Suspense fallback={<div className="h-11 w-[8.5rem] lg:h-8 lg:w-[7rem]" />}>
          <MonthPicker fallbackMonth={fallbackMonth} />
        </Suspense>
      </div>
    </header>
  );
}
