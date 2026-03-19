'use client';

import { useState } from 'react';

const PRESET_AMOUNTS = [3, 5, 10, 20, 50];
const PAYPAL_BUSINESS =
  process.env.NEXT_PUBLIC_PAYPAL_BUSINESS ?? 'pakisakac@gmail.com';

interface DonateFormProps {
  buttonLabel: string;
  noteLabel: string;
  customLabel: string;
  customPlaceholder: string;
  recurringLabel: string;
  formTitle: string;
  formSubtitle: string;
}

export function DonateForm({
  buttonLabel,
  noteLabel,
  customLabel,
  customPlaceholder,
  recurringLabel,
  formTitle,
  formSubtitle,
}: DonateFormProps) {
  const [selected, setSelected] = useState<number | 'custom'>(10);
  const [customAmount, setCustomAmount] = useState('');
  const [isMonthly, setIsMonthly] = useState(false);

  const finalAmount =
    selected === 'custom' ? parseFloat(customAmount) || 0 : selected;

  function handleDonate() {
    if (finalAmount <= 0) return;

    const params = new URLSearchParams({
      business: PAYPAL_BUSINESS,
      currency_code: 'EUR',
      amount: String(finalAmount),
      item_name: 'Rodoslov — donacija',
      no_note: '1',
      no_recurring: isMonthly ? '0' : '1',
    });

    const url = isMonthly
      ? `https://www.paypal.com/donate?${params.toString()}`
      : `https://www.paypal.com/donate?${params.toString()}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }

  const isValid = finalAmount > 0;

  return (
    <div className="bg-card rounded-2xl border border-border shadow-lg p-6 sm:p-8 w-full max-w-md mx-auto">
      <h3 className="font-display text-xl font-bold text-foreground mb-1">
        {formTitle}
      </h3>
      <p className="text-sm text-muted mb-6">{formSubtitle}</p>

      {/* Preset amounts */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-4">
        {PRESET_AMOUNTS.map((amt) => (
          <button
            key={amt}
            type="button"
            onClick={() => setSelected(amt)}
            className={`cursor-pointer py-2.5 rounded-xl border text-sm font-semibold transition-all duration-150 ${
              selected === amt
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-background text-foreground border-border hover:border-primary/50 hover:text-primary'
            }`}
          >
            €{amt}
          </button>
        ))}
      </div>

      {/* Custom amount row */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() => setSelected('custom')}
          className={`cursor-pointer w-full py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 mb-2 ${
            selected === 'custom'
              ? 'bg-primary/10 text-primary border-primary/40'
              : 'bg-background text-muted border-border hover:border-primary/30 hover:text-foreground'
          }`}
        >
          {customLabel}
        </button>
        {selected === 'custom' && (
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm font-medium">
              €
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder={customPlaceholder}
              className="w-full pl-7 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Monthly toggle */}
      <label className="flex items-center justify-between gap-3 cursor-pointer mb-6 p-3 rounded-xl bg-background border border-border">
        <span className="text-sm text-foreground font-medium">
          {recurringLabel}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={isMonthly}
          onClick={() => setIsMonthly((v) => !v)}
          className={`cursor-pointer relative w-10 h-6 rounded-full transition-colors duration-200 shrink-0 ${isMonthly ? 'bg-primary' : 'bg-border'}`}
        >
          <span
            className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${isMonthly ? 'translate-x-4' : ''}`}
          />
        </button>
      </label>

      {/* Donate button */}
      <button
        type="button"
        onClick={handleDonate}
        disabled={!isValid}
        className={`cursor-pointer w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2.5 ${
          isValid
            ? 'bg-[#0070BA] hover:bg-[#005ea6] text-white shadow-md hover:shadow-lg'
            : 'bg-border text-muted cursor-not-allowed'
        }`}
      >
        {/* PayPal logo SVG */}
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M7.076 21.337H2.47a.641.641 0 01-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 00-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 00-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 00.554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 01.923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" />
        </svg>
        {isValid ? `${buttonLabel} — €${finalAmount}` : buttonLabel}
      </button>

      <p className="text-xs text-muted text-center mt-3 leading-relaxed">
        {noteLabel}
      </p>
    </div>
  );
}
