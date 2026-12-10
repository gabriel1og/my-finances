import type { Route } from 'next';
import { NAV_ITEMS } from '@/lib/constants';

type NavigationItem = (typeof NAV_ITEMS)[number];

/** Tracks a section on its landing page and its nested routes. */
export function isNavigationActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Carries the shared month while leaving filters local to their pages. */
export function navigationHref(item: NavigationItem, month: string | null): Route {
  return (
    month && item.monthAware ? `${item.href}?${new URLSearchParams({ month })}` : item.href
  ) as Route;
}
