'use client';

import { useState } from 'react';
import { properties as allProperties } from '@/lib/data';
import { PropertyCard } from '@/components/property-card';
import { PropertySearchFilters } from '@/components/property-search-filters';
import type { Property } from '@/types';

export default function PropertiesPage() {
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(allProperties);

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="text-center mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Encuentra tu Alquiler Soñado</h1>
        <p className="text-center text-muted-foreground mt-2 max-w-2xl mx-auto">
          Usa nuestra búsqueda avanzada para encontrar una propiedad que se ajuste a todas tus necesidades, desde villas frente al mar hasta apartamentos en la ciudad.
        </p>
      </div>

      <PropertySearchFilters
        properties={allProperties}
        onFilterChange={setFilteredProperties}
      />
      
      <div className="mt-12">
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold">No se Encontraron Propiedades</h3>
            <p className="text-muted-foreground mt-2">Intenta ajustar tus filtros de búsqueda o haz clic en 'Restablecer' para ver todas las propiedades.</p>
          </div>
        )}
      </div>
    </div>
  );
}
