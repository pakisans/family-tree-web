'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useDeleteFamily } from '../hooks/useFamilies';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { APP_ROUTES } from '@/constants/routes';

interface DeleteFamilyButtonProps {
  familyId: string | number;
  familyName: string;
}

export function DeleteFamilyButton({ familyId, familyName }: DeleteFamilyButtonProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const deleteFamily = useDeleteFamily();
  const t = useTranslations('deleteFamily');
  const tCommon = useTranslations('common');

  async function handleDelete() {
    await deleteFamily.mutateAsync(Number(familyId));
    setOpen(false);
    router.push(APP_ROUTES.families);
  }

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        {t('button')}
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={t('title')}
      >
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {t('confirm', { name: familyName })}
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              {tCommon('cancel')}
            </Button>
            <Button
              variant="danger"
              loading={deleteFamily.isPending}
              onClick={handleDelete}
            >
              {t('delete')}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
