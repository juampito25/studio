
import { notFound } from 'next/navigation';
import { properties } from '@/lib/data';
import type { Property } from '@/types';
import { ClientPropertyDetails } from './client-page';

// This is the Server Component page
export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = properties.find(p => p.id === id);

  if (!property) {
    notFound();
  }

  return <ClientPropertyDetails property={property} />;
}
