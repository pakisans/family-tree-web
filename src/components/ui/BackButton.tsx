'use client';

interface BackButtonProps {
  label: string;
  className?: string;
}

export function BackButton({ label, className }: BackButtonProps) {
  return (
    <button
      onClick={() => history.back()}
      className={
        className ??
        'px-5 py-2.5 text-sm font-semibold border-2 border-border text-muted rounded-full hover:text-foreground hover:border-foreground/30 transition-colors'
      }
    >
      {label}
    </button>
  );
}
