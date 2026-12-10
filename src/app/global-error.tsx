'use client';

/** Último recurso: erro no próprio root layout, onde nem o (app)/error.tsx roda. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          background: '#F4F4F4',
          color: '#171717',
          fontFamily: 'Geist, system-ui, sans-serif',
          display: 'flex',
          minHeight: '100vh',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 14 }}>Erro inesperado ao carregar o flowly: {error.message}</p>
          <button
            onClick={reset}
            style={{
              marginTop: 16,
              padding: '8px 16px',
              borderRadius: 10,
              border: 'none',
              background: '#0A0A0A',
              color: '#fff',
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Tentar de novo
          </button>
        </div>
      </body>
    </html>
  );
}
