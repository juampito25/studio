import Link from 'next/link';
import { Building2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary mt-auto py-8">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold text-foreground">Stay Uruguay</span>
        </div>
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Stay Uruguay. Todos los derechos reservados.</p>
        <nav className="flex gap-4 text-sm">
          <Link href="/politica-de-privacidad" className="text-muted-foreground hover:text-foreground transition-colors">Política de Privacidad</Link>
          <Link href="/terminos-de-servicio" className="text-muted-foreground hover:text-foreground transition-colors">Términos de Servicio</Link>
          <Link href="https://www.instagram.com/stay_in_uruguay/" target='_blank' className="text-muted-foreground hover:text-foreground transition-colors">Instagram</Link>
        </nav>
      </div>
    </footer>
  );
}
