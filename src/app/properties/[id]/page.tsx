
import { notFound } from 'next/navigation';
import { properties } from '@/lib/data';
import type { Property } from '@/types';
import { ClientPropertyDetails } from './client-page';

// This is the Server Component page
export default function PropertyDetailsPage({ params }: { params: { id: string } }) {
  const property = properties.find(p => p.id === params.id);

  if (!property) {
    notFound();
  }

  return <ClientPropertyDetails property={property} />;
}
