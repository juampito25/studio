
'use client';

import { ActivityFeed } from '@/components/activity-feed';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Muro de Novedades</h1>
        <p className="text-center text-muted-foreground mt-2 mb-12">
          Descubre los últimos lugares añadidos y los comentarios más recientes de nuestra comunidad de exploradores.
        </p>
      </div>
      <div className="max-w-3xl mx-auto">
        <ActivityFeed />
      </div>
    </div>
  );
}
