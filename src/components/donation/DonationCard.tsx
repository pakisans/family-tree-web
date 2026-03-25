'use client';

import { useState } from 'react';
import { AmountSelector } from './AmountSelector';
import { DonationModal } from './DonationModal';

interface DonationModalLabels {
  title: string;
  instruction: string;
  copyAccount: string;
  copied: string;
  trustText: string;
}

interface DonationCardProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  customPlaceholder: string;
  badges: [string, string, string];
  modalLabels: DonationModalLabels;
}

export function DonationCard({
  title,
  subtitle,
  ctaLabel,
  customPlaceholder,
  badges,
  modalLabels,
}: DonationCardProps) {
  const [amount, setAmount] = useState<number | null>(1000);
  const [customRaw, setCustomRaw] = useState('');
  const [showModal, setShowModal] = useState(false);

  const isValid = amount !== null && amount >= 1;

  function handlePresetSelect(amt: number) {
    setAmount(amt);
    setCustomRaw('');
  }

  function handleCustomChange(raw: string, parsed: number | null) {
    setCustomRaw(raw);
    setAmount(parsed);
  }

  return (
    <>
      <div className="bg-card rounded-3xl border border-border/60 shadow-2xl shadow-black/8 p-6 sm:p-8 w-full lg:max-w-md">
        <div className="mb-6">
          <h3 className="font-display text-xl font-bold text-foreground">
            {title}
          </h3>
          <p className="text-sm text-muted mt-1 leading-relaxed">{subtitle}</p>
        </div>

        <AmountSelector
          activeAmount={amount}
          customRaw={customRaw}
          onPresetSelect={handlePresetSelect}
          onCustomChange={handleCustomChange}
          customPlaceholder={customPlaceholder}
        />

        <button
          type="button"
          onClick={() => isValid && setShowModal(true)}
          disabled={!isValid}
          className={`w-full mt-5 py-4 rounded-2xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            isValid
              ? 'cursor-pointer bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]'
              : 'cursor-not-allowed bg-border/60 text-muted'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <path
              d="M14 14h.01M14 18h3M18 14v7M18 18h3"
              strokeLinecap="round"
            />
          </svg>
          {isValid
            ? `${ctaLabel} — ${amount!.toLocaleString('sr-RS')} RSD`
            : ctaLabel}
        </button>

        <div className="mt-4 flex items-center justify-center gap-0">
          {badges.map((badge, i) => (
            <span
              key={badge}
              className="flex items-center text-[11px] text-muted/70 font-medium"
            >
              {i > 0 && (
                <span className="mx-2 text-border/80" aria-hidden="true">
                  ·
                </span>
              )}
              {badge}
            </span>
          ))}
        </div>
      </div>

      {showModal && isValid && (
        <DonationModal
          amount={amount!}
          onClose={() => setShowModal(false)}
          labels={modalLabels}
        />
      )}
    </>
  );
}
