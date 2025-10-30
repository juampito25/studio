'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { properties } from '@/lib/data';
import { useMemo } from 'react';

const otherBlogCategories = [
  {
    title: 'Sabores Únicos',
    description: 'Una ruta por la gastronomía local y los restaurantes que marcan la diferencia.',
    link: '/properties',
    imageId: 'blog-sabores'
  },
  {
    title: 'Aventuras Inolvidables',
    description: 'Para los que buscan adrenalina y experiencias que aceleran el pulso.',
    link: '/properties',
    imageId: 'blog-aventuras'
  }
];

export default function BlogPage() {
  const secretSpots = useMemo(() => {
    const spots = properties.filter(p => p.type.includes('Spot Oculto'));
    // Shuffle and take first 6
    return spots.sort(() => 0.5 - Math.random()).slice(0, 6);
  }, []);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Nuestro Blog de Exploración</h1>
        <p className="text-center text-muted-foreground mt-2 mb-12">
          Inspiración para tu próxima aventura en Uruguay. Descubre historias, guías y consejos de nuestra comunidad.
        </p>
      </div>

      <div className="space-y-16">
        {/* Rincones Secretos Section */}
        <section>
          <div className="text-center mb-8">
            <h2 className="font-headline text-3xl font-bold">Rincones Secretos</h2>
            <p className="text-muted-foreground mt-2">Descubre lugares que no aparecen en las guías turísticas tradicionales.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {secretSpots.map((spot) => {
              const image = PlaceHolderImages.find(img => img.id === spot.images[0]);
              return (
                <Link key={spot.id} href={`/properties/${spot.id}`} className="group block relative aspect-video overflow-hidden rounded-lg">
                   {image && (
                     <Image
                        src={image.imageUrl}
                        alt={spot.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 33vw"
                        data-ai-hint={image.imageHint}
                      />
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                   <div className="absolute bottom-0 left-0 p-4">
                      <h3 className="font-headline text-xl font-bold text-white">{spot.name}</h3>
                      <p className="text-sm text-white/90">{spot.location}</p>
                   </div>
                </Link>
              );
            })}
          </div>
           <div className="text-center mt-8">
                <Link href="/properties" className="inline-flex items-center text-primary font-semibold group">
                    <span>Ver todos los lugares</span>
                    <ArrowRight className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
            </div>
        </section>

        {/* Other Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherBlogCategories.map((category) => {
            const image = PlaceHolderImages.find(img => img.id === category.imageId);
            return (
                <Link key={category.title} href={category.link} className="group block">
                <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 shadow-md hover:shadow-xl">
                    {image && (
                    <div className="relative w-full h-64 bg-muted">
                        <Image
                        src={image.imageUrl}
                        alt={category.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        data-ai-hint={image.imageHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                    )}
                    <CardContent className="p-6 flex flex-col flex-grow bg-card">
                    <h2 className="font-headline text-2xl font-bold text-card-foreground">{category.title}</h2>
                    <p className="text-muted-foreground mt-2 flex-grow">{category.description}</p>
                    <div className="flex items-center mt-4 text-primary font-semibold group-hover:gap-3 transition-all duration-300">
                        <span>Explorar</span>
                        <ArrowRight className="h-5 w-5" />
                    </div>
                    </CardContent>
                </Card>
                </Link>
            );
            })}
        </div>
      </div>
    </div>
  );
}
