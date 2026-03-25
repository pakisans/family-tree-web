'use client';

import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { familiesApi } from '@/lib/api/families.api';
import { queryKeys } from '@/lib/api/queryKeys';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { APP_ROUTES } from '@/constants/routes';

export default function AdminFamiliesPage() {
  const { data: families, isLoading } = useQuery({
    queryKey: queryKeys.admin.families(),
    queryFn: () => familiesApi.adminListAll(),
  });
  const t = useTranslations('adminNs');
  const tFamilies = useTranslations('families');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">{t('familiesTitle')}</h1>
        <p className="text-muted text-sm mt-1">{t('totalCount', { count: families?.totalCount ?? 0 })}</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-background">
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">{t('colName')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">Slug</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">{t('colVisibility')}</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {families?.items.map((family) => (
                <tr key={family.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-5 py-3 font-medium text-foreground">{family.name}</td>
                  <td className="px-5 py-3 text-muted">{family.slug}</td>
                  <td className="px-5 py-3">
                    <Badge variant={family.isPublic ? 'primary' : 'muted'}>
                      {family.isPublic ? tFamilies('public') : tFamilies('private')}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={APP_ROUTES.family(String(family.id))}
                      className="text-xs text-primary hover:underline"
                    >
                      {t('open')}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
