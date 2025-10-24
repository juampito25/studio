import Link from 'next/link';
import { Logo } from '../logo';
import { Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary mt-auto py-8">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Logo className="h-12 w-auto" />
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/contacto" className="text-muted-foreground hover:text-foreground transition-colors">Contacto</Link>
          <Link href="/politica-de-privacidad" className="text-muted-foreground hover:text-foreground transition-colors">Política de Privacidad</Link>
          <Link href="/terminos-de-servicio" className="text-muted-foreground hover:text-foreground transition-colors">Términos de Servicio</Link>
        </nav>
        <div className="flex items-center gap-4">
            <Link href="https://www.instagram.com/stay_in_uruguay/" target='_blank' aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="h-6 w-6" />
            </Link>
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Stay Uruguay.</p>
        </div>
      </div>
    </footer>
  );
}
