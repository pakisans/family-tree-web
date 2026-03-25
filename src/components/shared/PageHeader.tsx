'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { cn } from '@/utils/cn';
import type { ReactNode } from 'react';
import { ArrowLeftIcon } from '@/components/icons';

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  backHref?: string;
  className?: string;
}

export function PageHeader({ title, description, actions, backHref, className }: PageHeaderProps) {
  const t = useTranslations('common');

  return (
    <div className={cn('mb-8', className)}>
      {backHref && (
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          {t('back')}
        </Link>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">{title}</h1>
          {description && <p className="text-sm text-muted mt-1">{description}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
