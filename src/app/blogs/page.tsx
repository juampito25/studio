'use client';

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collectionGroup, query, orderBy, limit } from 'firebase/firestore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, MessageCircle, Camera } from 'lucide-react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

export default function BlogPage() {
  const firestore = useFirestore();

  const commentsQuery = useMemoFirebase(
    () => firestore ? query(collectionGroup(firestore, 'comments'), orderBy('createdAt', 'desc'), limit(10)) : null,
    [firestore]
  );
  const { data: comments, isLoading: isLoadingComments } = useCollection(commentsQuery);

  const photosQuery = useMemoFirebase(
    () => firestore ? query(collectionGroup(firestore, 'userPhotos'), orderBy('uploadDate', 'desc'), limit(10)) : null,
    [firestore]
  );
  const { data: userPhotos, isLoading: isLoadingPhotos } = useCollection(photosQuery);

  const combinedFeed = useMemoFirebase(() => {
    if (!comments || !userPhotos) return null;

    const typedComments = comments.map(c => ({ ...c, type: 'comment', date: c.createdAt?.toDate() }));
    const typedPhotos = userPhotos.map(p => ({ ...p, type: 'photo', date: p.uploadDate?.toDate() }));

    return [...typedComments, ...typedPhotos]
      .filter(item => item.date)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [comments, userPhotos]);

  const isLoading = isLoadingComments || isLoadingPhotos;

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-3xl md:text-4xl font-bold text-center">Actividad de la Comunidad</h1>
        <p className="text-center text-muted-foreground mt-2 mb-12">
          Descubre los últimos comentarios, fotos y experiencias compartidas por nuestros exploradores.
        </p>

        {isLoading && (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        )}

        {!isLoading && combinedFeed && combinedFeed.length > 0 && (
          <div className="space-y-8">
            {combinedFeed.map((item) => (
              <Card key={`${item.type}-${item.id}`} className="overflow-hidden">
                <CardHeader className="flex-row gap-4 items-center bg-muted/50 p-4 border-b">
                  <Avatar>
                    <AvatarImage src={item.userPhotoURL} />
                    <AvatarFallback>{item.userName?.charAt(0) ?? 'U'}</AvatarFallback>
                  </Avatar>
                  <div className="flex-grow">
                    <p className="font-semibold">{item.userName}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.date ? formatDistanceToNow(item.date, { addSuffix: true, locale: es }) : ''}
                    </p>
                  </div>
                   {item.type === 'comment' ? (
                      <MessageCircle className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <Camera className="h-5 w-5 text-muted-foreground" />
                    )}
                </CardHeader>
                <CardContent className="p-4">
                  {item.type === 'comment' ? (
                    <p className="text-foreground/90">{item.text}</p>
                  ) : (
                    <div>
                      {item.description && <p className="mb-4 italic">"{item.description}"</p>}
                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image src={item.imageUrl} alt={item.description || 'Foto de usuario'} layout="fill" objectFit="cover" />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        
        {!isLoading && (!combinedFeed || combinedFeed.length === 0) && (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-semibold">Aún no hay actividad</h3>
                <p className="text-muted-foreground mt-2">¡Sé el primero en dejar un comentario o subir una foto en algún lugar!</p>
            </div>
        )}
      </div>
    </div>
  );
}
