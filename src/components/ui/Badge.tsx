import { cn } from '@/utils/cn';
import type { HTMLAttributes } from 'react';

type BadgeVariant = 'default' | 'primary' | 'gold' | 'rose' | 'success' | 'warning' | 'muted';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-border/60 text-foreground',
  primary: 'bg-primary/10 text-primary',
  gold: 'bg-gold/15 text-gold',
  rose: 'bg-rose/10 text-rose',
  success: 'bg-emerald-500/10 text-emerald-700',
  warning: 'bg-amber-500/10 text-amber-700',
  muted: 'bg-muted/10 text-muted',
};

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
