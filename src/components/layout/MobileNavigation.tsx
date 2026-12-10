'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MoreIcon, NAV_ICONS } from '@/components/layout/NavIcons';
import { isNavigationActive, navigationHref } from '@/components/layout/navigation';
import { Modal } from '@/components/ui/Modal';
import { NAV_ITEMS } from '@/lib/constants';

const SHORTCUTS = ['/dashboard', '/transactions', '/accounts', '/cards'] as const;
const MORE_GROUPS = [
  { label: 'Planejamento', routes: ['/categories', '/recurring', '/forecast'] },
  { label: 'Análise', routes: ['/reports', '/assistant'] },
  { label: 'Preferências', routes: ['/settings'] },
] as const;

const shortcutClass =
  'flex min-h-11 min-w-0 items-center justify-center rounded-lg text-textSecondary aria-[current]:bg-accentDim aria-[current]:text-textPrimary';

/** Navegação de uso diário e acesso às outras seções no painel Mais. */
export function MobileNavigation({
  user,
  month,
}: {
  user: { name: string | null; email: string | null };
  month: string | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const inMore = MORE_GROUPS.some(({ routes }) =>
    routes.some((route) => isNavigationActive(pathname, route)),
  );

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    closeOnDesktop();
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open]);

  function closeMore() {
    setOpen(false);
  }

  return (
    <>
      <nav
        aria-label="Navegação mobile"
        className="mobile-navigation fixed z-40 mx-auto grid max-w-lg grid-cols-5 rounded-xl border border-border p-1 shadow-popover lg:hidden"
      >
        {SHORTCUTS.map((route) => (
          <MobileNavigationLink key={route} route={route} pathname={pathname} month={month} />
        ))}
        <button
          type="button"
          className={shortcutClass}
          onClick={() => setOpen(true)}
          aria-label="Mais"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-current={inMore ? 'location' : undefined}
        >
          <MoreIcon className="shrink-0" />
        </button>
      </nav>

      <Modal open={open} onClose={closeMore} title="Mais" placement="mobile-sheet">
        <nav aria-label="Mais páginas">
          {MORE_GROUPS.map(({ label, routes }) => (
            <section key={label} aria-label={label} className="mt-3">
              <h3 className="px-3 text-3xs font-semibold text-textSecondary">{label}</h3>
              {routes.map((route) => (
                <MobileNavigationLink
                  key={route}
                  route={route}
                  pathname={pathname}
                  month={month}
                  onNavigate={closeMore}
                  description={route === '/settings' ? (user.name ?? user.email) : null}
                />
              ))}
            </section>
          ))}
        </nav>
      </Modal>
    </>
  );
}

function MobileNavigationLink({
  route,
  pathname,
  month,
  onNavigate,
  description,
}: {
  route: (typeof NAV_ITEMS)[number]['href'];
  pathname: string;
  month: string | null;
  onNavigate?: () => void;
  description?: string | null;
}) {
  const item = NAV_ITEMS.find(({ href }) => href === route);
  if (!item) return null;
  const Icon = NAV_ICONS[route];
  const active = isNavigationActive(pathname, route);
  const panelLink = Boolean(onNavigate);
  const label = route === '/dashboard' ? 'Visão geral' : item.label;

  return (
    <Link
      href={navigationHref(item, month)}
      aria-label={panelLink ? undefined : label}
      aria-current={active ? (pathname === route ? 'page' : 'location') : undefined}
      onClick={onNavigate}
      className={
        panelLink
          ? 'flex min-h-11 items-center gap-3 rounded-lg px-3 py-1.5 text-sm aria-[current]:bg-accentDim aria-[current]:font-semibold'
          : shortcutClass
      }
    >
      <Icon className="shrink-0" />
      {panelLink && (
        <span className="min-w-0">
          {label}
          {description && (
            <span className="block truncate text-3xs font-normal text-textSecondary">
              {description}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
