
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Wifi, ParkingSquare, Utensils, Waves, Snowflake, Tv, MapPin, Globe, Instagram, Lightbulb, Star, Map } from 'lucide-react';
import { properties } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { UserGeneratedContent } from '@/components/user-generated-content';
import { ImageLightbox } from '@/components/image-lightbox';
import type { Property } from '@/types';
import { useState } from 'react';

type AmenityIconProps = {
  amenity: string;
};

function AmenityIcon({ amenity }: AmenityIconProps) {
  switch (amenity) {
    case 'Wifi':
      return <Wifi className="h-5 w-5 text-primary" />;
    case 'Parking':
      return <ParkingSquare className="h-5 w-5 text-primary" />;
    case 'Kitchen':
      return <Utensils className="h-5 w-5 text-primary" />;
    case 'Pool':
      return <Waves className="h-5 w-5 text-primary" />;
    case 'AC':
      return <Snowflake className="h-5 w-5 text-primary" />;
    case 'TV':
      return <Tv className="h-5 w-5 text-primary" />;
    default:
      return null;
  }
}

// This is now a Client Component because it uses hooks
function ClientPropertyDetails({ property }: { property: Property }) {
  'use client';
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const propertyImages = property.images.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  const handleImageClick = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setLightboxOpen(true);
  };
  
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.name + ', ' + property.location)}`;

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <Carousel className="rounded-xl overflow-hidden shadow-lg">
            <CarouselContent>
              {propertyImages.map((image, index) => (
                <CarouselItem key={index} onClick={() => image && handleImageClick(image.imageUrl)} className="cursor-pointer">
                  <div className="aspect-video relative bg-black">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={`${property.name} - imagen ${index + 1}`}
                        fill
                        className="object-contain"
                        data-ai-hint={image.imageHint}
                        sizes="(max-width: 768px) 100vw, 60vw"
                      />
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
        <div className="md:col-span-2">
          <div className="flex justify-between items-start">
            <Badge variant="secondary">{property.type}</Badge>
            <div className="flex items-center gap-2 text-lg font-bold">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span>{property.rating.toFixed(1)}</span>
            </div>
          </div>
          <h1 className="font-headline text-3xl md:text-4xl font-bold mt-2">{property.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground text-lg mt-2">
            <MapPin className="w-5 h-5"/>
            <span>{property.location}</span>
          </div>

          <Separator className="my-6"/>
           <div className="flex flex-col gap-4">
              <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Map className="h-6 w-6" />
                  <span>Cómo llegar</span>
              </Link>
            <div className="flex gap-4">
              {property.website && (
                  <Link href={property.website} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Globe className="h-6 w-6" />
                      <span className="sr-only">Sitio Web</span>
                  </Link>
              )}
              {property.instagram && (
                  <Link href={property.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Instagram className="h-6 w-6" />
                      <span className="sr-only">Instagram</span>
                  </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12 grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <h2 className="font-headline text-2xl font-bold">Acerca de este lugar</h2>
          <p className="mt-4 text-foreground/80 whitespace-pre-line">{property.longDescription}</p>
          
          {property.travelTips && (
            <div className="mt-8">
              <h3 className="font-headline text-xl font-bold flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-accent"/>
                Consejos de Viaje
              </h3>
              <p className="mt-2 text-foreground/80">{property.travelTips}</p>
            </div>
          )}
        </div>
        <div className="md:col-span-2">
          { property.amenities.length > 0 &&
            <>
              <h2 className="font-headline text-2xl font-bold">Comodidades</h2>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {property.amenities.map(amenity => (
                  <div key={amenity} className="flex items-center gap-3">
                    <AmenityIcon amenity={amenity} />
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </>
          }
        </div>
      </div>
      <Separator className="my-12" />
      <UserGeneratedContent propertyId={property.id} />
       <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageUrl={selectedImage}
        alt={`Imagen ampliada de ${property.name}`}
      />
    </div>
  );
}

// This is the Server Component page
export default function PropertyDetailsPage({ params }: { params: { id: string } }) {
  const property = properties.find(p => p.id === params.id);

  if (!property) {
    notFound();
  }

  return <ClientPropertyDetails property={property} />;
}
