'use client';

interface QRDisplayProps {
  qrDataUrl: string | null;
  isLoading: boolean;
  error: string | null;
  size?: number;
}

export function QRDisplay({ qrDataUrl, isLoading, error, size = 220 }: QRDisplayProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center gap-4">
        <div
          className="rounded-2xl bg-gradient-to-br from-muted/20 to-muted/10 animate-pulse"
          style={{ width: size, height: size }}
          role="img"
          aria-label="Generisanje QR koda..."
        />
        <div className="space-y-2 w-full max-w-[160px]">
          <div className="h-2.5 rounded-full bg-muted/20 animate-pulse w-3/4 mx-auto" />
          <div className="h-2 rounded-full bg-muted/15 animate-pulse w-1/2 mx-auto" />
        </div>
      </div>
    );
  }

  if (error || !qrDataUrl) {
    return (
      <div
        className="rounded-2xl bg-rose/8 border border-rose/20 flex flex-col items-center justify-center gap-3 text-rose"
        style={{ width: size, height: size }}
        role="alert"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-10 h-10 opacity-70"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
        <p className="text-xs font-medium text-center px-4 leading-relaxed">
          Greška pri generisanju QR koda. Pokušajte ponovo.
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl overflow-hidden border border-border/40 shadow-xl shadow-black/5"
      style={{ width: size, height: size }}
    >
      <div className="w-full h-full bg-white p-3 flex items-center justify-center">
        <img
          src={qrDataUrl}
          alt="IPS QR kod za donaciju"
          width={size - 24}
          height={size - 24}
          className="block"
        />
      </div>
    </div>
  );
}
