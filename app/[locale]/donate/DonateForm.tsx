'use client';

import { DonationCard } from '@/components/donation/DonationCard';

interface DonateFormProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  customPlaceholder: string;
  badges: [string, string, string];
  modalTitle: string;
  modalInstruction: string;
  modalCopyAccount: string;
  modalCopied: string;
  modalTrustText: string;
}

export function DonateForm({
  title,
  subtitle,
  ctaLabel,
  customPlaceholder,
  badges,
  modalTitle,
  modalInstruction,
  modalCopyAccount,
  modalCopied,
  modalTrustText,
}: DonateFormProps) {
  return (
    <DonationCard
      title={title}
      subtitle={subtitle}
      ctaLabel={ctaLabel}
      customPlaceholder={customPlaceholder}
      badges={badges}
      modalLabels={{
        title: modalTitle,
        instruction: modalInstruction,
        copyAccount: modalCopyAccount,
        copied: modalCopied,
        trustText: modalTrustText,
      }}
    />
  );
}
