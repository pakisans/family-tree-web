'use client';

import { useQuery } from '@tanstack/react-query';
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Sve porodice</h1>
        <p className="text-muted text-sm mt-1">{families?.totalCount ?? 0} porodica ukupno</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-background">
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">Naziv</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">Vlasnik</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">Vidljivost</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">Članovi</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {families?.items.map((family) => (
                <tr key={family.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-5 py-3 font-medium text-foreground">{family.name}</td>
                  <td className="px-5 py-3 text-muted">{family.ownerEmail ?? '—'}</td>
                  <td className="px-5 py-3">
                    <Badge variant={family.isPublic ? 'primary' : 'muted'}>
                      {family.isPublic ? 'Javna' : 'Privatna'}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-muted">{family.memberCount ?? 0}</td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={APP_ROUTES.family(String(family.id))}
                      className="text-xs text-primary hover:underline"
                    >
                      Otvori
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
