'use client';

import type { Route } from 'next';
import { useRef, useState } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { MonthGrid } from '@/components/ui/MonthGrid';
import { Popover } from '@/components/ui/Popover';
import { currentMonth } from '@/lib/format';

/**
 * Navegação de mês no cabeçalho, com setas para o mês vizinho e uma grade
 * para saltos mais longos.
 */
export function MonthPicker({ fallbackMonth = null }: { fallbackMonth?: string | null }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const month = params.get('month') ?? fallbackMonth ?? currentMonth();
  const selectedYear = Number(month.slice(0, 4));
  const selectedMonth = Number(month.slice(5, 7));

  const today = currentMonth();
  const currentYear = Number(today.slice(0, 4));
  const currentMonthNumber = Number(today.slice(5, 7));

  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(selectedYear);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // O painel se ancora na cápsula inteira, não no rótulo: centrado no rótulo
  // ele nascia deslocado para a esquerda, porque as setas ficam de fora.
  const containerRef = useRef<HTMLDivElement>(null);

  function goTo(next: string) {
    const search = new URLSearchParams(params.toString());
    search.set('month', next);
    router.push(`${pathname}?${search.toString()}` as Route);
  }

  function shift(delta: number) {
    const date = new Date(`${month.slice(0, 7)}-01T12:00:00`);
    date.setMonth(date.getMonth() + delta);
    goTo(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`);
  }

  function toggle() {
    // Abrir sempre no ano em uso, não no que sobrou de uma consulta anterior.
    setYear(selectedYear);
    setOpen((value) => !value);
  }

  // O mês por extenso fica disponível para leitores de tela.
  const label = `${month.slice(5, 7)}/${month.slice(2, 4)}`;
  const fullLabel = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(
    new Date(`${month.slice(0, 7)}-01T12:00:00`),
  );

  function chooseMonth(next: string) {
    goTo(next);
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }

  return (
    <div
      ref={containerRef}
      className="relative flex items-center rounded-lg border border-border bg-surfaceAlt"
    >
      <button
        type="button"
        onClick={() => shift(-1)}
        className="h-11 w-11 rounded-lg text-lg leading-none text-textSecondary hover:bg-surface hover:text-textPrimary lg:h-8 lg:w-8"
        aria-label="Mês anterior"
      >
        ‹
      </button>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Mês selecionado: ${fullLabel}. Escolher outro mês`}
        className="num h-11 min-w-11 rounded-lg px-0.5 text-center text-xs hover:bg-surface aria-expanded:bg-surface lg:h-8 lg:min-w-12"
      >
        {label}
      </button>
      <button
        type="button"
        onClick={() => shift(1)}
        className="h-11 w-11 rounded-lg text-lg leading-none text-textSecondary hover:bg-surface hover:text-textPrimary lg:h-8 lg:w-8"
        aria-label="Próximo mês"
      >
        ›
      </button>
      <Popover
        open={open}
        onClose={() => setOpen(false)}
        anchorRef={containerRef}
        label="Escolher mês"
        align="right"
      >
        <MonthGrid
          year={year}
          onYearChange={setYear}
          selectedYear={selectedYear}
          selectedMonth={selectedMonth}
          currentYear={currentYear}
          currentMonth={currentMonthNumber}
          onSelect={(monthNumber) =>
            chooseMonth(`${year}-${String(monthNumber).padStart(2, '0')}-01`)
          }
        />
        <button
          type="button"
          onClick={() => chooseMonth(today)}
          className="mt-3 w-full rounded-md border border-border py-1.5 text-xs text-textSecondary transition-colors hover:border-borderHover hover:text-textPrimary"
        >
          Mês atual
        </button>
      </Popover>
    </div>
  );
}
