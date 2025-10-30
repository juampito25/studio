'use client';

import { useState } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, MessageCircle, Camera } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AuthButton } from './auth-button';

interface UserGeneratedContentProps {
  propertyId: string;
}

export function UserGeneratedContent({ propertyId }: UserGeneratedContentProps) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const commentsRef = useMemoFirebase(
    () => firestore ? collection(firestore, 'properties', propertyId, 'comments') : null,
    [firestore, propertyId]
  );
  const { data: comments, isLoading: isLoadingComments } = useCollection(commentsRef);

  const photosRef = useMemoFirebase(
    () => firestore ? collection(firestore, 'properties', propertyId, 'userPhotos') : null,
    [firestore, propertyId]
  );
  const { data: userPhotos, isLoading: isLoadingPhotos } = useCollection(photosRef);

  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoDescription, setPhotoDescription] = useState('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  const handleCommentSubmit = async () => {
    if (!commentText.trim() || !user || !firestore) return;

    setIsSubmittingComment(true);
    
    const newComment = {
      userId: user.uid,
      userName: user.displayName || user.email,
      userPhotoURL: user.photoURL,
      text: commentText,
      createdAt: serverTimestamp(),
    };

    try {
      const commentsCollection = collection(firestore, 'properties', propertyId, 'comments');
      addDocumentNonBlocking(commentsCollection, newComment);
      setCommentText('');
      toast({
        title: '¡Comentario agregado!',
        description: 'Gracias por compartir tu opinión.',
      });
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handlePhotoUpload = async () => {
    if (!photoFile || !user || !firestore) return;

    setIsUploadingPhoto(true);

    // In a real app, you would upload the file to Firebase Storage
    // and then save the URL in Firestore. For now, we'll simulate this.
    await new Promise(resolve => setTimeout(resolve, 1500));
    const imageUrl = URL.createObjectURL(photoFile);


    const newUserPhoto = {
      userId: user.uid,
      userName: user.displayName || user.email,
      userPhotoURL: user.photoURL,
      imageUrl: imageUrl, // WARNING: This is a temporary local URL
      description: photoDescription,
      uploadDate: serverTimestamp(),
    };

    try {
      const photosCollection = collection(firestore, 'properties', propertyId, 'userPhotos');
      addDocumentNonBlocking(photosCollection, newUserPhoto);
      setPhotoFile(null);
      setPhotoDescription('');
      toast({
        title: '¡Foto subida!',
        description: 'Tu foto se ha agregado a la galería del lugar.',
      });
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const renderContent = () => {
    if (isUserLoading) {
      return <Loader2 className="mx-auto my-8 h-8 w-8 animate-spin text-primary" />;
    }

    if (!user) {
      return (
        <Alert>
          <MessageCircle className="h-4 w-4" />
          <AlertTitle>¡Únete a la conversación!</AlertTitle>
          <AlertDescription className="flex items-center gap-2">
            Inicia sesión para dejar un comentario o subir una foto. <AuthButton />
          </AlertDescription>
        </Alert>
      );
    }

    return (
      <div className="grid md:grid-cols-2 gap-8">
        {/* Comment Form */}
        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold">Deja tu comentario</h3>
          <Textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="¿Qué te pareció este lugar?"
            rows={4}
          />
          <Button onClick={handleCommentSubmit} disabled={isSubmittingComment || !commentText.trim()}>
            {isSubmittingComment && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Enviar Comentario
          </Button>
        </div>

        {/* Photo Upload Form */}
        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold">Comparte tu experiencia en fotos</h3>
          <div className="relative border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-primary transition-colors">
            <Camera className="mx-auto h-10 w-10 text-muted-foreground mb-2" />
            <span className="text-sm text-muted-foreground">Arrastra una foto o haz clic para seleccionar</span>
            <Input 
              type="file" 
              accept="image/*" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={(e) => setPhotoFile(e.target.files ? e.target.files[0] : null)}
            />
          </div>
          {photoFile && <p className="text-sm text-muted-foreground">Archivo seleccionado: {photoFile.name}</p>}
          <Input
            value={photoDescription}
            onChange={(e) => setPhotoDescription(e.target.value)}
            placeholder="Añade una breve descripción (opcional)"
          />
          <Button onClick={handlePhotoUpload} disabled={isUploadingPhoto || !photoFile}>
            {isUploadingPhoto && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Subir Foto
          </Button>
        </div>
      </div>
    );
  };

  return (
    <section id="community">
      <h2 className="font-headline text-3xl font-bold mb-8 text-center">Comunidad</h2>
      
      {renderContent()}

      <div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-8">
        {/* Comments List */}
        <div>
          <h3 className="font-headline text-xl font-bold mb-6">Comentarios Recientes</h3>
          {isLoadingComments ? (
            <Loader2 className="mx-auto my-8 h-8 w-8 animate-spin text-primary" />
          ) : comments && comments.length > 0 ? (
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={comment.userPhotoURL} />
                    <AvatarFallback>{comment.userName?.charAt(0) ?? 'U'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{comment.userName}</p>
                    <p className="text-sm text-foreground/80">{comment.text}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">Sé el primero en dejar un comentario.</p>
          )}
        </div>
        
        {/* User Photos Gallery */}
        <div>
          <h3 className="font-headline text-xl font-bold mb-6">Galería de Viajeros</h3>
          {isLoadingPhotos ? (
             <Loader2 className="mx-auto my-8 h-8 w-8 animate-spin text-primary" />
          ) : userPhotos && userPhotos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {userPhotos.map((photo) => (
                <div key={photo.id} className="relative aspect-square rounded-lg overflow-hidden group">
                  <Image src={photo.imageUrl} alt={photo.description || 'Foto de usuario'} fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-end">
                    <p className="text-white text-xs font-semibold line-clamp-2">{photo.description}</p>
                    <p className="text-white/80 text-xs">por {photo.userName}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">Aún no hay fotos de viajeros. ¡Sube la tuya!</p>
          )}
        </div>
      </div>
    </section>
  );
}
