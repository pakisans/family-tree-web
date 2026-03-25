'use client';

const PRESETS = [500, 1000, 2000];

interface AmountSelectorProps {
  activeAmount: number | null;
  customRaw: string;
  onPresetSelect: (amt: number) => void;
  onCustomChange: (raw: string, parsed: number | null) => void;
  customPlaceholder: string;
}

export function AmountSelector({
  activeAmount,
  customRaw,
  onPresetSelect,
  onCustomChange,
  customPlaceholder,
}: AmountSelectorProps) {
  const isCustomActive = customRaw.length > 0;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2.5">
        {PRESETS.map((amt) => {
          const isActive = activeAmount === amt && !isCustomActive;
          return (
            <button
              key={amt}
              type="button"
              onClick={() => onPresetSelect(amt)}
              className={`cursor-pointer flex flex-col items-center py-3 rounded-2xl border text-sm font-bold transition-all duration-150 hover:scale-[1.02] active:scale-[0.97] ${
                isActive
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                  : 'bg-background text-foreground border-border hover:border-primary/50 hover:text-primary hover:bg-primary/5'
              }`}
            >
              <span className="text-[17px] font-bold leading-tight tabular-nums">
                {amt.toLocaleString('sr-RS')}
              </span>
              <span
                className={`text-[10px] font-semibold tracking-widest mt-0.5 ${
                  isActive ? 'text-white/60' : 'text-muted'
                }`}
              >
                RSD
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <span
            className={`text-sm font-semibold transition-colors ${
              isCustomActive ? 'text-primary' : 'text-muted'
            }`}
          >
            RSD
          </span>
        </div>
        <input
          type="number"
          min="1"
          max="1000000"
          step="1"
          value={customRaw}
          onChange={(e) => {
            const raw = e.target.value;
            const parsed = raw.length > 0 ? (Number(raw) > 0 ? Number(raw) : null) : null;
            onCustomChange(raw, parsed);
          }}
          placeholder={customPlaceholder}
          className={`w-full pl-12 pr-4 py-3.5 rounded-2xl border text-sm font-semibold transition-all duration-150 bg-background placeholder:text-muted/40 placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-primary/20 ${
            isCustomActive
              ? 'border-primary text-foreground focus:border-primary'
              : 'border-border text-foreground hover:border-primary/30 focus:border-primary'
          }`}
        />
      </div>
    </div>
  );
}
