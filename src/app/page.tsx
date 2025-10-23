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
            alt="Beautiful coastal view in Uruguay"
            fill
            className="object-cover -z-10 brightness-50"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="container px-4 md:px-6 animate-fade-in-up">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
            Your Perfect Stay in Uruguay
          </h1>
          <p className="max-w-[700px] mx-auto mt-4 md:text-xl">
            Discover unique homes and experiences. Unforgettable trips start with us.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
              <Link href="/properties">Explore Properties</Link>
            </Button>
            <AiRecommendationTool />
          </div>
        </div>
      </section>

      <section id="featured" className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Properties</h2>
            <p className="text-muted-foreground mt-2">Handpicked selection of our finest rentals.</p>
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
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Experience Uruguay Like a Local</h2>
              <p className="mt-4 text-lg text-foreground/80">
                At Stay Uruguay, we believe in authentic travel. Our properties are more than just a place to sleep; they are a gateway to the vibrant culture, stunning landscapes, and warm hospitality of Uruguay.
              </p>
              <p className="mt-4 text-foreground/80">
                From the chic beaches of Punta del Este to the historic streets of Colonia del Sacramento, we have a place for every traveler. Founded by travel enthusiasts, our mission is to provide a seamless and memorable rental experience.
              </p>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                {aboutImage &&
                  <Image
                      src={aboutImage.imageUrl}
                      alt="A charming street in Uruguay"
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
