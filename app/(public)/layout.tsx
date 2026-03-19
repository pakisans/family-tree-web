import { PublicLayout } from '@/components/layout/PublicLayout';

/** Public route group layout — Header + Footer for all /families/* public pages. */
export default function PublicGroupLayout({ children }: { children: React.ReactNode }) {
  return <PublicLayout>{children}</PublicLayout>;
}
