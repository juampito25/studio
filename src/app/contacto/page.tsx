
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Instagram } from 'lucide-react';
import Link from 'next/link';

export default function ContactoPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Ponte en Contacto</h1>
        <p className="text-muted-foreground mt-4 text-lg">
          ¿Tienes preguntas, sugerencias o quieres colaborar? ¡Nos encantaría saber de ti!
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Correo Electrónico</CardTitle>
            <CardDescription>Para consultas generales, colaboraciones o soporte, envíanos un correo.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href="mailto:stayinuruguay@gmail.com">Enviar un Correo</a>
            </Button>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center mb-4">
              <Instagram className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Instagram</CardTitle>
            <CardDescription>Síguenos, inspírate y envíanos un mensaje directo. ¡Estamos activos en redes!</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="https://www.instagram.com/stay_in_uruguay/" target="_blank">Ir a Instagram</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
