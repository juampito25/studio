
import type { Property } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
    const mainImage = PlaceHolderImages.find(img => img.id === property.images[0]);
  
    return (
        <Link href={`/properties/${property.id}`} className="group block h-full">
            <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 shadow-md hover:shadow-2xl">
                <div className="relative w-full h-56 bg-muted">
                    {mainImage ? (
                        <Image
                            src={mainImage.imageUrl}
                            alt={property.name}
                            fill
                            className="object-contain transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            data-ai-hint={mainImage.imageHint}
                        />
                    ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                            <span className="text-muted-foreground">No image</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                         <span className="text-xs font-semibold uppercase tracking-wider bg-accent text-accent-foreground px-2 py-1 rounded-full">{property.type}</span>
                        <h3 className="font-headline text-2xl mt-2 font-bold leading-tight">{property.name}</h3>
                        <div className="flex items-center gap-2 text-sm mt-1">
                            <MapPin className="w-4 h-4"/>
                            <span>{property.location}</span>
                        </div>
                    </div>
                </div>
            </Card>
        </Link>
    );
}
