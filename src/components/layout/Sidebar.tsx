'use client';

import { Suspense } from 'react';
import { Logo, LogoMark } from '@/components/layout/Logo';
import { SidebarNav } from '@/components/layout/SidebarNav';
import { UserCard } from '@/components/layout/UserCard';

/**
 * Sidebar de desktop (o botão de recolher vive no cabeçalho global):
 * - desktop expandida (220px): marca, conta, menu em seções
 * - desktop recolhida (96px): só ícone, com tooltip
 *
 */
/** Divisória fina e centrada, do mesmo desenho das que separam as seções do menu. */
function Separator() {
  return <span className="mx-auto my-2 block h-px w-6 bg-border" aria-hidden />;
}

export function Sidebar({
  collapsed = false,
  user,
  fallbackMonth,
}: {
  collapsed?: boolean;
  user: { name: string | null; email: string | null };
  fallbackMonth?: string | null;
}) {
  return (
    <aside
      className={`flex h-full flex-col border-r border-border bg-surface transition-[width] duration-200 ${collapsed ? 'w-24' : 'w-[220px]'}`}
    >
      <div className={`flex items-center py-6 ${collapsed ? 'justify-center' : 'px-5'}`}>
        {collapsed ? <LogoMark size={26} /> : <Logo />}
      </div>

      {/* Recolhida, a identidade desce para dar prioridade à navegação. */}
      {!collapsed ? <UserCard name={user.name} email={user.email} /> : null}

      {/* Rola sempre, recolhida ou não: o tooltip do menu recolhido vive em
          portal, então o container não precisa mais deixar de cortar. */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <Suspense fallback={<div className="h-[300px]" />}>
          <SidebarNav collapsed={collapsed} fallbackMonth={fallbackMonth} />
        </Suspense>
      </div>

      {collapsed ? (
        <div>
          <Separator />
          <div className="pb-3 pt-3">
            <UserCard name={user.name} email={user.email} collapsed />
          </div>
        </div>
      ) : null}
    </aside>
  );
}
