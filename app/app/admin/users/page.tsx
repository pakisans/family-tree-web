'use client';

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/api/queryKeys';
import { apiClient } from '@/lib/api/client';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import type { UserDto } from '@/types/auth.types';

async function getAdminUsers(): Promise<UserDto[]> {
  const res = await apiClient.get<UserDto[]>('/api/admin/users');
  return res.data;
}

export default function AdminUsersPage() {
  const { data: users, isLoading } = useQuery({
    queryKey: queryKeys.admin.users(),
    queryFn: getAdminUsers,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Korisnici</h1>
        <p className="text-muted text-sm mt-1">{users?.length ?? 0} korisnika ukupno</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-background">
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">Email</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted uppercase tracking-wider">Uloga</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users?.map((user) => (
                <tr key={user.userId} className="hover:bg-background/50 transition-colors">
                  <td className="px-5 py-3 text-muted font-mono text-xs">{user.userId}</td>
                  <td className="px-5 py-3 font-medium text-foreground">{user.email}</td>
                  <td className="px-5 py-3">
                    <Badge variant={user.roles.includes('SuperAdmin') ? 'gold' : 'muted'}>
                      {user.roles.join(', ')}
                    </Badge>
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
