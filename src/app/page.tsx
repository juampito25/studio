import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { properties } from '@/lib/data';
import { PropertyCard } from '@/components/property-card';
import { AiRecommendationTool } from '@/components/ai-recommendation-tool';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about');
  const featuredProperties = properties.slice(0, 3);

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
          />
        )}
        <div className="container px-4 md:px-6 animate-fade-in-up">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
            STAY in URUGUAY
          </h1>
          <p className="max-w-[700px] mx-auto mt-4 md:text-xl">
            Descubre Uruguay de una manera diferente. Explora lugares únicos, tesoros ocultos y vive experiencias inolvidables.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
              <Link href="/properties">Explorar Propiedades</Link>
            </Button>
            <AiRecommendationTool />
          </div>
        </div>
      </section>

      <section id="featured" className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Propiedades Destacadas</h2>
            <p className="text-muted-foreground mt-2">Selección exclusiva de nuestros mejores alquileres.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
      
      <section id="about" className="py-16 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Vive Uruguay Como un Local</h2>
              <p className="mt-4 text-lg text-foreground/80">
                En Stay Uruguay, creemos en los viajes auténticos. Nuestras propiedades son más que un lugar para dormir; son una puerta de entrada a la vibrante cultura, los impresionantes paisajes y la cálida hospitalidad de Uruguay.
              </p>
              <p className="mt-4 text-foreground/80">
                Desde las elegantes playas de Punta del Este hasta las históricas calles de Colonia del Sacramento, tenemos un lugar para cada viajero. Fundada por entusiastas de los viajes, nuestra misión es proporcionar una experiencia de alquiler memorable y sin complicaciones.
              </p>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                {aboutImage &&
                  <Image
                      src={aboutImage.imageUrl}
                      alt="Una encantadora calle en Uruguay"
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      data-ai-hint={aboutImage.imageHint}
                  />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
