'use client';

import { useParams } from 'next/navigation';
import { RelationshipList } from '@/features/relationships/components/RelationshipList';

export default function RelationshipsPage() {
  const { id } = useParams<{ id: string }>();
  return <RelationshipList familyId={id} />;
}
