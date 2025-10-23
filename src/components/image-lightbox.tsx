'use client';

import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import Image from 'next/image';

interface ImageLightboxProps {
  imageUrl: string;
  alt?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageLightbox({ imageUrl, alt = 'Imagen ampliada', isOpen, onClose }: ImageLightboxProps) {
  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0 border-0 max-w-4xl bg-transparent">
        <DialogTitle className="sr-only">Imagen Ampliada</DialogTitle>
        <DialogDescription className="sr-only">{alt}</DialogDescription>
        <div className="relative aspect-video">
          <Image
            src={imageUrl}
            alt={alt}
            fill
            className="object-contain"
            sizes="100vw"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
