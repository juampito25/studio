
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { properties } from '@/lib/data';
import { PropertyCard } from '@/components/property-card';
import { AiRecommendationTool } from '@/components/ai-recommendation-tool';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PropertySearchFilters } from '@/components/property-search-filters';
import { useState, useMemo } from 'react';
import type { Property } from '@/types';
import { SponsoredPlaces } from '@/components/sponsored-places';


export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'prop9-1');
  const aboutImage = PlaceHolderImages.find(img => img.id === 'prop8-1');
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties);

  const visibleProperties = useMemo(() => {
    // This could be any filtering logic. For now, it just returns the filtered properties.
    return filteredProperties;
  }, [filteredProperties]);


  return (
    <>
      <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt="Hermosa vista de la costa en Uruguay"
            fill
            className="object-cover -z-10 brightness-50"
            priority
            data-ai-hint={heroImage.imageHint}
            sizes="100vw"
          />
        )}
        <div className="container px-4 md:px-6 animate-fade-in-up">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
            STAY in URUGUAY
          </h1>
          <p className="max-w-[700px] mx-auto mt-4 md:text-xl">
            Para el explorador moderno. Descubre tesoros ocultos y vive experiencias auténticas más allá de lo convencional.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
              <Link href="/properties">Explorar Lugares</Link>
            </Button>
            <AiRecommendationTool />
          </div>
        </div>
      </section>

      <section id="featured" className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold animate-fade-in-up [animation-delay:200ms]">Explora los Rincones de Uruguay</h2>
            <p className="text-muted-foreground mt-2 animate-fade-in-up [animation-delay:400ms]">Usa nuestra búsqueda inteligente para encontrar ese lugar especial que se ajuste a tu espíritu aventurero.</p>
          </div>
            <PropertySearchFilters
                properties={properties}
                onFilterChange={setFilteredProperties}
            />
             <SponsoredPlaces />
             <div className="mt-12">
                {visibleProperties.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {visibleProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                    ))}
                </div>
                ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">No se Encontraron Lugares</h3>
                    <p className="text-muted-foreground mt-2">Intenta ajustar tus filtros de búsqueda o haz clic en 'Restablecer' para ver todos los lugares.</p>
                </div>
                )}
            </div>
        </div>
      </section>
      
      <section id="about" className="relative py-24 md:py-32 bg-secondary text-secondary-foreground">
        {aboutImage && (
            <Image
                src={aboutImage.imageUrl}
                alt="Calle de Colonia del Sacramento"
                fill
                className="object-cover -z-10 brightness-50"
                sizes="100vw"
                data-ai-hint={aboutImage.imageHint}
            />
        )}
        <div className="container px-4 md:px-6 text-center text-white relative z-10">
            <h2 className="font-headline text-3xl md:text-4xl font-bold animate-fade-in-up [animation-delay:200ms]">Vive Uruguay Como un Local</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto animate-fade-in-up [animation-delay:400ms]">
              En Stay Uruguay, creemos en los viajes auténticos. Te mostramos lugares que son más que un simple destino; son una puerta de entrada a la cultura vibrante, los paisajes impresionantes y la cálida hospitalidad de Uruguay. Nuestra misión es guiarte hacia una experiencia memorable, conectándote con la verdadera esencia del país, lejos de las multitudes.
            </p>
        </div>
      </section>
    </>
  );
}
