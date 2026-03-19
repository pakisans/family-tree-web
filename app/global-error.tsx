'use client';

import { useEffect } from 'react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Global error boundary — last resort.
 * Replaces the root layout, so must include <html> and <body>.
 * Only catches errors in the root layout itself.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('[Global error]', error);
  }, [error]);

  return (
    <html lang="sr">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          background: '#f9f6f1',
          color: '#1a1612',
          display: 'flex',
          minHeight: '100vh',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '480px' }}>
          {/* Logo placeholder */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: '#6b4f2a1a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6b4f2a"
              strokeWidth={2}
              width={32}
              height={32}
            >
              <circle cx={12} cy={12} r={10} />
              <line x1={12} y1={8} x2={12} y2={12} />
              <line x1={12} y1={16} x2={12.01} y2={16} />
            </svg>
          </div>

          <p
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#c0392b',
              marginBottom: '0.75rem',
            }}
          >
            Kritična greška
          </p>

          <h1
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '1rem',
              margin: '0 0 0.75rem',
            }}
          >
            Aplikacija nije mogla da se učita
          </h1>

          <p style={{ color: '#7a6a5a', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Došlo je do kritične greške. Osvežite stranicu da biste nastavili.
          </p>

          {error.digest && (
            <p
              style={{
                fontSize: '0.7rem',
                fontFamily: 'monospace',
                color: '#bbb',
                marginBottom: '1.5rem',
              }}
            >
              ID: {error.digest}
            </p>
          )}

          <button
            onClick={reset}
            style={{
              padding: '0.625rem 1.5rem',
              background: '#6b4f2a',
              color: '#fff',
              border: 'none',
              borderRadius: '9999px',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Pokušaj ponovo
          </button>
        </div>
      </body>
    </html>
  );
}
