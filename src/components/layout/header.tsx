import Link from 'next/link';
import { Building2, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { AuthButton } from '../auth-button';

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <Building2 className="h-7 w-7 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground">STAY in URUGUAY</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-foreground/80 hover:text-foreground transition-colors">
            Inicio
          </Link>
          <Link href="/properties" className="text-foreground/80 hover:text-foreground transition-colors">
            Lugares
          </Link>
          <Link href="/#featured" className="text-foreground/80 hover:text-foreground transition-colors">
            Destacados
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild>
            <Link href="/submit-place">
              <Send className="mr-2 h-4 w-4" />
              Envía tu Lugar
            </Link>
          </Button>
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
