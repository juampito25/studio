import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { Button } from '../ui/button';

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <Building2 className="h-7 w-7 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground">Stay Uruguay</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/properties" className="text-foreground/80 hover:text-foreground transition-colors">
            Todas las Propiedades
          </Link>
          <Link href="/#featured" className="text-foreground/80 hover:text-foreground transition-colors">
            Destacadas
          </Link>
          <Link href="/#about" className="text-foreground/80 hover:text-foreground transition-colors">
            Nosotros
          </Link>
        </nav>
        <Button asChild className='hidden md:flex'>
          <Link href="/properties">Reservar Ahora</Link>
        </Button>
      </div>
    </header>
  );
}
