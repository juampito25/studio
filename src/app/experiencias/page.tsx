'use client';

import { properties as allProperties } from '@/lib/data';
import { PropertyCard } from '@/components/property-card';
import type { Property } from '@/types';

export default function ExperienciasPage() {
  const experiencias: Property[] = allProperties.filter(p => p.type.includes('Experiencia'));

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="text-center mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Experiencias Únicas</h1>
        <p className="text-center text-muted-foreground mt-2 max-w-2xl mx-auto">
          Sumérgete en actividades auténticas que te conectarán con la cultura y la aventura de Uruguay.
        </p>
      </div>

      <div className="mt-12">
        {experiencias.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {experiencias.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold">No Hay Experiencias Disponibles</h3>
            <p className="text-muted-foreground mt-2">Vuelve pronto, estamos buscando más aventuras para ti.</p>
          </div>
        )}
      </div>
    </div>
  );
}
