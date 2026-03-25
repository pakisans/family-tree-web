'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { QRDisplay } from './QRDisplay';
import { CloseIcon } from '@/components/icons';

interface DonationModalLabels {
  title: string;
  instruction: string;
  copyAccount: string;
  copied: string;
  trustText: string;
}

interface DonationModalProps {
  amount: number;
  onClose: () => void;
  labels: DonationModalLabels;
}

interface DonationQrResponse {
  qr: string;
  account: string;
  payload?: string;
}

function formatAccountForDisplay(account: string) {
  if (account.length !== 18) return account;
  return `${account.slice(0, 3)}-${account.slice(3, 16)}-${account.slice(16)}`;
}

export function DonationModal({ amount, onClose, labels }: DonationModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [account, setAccount] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const formattedAmount = useMemo(
    () => amount.toLocaleString('sr-RS'),
    [amount],
  );

  const displayAccount = useMemo(
    () => formatAccountForDisplay(account),
    [account],
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadQr() {
      try {
        setIsLoading(true);
        setError(null);
        setQrDataUrl(null);
        setAccount('');

        const response = await fetch(`/api/ips-qr?amount=${amount}`, {
          method: 'GET',
          signal: controller.signal,
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch QR');
        }

        const data = (await response.json()) as DonationQrResponse;

        setQrDataUrl(data.qr);
        setAccount(data.account);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError('Greška pri generisanju IPS QR koda.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadQr();

    return () => {
      controller.abort();
    };
  }, [amount]);

  const handleCopy = useCallback(async () => {
    if (!account) return;

    try {
      await navigator.clipboard.writeText(account);
      setCopied(true);

      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }

      copyTimeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  }, [account]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-sm animate-overlay-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-in relative w-full overflow-hidden rounded-t-3xl border border-border/60 bg-card shadow-2xl sm:max-w-sm sm:rounded-3xl">
        <div
          className="absolute left-0 right-0 top-0 h-[3px] bg-linear-to-r from-primary via-primary-light to-gold"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-background transition-colors hover:bg-border/60"
          aria-label="Zatvori"
        >
          <CloseIcon className="h-3.5 w-3.5 text-muted" />
        </button>

        <div className="flex flex-col items-center gap-5 px-6 pb-7 pt-8 text-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-gold">
              Donacija
            </p>

            <h2
              id="donation-modal-title"
              className="font-display text-xl font-bold text-foreground"
            >
              {labels.title}
            </h2>

            <div className="mt-2 flex items-baseline justify-center gap-1.5">
              <span className="font-display text-4xl font-bold tabular-nums text-primary">
                {formattedAmount}
              </span>
              <span className="text-lg font-semibold text-muted">RSD</span>
            </div>
          </div>

          <QRDisplay
            qrDataUrl={qrDataUrl}
            isLoading={isLoading}
            error={error}
            size={220}
          />

          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              {labels.instruction}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted/70">
              NBS IPS QR standard
            </p>
          </div>

          {account ? (
            <button
              type="button"
              onClick={handleCopy}
              className={`group flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border px-4 py-3 transition-all duration-200 ${
                copied
                  ? 'border-primary/30 bg-primary/8 text-primary'
                  : 'border-border bg-background hover:border-primary/40 hover:bg-primary/5'
              }`}
            >
              {copied ? (
                <>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-xs font-bold">{labels.copied}</span>
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  >
                    <path d="M7 3.5A1.5 1.5 0 018.5 2h3.879a1.5 1.5 0 011.06.44l3.122 3.12A1.5 1.5 0 0117 6.622V12.5a1.5 1.5 0 01-1.5 1.5h-1v-3.379a3 3 0 00-.879-2.121L10.5 5.379A3 3 0 008.379 4.5H7v-1z" />
                    <path d="M4.5 6A1.5 1.5 0 003 7.5v9A1.5 1.5 0 004.5 18h7a1.5 1.5 0 001.5-1.5v-5.879a1.5 1.5 0 00-.44-1.06L9.44 6.439A1.5 1.5 0 008.378 6H4.5z" />
                  </svg>

                  <span className="text-xs font-semibold text-muted transition-colors group-hover:text-foreground">
                    {labels.copyAccount}
                  </span>

                  <code className="ml-auto text-[10px] font-mono text-muted/60 transition-colors group-hover:text-muted">
                    {displayAccount}
                  </code>
                </>
              )}
            </button>
          ) : null}

          <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted/60">
            <span
              className="inline-block h-1 w-1 rounded-full bg-primary/40"
              aria-hidden="true"
            />
            <span>{labels.trustText}</span>
            <span
              className="inline-block h-1 w-1 rounded-full bg-primary/40"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
