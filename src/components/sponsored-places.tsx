
'use client';

import { properties } from '@/lib/data';
import { PropertyCard } from './property-card';
import { Award } from 'lucide-react';

export function SponsoredPlaces() {
  const sponsored = properties.filter(p => p.isSponsored);

  if (sponsored.length === 0) {
    return null;
  }

  return (
    <div className="my-16">
        <div className="text-center mb-12">
            <h3 className="font-headline text-2xl md:text-3xl font-bold flex items-center justify-center gap-3">
                <Award className="w-8 h-8 text-accent"/>
                Recomendaciones Destacadas
            </h3>
            <p className="text-muted-foreground mt-2">Lugares y experiencias que apoyan a nuestra comunidad.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {sponsored.map((property) => (
            <PropertyCard key={property.id} property={property} />
            ))}
      </div>
       <hr className="my-12 border-dashed" />
    </div>
  );
}
