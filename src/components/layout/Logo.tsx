/**
 * Mesmo símbolo do favicon (`src/app/icon.svg`), como componente para a
 * sidebar.
 *
 * No Mono o "f" de três barras é tinta e papel: quadrado `accent` com as barras
 * em `onAccent` — preto com barras brancas no claro, o inverso no escuro. As
 * cores vêm dos tokens e acompanham o tema, mas nunca mudam com hover ou estado
 * ativo: o símbolo é a marca.
 */
export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="flowly"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" className="fill-accent" />
      <rect x="11" y="8" width="4" height="16" rx="1.2" className="fill-onAccent" />
      <rect x="11" y="8" width="11" height="4" rx="1.2" className="fill-onAccent" />
      <rect x="11" y="14.6" width="8" height="3.6" rx="1.2" className="fill-onAccent/60" />
    </svg>
  );
}

/** Símbolo + nome, para os cabeçalhos com espaço. */
export function Logo({ size = 22 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark size={size} />
      <span className="text-lg font-semibold tracking-tight">flowly</span>
    </span>
  );
}
