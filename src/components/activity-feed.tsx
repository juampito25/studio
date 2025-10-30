
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collectionGroup, query, orderBy, limit, getDocs, Timestamp, DocumentData } from 'firebase/firestore';
import { properties as staticProperties } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Property } from '@/types';
import { Loader2, MessageCircle, MapPin, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AuthButton } from './auth-button';

// Define unified activity item types
type ActivityItem =
  | { type: 'new_property'; data: Property; date: Date; id: string }
  | { type: 'new_comment'; data: CommentItem; date: Date; id: string };

interface CommentItem extends DocumentData {
  id: string;
  propertyId: string;
  text: string;
  userId: string;
  userName: string;
  userPhotoURL?: string;
  createdAt: Timestamp;
}

function timeAgo(date: Date | null | undefined): string {
    if (!date) return '';
    return formatDistanceToNow(date, { addSuffix: true, locale: es });
}

// --- Card Components for each activity type ---

function NewPropertyCard({ property }: { property: Property }) {
    const mainImage = PlaceHolderImages.find(img => img.id === property.images[0]);
    
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="font-headline text-lg">Nuevo Lugar Añadido</CardTitle>
                        <CardDescription>{timeAgo(new Date(property.createdAt))}</CardDescription>
                    </div>
                     <div className="flex items-center gap-2 text-sm font-bold bg-secondary text-secondary-foreground py-1 px-3 rounded-full">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span>NUEVO</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Link href={`/properties/${property.id}`} className="group block">
                    <div className="flex gap-4">
                        {mainImage && (
                            <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                                src={mainImage.imageUrl}
                                alt={property.name}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                sizes="128px"
                                data-ai-hint={mainImage.imageHint}
                            />
                            </div>
                        )}
                        <div className="flex flex-col">
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{property.name}</h3>
                            <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                                <MapPin className="w-4 h-4"/>
                                <span>{property.location}</span>
                            </div>
                            <p className="text-sm text-foreground/80 mt-2 line-clamp-3 flex-grow">{property.longDescription}</p>
                        </div>
                    </div>
                </Link>
            </CardContent>
        </Card>
    )
}

function NewCommentCard({ comment }: { comment: CommentItem }) {
    const property = staticProperties.find(p => p.id === comment.propertyId);

    return (
        <Card>
             <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="font-headline text-lg">Nuevo Comentario</CardTitle>
                        <CardDescription>{timeAgo(comment.createdAt?.toDate())}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold bg-secondary text-secondary-foreground py-1 px-3 rounded-full">
                         <MessageCircle className="w-4 h-4" />
                        <span>Comentario</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex gap-4">
                    <Avatar>
                        <AvatarImage src={comment.userPhotoURL} alt={comment.userName}/>
                        <AvatarFallback>{comment.userName?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <p>
                            <span className="font-semibold">{comment.userName}</span> comentó en{' '} 
                            <Link href={`/properties/${comment.propertyId}`} className="font-semibold text-primary hover:underline">
                                {property?.name || 'un lugar'}
                            </Link>
                        </p>
                        <blockquote className="mt-2 pl-4 border-l-2 italic text-foreground/80">
                            "{comment.text}"
                        </blockquote>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export function ActivityFeed() {
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const firestore = useFirestore();

  useEffect(() => {
    const fetchActivities = async () => {
      if (!firestore) {
        // Firestore is not yet available, wait.
        return;
      }
      
      setIsLoading(true);
      setError(null);
      try {
        // 1. Fetch latest comments from all properties
        const commentsQuery = query(
          collectionGroup(firestore, 'comments'),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
        const commentsSnapshot = await getDocs(commentsQuery);
        const comments: ActivityItem[] = commentsSnapshot.docs.map(doc => {
            const data = doc.data() as CommentItem;
            // The path of a subcollection doc is 'properties/{propertyId}/comments/{commentId}'
            const propertyId = doc.ref.parent.parent?.id || '';
            return {
                type: 'new_comment',
                id: `comment-${doc.id}`,
                date: data.createdAt.toDate(),
                data: { ...data, id: doc.id, propertyId },
            };
        });

        // 2. Treat static properties as 'new property' activities
        const properties: ActivityItem[] = staticProperties.map(prop => ({
          type: 'new_property',
          id: `property-${prop.id}`,
          date: new Date(prop.createdAt),
          data: prop,
        }));

        // 3. Combine, sort, and set the final activity feed
        const combined = [...comments, ...properties];
        combined.sort((a, b) => b.date.getTime() - a.date.getTime());
        
        setActivity(combined);
      } catch (err: any) {
        console.error("Error fetching activity feed:", err);
        setError("No se pudo cargar la sección de comentarios. Por favor, inicia sesión para ver la actividad de la comunidad.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchActivities();
  }, [firestore]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const staticActivities = activity.filter(item => item.type === 'new_property');
  const commentActivities = activity.filter(item => item.type === 'new_comment');

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <MessageCircle className="h-4 w-4" />
          <AlertTitle>Error al Cargar Comentarios</AlertTitle>
          <AlertDescription className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
            {error} <AuthButton />
          </AlertDescription>
        </Alert>
      )}

      {!error && commentActivities.map(item => (
        <NewCommentCard key={item.id} comment={item.data as CommentItem} />
      ))}
      
      {staticActivities.map(item => (
         <NewPropertyCard key={item.id} property={item.data as Property} />
      ))}

      {!isLoading && activity.length === 0 && !error && (
         <p className="text-center text-muted-foreground py-20">Aún no hay actividad. ¡Sé el primero en comentar!</p>
      )}
    </div>
  );
}
