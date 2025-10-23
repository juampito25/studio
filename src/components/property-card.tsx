import type { Property } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, BedDouble, Bath } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
    const mainImage = PlaceHolderImages.find(img => img.id === property.images[0]);
  
    return (
        <Link href={`/properties/${property.id}`} className="group block h-full">
            <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader className="p-0">
                    <div className="relative aspect-[4/3] w-full">
                        {mainImage ? (
                            <Image
                                src={mainImage.imageUrl}
                                alt={property.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                data-ai-hint={mainImage.imageHint}
                            />
                        ) : (
                            <div className="w-full h-full bg-muted flex items-center justify-center">
                                <span className="text-muted-foreground">No image</span>
                            </div>
                        )}
                         <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1 text-sm font-semibold">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span>{property.rating.toFixed(1)}</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                    <Badge variant="secondary" className="mb-2">{property.type}</Badge>
                    <h3 className="font-headline text-xl mb-2 group-hover:text-accent transition-colors font-semibold leading-tight">{property.name}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <MapPin className="w-4 h-4"/>
                        <span>{property.location}</span>
                    </div>
                </CardContent>
                { (property.bedrooms > 0 || property.bathrooms > 0) &&
                  <CardFooter className="p-4 border-t flex justify-between items-center">
                      <div className="flex gap-4 text-sm font-semibold">
                          {property.bedrooms > 0 &&
                              <div className="flex items-center gap-1.5" title={`${property.bedrooms} dormitorios`}>
                                  <BedDouble className="w-4 h-4 text-primary" />
                                  <span>{property.bedrooms}</span>
                              </div>
                          }
                          {property.bathrooms > 0 &&
                              <div className="flex items-center gap-1.5" title={`${property.bathrooms} baños`}>
                                  <Bath className="w-4 h-4 text-primary" />
                                  <span>{property.bathrooms}</span>
                              </div>
                          }
                      </div>
                  </CardFooter>
                }
            </Card>
        </Link>
    );
}
