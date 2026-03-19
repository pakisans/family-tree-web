import { redirect } from 'next/navigation';

export default function FamilyIndexPage({ params }: { params: { id: string } }) {
  redirect(`/app/families/${params.id}/members`);
}
