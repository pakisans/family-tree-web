'use client';

import { useParams } from 'next/navigation';
import { UnionList } from '@/features/unions/components/UnionList';

export default function UnionsPage() {
  const { id } = useParams<{ id: string }>();
  return <UnionList familyId={id} />;
}
