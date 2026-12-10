import { afterEach, describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen, within } from '@/test/render';

const state = vi.hoisted(() => ({
  pathname: '/dashboard',
  search: '',
  push: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  usePathname: () => state.pathname,
  useSearchParams: () => new URLSearchParams(state.search),
  useRouter: () => ({ push: state.push }),
}));

const { AppShell } = await import('@/components/layout/AppShell');
const user = { name: 'Gabriel Oliveira', email: 'gabriel@exemplo.com' };
const navigation = () => within(screen.getByRole('navigation', { name: 'Navegação mobile' }));
const more = () => navigation().getByRole('button', { name: 'Mais' });
const morePanel = () => within(screen.getByRole('dialog', { name: 'Mais' }));
const headerMonth = () =>
  within(screen.getByRole('banner')).getByRole('button', { name: /Mês selecionado/ });

function mobileShell() {
  return <AppShell user={user}>Conteúdo da página</AppShell>;
}

function renderMobile() {
  return {
    user: userEvent.setup(),
    ...render(mobileShell()),
  };
}

afterEach(() => {
  state.pathname = '/dashboard';
  state.search = '';
  state.push.mockClear();
});

describe('MobileNavigation', () => {
  it('mostra apenas ícones com nomes acessíveis e mantém Cartões ativo na fatura', () => {
    state.pathname = '/cards/fatura';
    renderMobile();

    const links = navigation().getAllByRole('link');
    expect(links.map((link) => link.getAttribute('aria-label'))).toEqual([
      'Visão geral',
      'Transações',
      'Contas',
      'Cartões',
    ]);
    for (const control of [...links, more()]) {
      expect(control.textContent).toBe('');
      expect(control.querySelector('svg')).toBeInTheDocument();
    }
    expect(links[3]).toHaveAttribute('aria-current', 'location');
    expect(more()).not.toHaveAttribute('aria-current');
  });

  it('preserva o mês nos atalhos e nas páginas mensais de Mais, sem copiar filtros', async () => {
    state.pathname = '/transactions';
    state.search = 'month=2026-03-01&q=mercado&page=2';
    const { user: session } = renderMobile();

    expect(
      navigation()
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual([
      '/dashboard?month=2026-03-01',
      '/transactions?month=2026-03-01',
      '/accounts?month=2026-03-01',
      '/cards?month=2026-03-01',
    ]);

    await session.click(more());
    const panel = morePanel();
    expect(panel.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '/categories?month=2026-03-01',
      '/recurring?month=2026-03-01',
      '/forecast?month=2026-03-01',
      '/reports?month=2026-03-01',
      '/assistant?month=2026-03-01',
      '/settings',
    ]);
  });

  it('mantém o mês ao voltar de Configurações para uma página mensal', async () => {
    state.search = 'month=2026-03-01';
    const { rerender, user: session } = renderMobile();
    await session.click(more());
    const settings = morePanel().getByRole('link', { name: /Configurações/ });
    settings.addEventListener('click', (event) => event.preventDefault(), { once: true });
    await session.click(settings);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    state.pathname = '/settings/import';
    state.search = '';
    rerender(mobileShell());

    expect(more()).toHaveAttribute('aria-current', 'location');
    expect(navigation().getByRole('link', { name: 'Transações' })).toHaveAttribute(
      'href',
      '/transactions?month=2026-03-01',
    );
    await session.click(more());
    expect(morePanel().getByRole('link', { name: /Configurações/ })).toHaveAttribute(
      'aria-current',
      'location',
    );
    expect(headerMonth()).toHaveTextContent('03/26');
    expect(morePanel().queryByRole('button', { name: /Mês selecionado/ })).not.toBeInTheDocument();
  });

  it('seleciona um mês no cabeçalho e atualiza o painel e os atalhos', async () => {
    state.search = 'month=2026-09-01';
    const { rerender, user: session } = renderMobile();
    await session.click(headerMonth());
    await session.click(screen.getByRole('button', { name: 'mar' }));
    expect(state.push).toHaveBeenLastCalledWith('/dashboard?month=2026-03-01');

    state.search = 'month=2026-03-01';
    rerender(mobileShell());
    expect(headerMonth()).toHaveTextContent('03/26');
    await session.click(more());
    expect(morePanel().getByRole('link', { name: 'Relatórios' })).toHaveAttribute(
      'href',
      '/reports?month=2026-03-01',
    );
  });

  it('fecha o painel por Escape, libera a rolagem e devolve o foco a Mais', async () => {
    state.pathname = '/reports';
    const { user: session } = renderMobile();
    await session.click(more());
    const panel = morePanel();
    expect(panel.getByRole('link', { name: 'Relatórios' })).toHaveAttribute('aria-current', 'page');
    expect(document.body.style.overflow).toBe('hidden');

    await session.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(more()).toHaveFocus();
  });
});
