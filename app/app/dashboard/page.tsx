'use client';

import Link from 'next/link';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useFamilies } from '@/features/families/hooks/useFamilies';
import { FamilyCard } from '@/features/families/components/FamilyCard';
import { Spinner } from '@/components/ui/Spinner';
import { APP_ROUTES } from '@/constants/routes';
import { PlusIcon, UsersIcon } from '@/components/icons';

export default function DashboardPage() {
  const { user } = useCurrentUser();
  const { data: families, isLoading } = useFamilies();
  return (
    <div className="space-y-8 2xl:space-y-12 3xl:space-y-16">
      {/* Welcome header */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl 2xl:text-5xl 3xl:text-7xl font-bold text-foreground leading-tight">
          Dobrodošli, {user?.email?.split('@')[0]}
        </h1>
        <p className="text-muted mt-1 2xl:mt-2 3xl:mt-4 text-sm 2xl:text-base 3xl:text-xl">
          Pregled vaših porodičnih stabala i aktivnosti.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 2xl:gap-6 3xl:gap-8">
        {[
          {
            label: 'Porodice',
            value: families?.items?.length ?? 0,
            href: APP_ROUTES.families,
          },
          {
            label: 'Ukupno članova',
            value:
              families?.items?.reduce(
                (acc: number, f) => acc + (f.memberCount ?? 0),
                0,
              ) ?? 0,
            href: APP_ROUTES.families,
          },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-card rounded-xl 3xl:rounded-2xl border border-border p-5 2xl:p-7 3xl:p-10 hover:border-primary/25 hover:shadow-md transition-all duration-200"
          >
            <p className="font-display text-3xl 2xl:text-5xl 3xl:text-7xl font-bold text-primary leading-none">
              {stat.value}
            </p>
            <p className="text-xs 2xl:text-sm 3xl:text-lg text-muted mt-1 2xl:mt-2 3xl:mt-3 font-medium">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* My families */}
      <section>
        <div className="flex items-center justify-between mb-5 2xl:mb-7 3xl:mb-10">
          <h2 className="font-display text-xl 2xl:text-2xl 3xl:text-4xl font-bold text-foreground">
            Moje porodice
          </h2>
          <Link
            href={APP_ROUTES.familyNew}
            className="inline-flex items-center gap-1.5 px-4 2xl:px-6 3xl:px-8 py-2 2xl:py-2.5 3xl:py-4 bg-primary text-white text-sm 2xl:text-base 3xl:text-lg font-semibold rounded-full hover:bg-primary-dark transition-colors"
          >
            <PlusIcon className="w-4 h-4 3xl:w-5 3xl:h-5" />
            Nova porodica
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Spinner />
          </div>
        ) : !families?.items.length ? (
          <div className="bg-card rounded-2xl border border-border p-12 3xl:p-20 text-center">
            <div className="w-14 h-14 3xl:w-20 3xl:h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 3xl:mb-6">
              <UsersIcon className="w-7 h-7 3xl:w-10 3xl:h-10 text-primary" />
            </div>
            <h3 className="font-display font-bold text-foreground mb-1 2xl:text-xl 3xl:text-3xl">
              Nemate porodica
            </h3>
            <p className="text-sm 3xl:text-lg text-muted mb-5 3xl:mb-8">
              Kreirajte prvu porodicu i počnite da gradite stablo.
            </p>
            <Link
              href={APP_ROUTES.familyNew}
              className="inline-flex items-center gap-2 px-6 3xl:px-10 py-2.5 3xl:py-4 bg-primary text-white text-sm 3xl:text-lg font-semibold rounded-full hover:bg-primary-dark transition-colors"
            >
              Kreirati prvu porodicu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-5 2xl:gap-6 3xl:gap-8">
            {families.items.map((family) => (
              <FamilyCard key={family.id} family={family} linkTo="app" />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
