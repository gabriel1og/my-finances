'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { AppHeader } from '@/components/layout/AppHeader';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { isNavigationActive } from '@/components/layout/navigation';

const STORAGE_KEY = 'flowly:sidebar-collapsed';

/**
 * Casca responsiva.
 * - < 1024px: barra inferior com atalhos e painel Mais.
 * - >= 1024px: sidebar fixa, expandida ou recolhida (preferência salva).
 *
 * O título da página e o seletor de mês ficam no cabeçalho global.
 *
 * A preferência de recolhimento é lida depois da montagem para não divergir do
 * HTML do servidor, que não conhece o localStorage.
 */
export function AppShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: { name: string | null; email: string | null };
}) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const urlMonth = useSearchParams().get('month');
  const [lastMonth, setLastMonth] = useState<string | null>(null);
  const inSettings = isNavigationActive(pathname, '/settings');
  const month = urlMonth ?? (inSettings ? lastMonth : null);

  // Configurações tem URL própria, mas visitar a tela não apaga o mês em uso.
  useEffect(() => {
    if (urlMonth || !inSettings) setLastMonth(urlMonth);
  }, [inSettings, urlMonth]);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(STORAGE_KEY) === '1');
    } catch {
      // Modo privado ou storage bloqueado: segue expandida.
    }
  }, []);

  function toggleCollapse() {
    setCollapsed((value) => {
      const next = !value;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        // Sem persistência, mas a sessão continua funcionando.
      }
      return next;
    });
  }

  return (
    <div className="app-shell flex min-h-screen">
      {/* Desktop e tablet largo */}
      <div className="sticky top-0 hidden h-screen shrink-0 lg:block">
        <Sidebar collapsed={collapsed} user={user} fallbackMonth={month} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader collapsed={collapsed} onToggleCollapse={toggleCollapse} fallbackMonth={month} />

        <main className="min-w-0 flex-1 animate-fadeUp px-4 pb-[calc(1.25rem+var(--app-bottom-inset))] pt-5 sm:px-6 lg:px-8 lg:pt-7">
          {children}
        </main>
      </div>

      <MobileNavigation user={user} month={month} />
    </div>
  );
}
