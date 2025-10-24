import Link from 'next/link';
import { Send, Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { AuthButton } from '../auth-button';
import { Logo } from '../logo';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <Logo className="h-16 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-foreground/80 hover:text-foreground transition-colors">
            Inicio
          </Link>
          <Link href="/properties" className="text-foreground/80 hover:text-foreground transition-colors">
            Spots Ocultos
          </Link>
          <Link href="/properties" className="text-foreground/80 hover:text-foreground transition-colors">
            Experiencias
          </Link>
          <Link href="/blogs" className="text-foreground/80 hover:text-foreground transition-colors">
            Blog
          </Link>
           <Link href="https://www.instagram.com/stay_in_uruguay/" target='_blank' className="text-foreground/80 hover:text-foreground transition-colors">
            Instagram
          </Link>
          <Link href="/contacto" className="text-foreground/80 hover:text-foreground transition-colors">
            Contacto
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <div className='hidden sm:flex'>
             <Button asChild>
                <Link href="/submit-place">
                  <Send className="mr-2 h-4 w-4" />
                  Envía tu Lugar
                </Link>
              </Button>
          </div>
          <AuthButton />
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Abrir menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="grid gap-6 text-lg font-medium mt-12">
                   <Link href="/" className="text-foreground/80 hover:text-foreground transition-colors">
                    Inicio
                  </Link>
                   <Link href="/properties" className="text-foreground/80 hover:text-foreground transition-colors">
                    Spots Ocultos
                  </Link>
                  <Link href="/properties" className="text-foreground/80 hover:text-foreground transition-colors">
                    Experiencias
                  </Link>
                  <Link href="/blogs" className="text-foreground/80 hover:text-foreground transition-colors">
                    Blog
                  </Link>
                  <Link href="https://www.instagram.com/stay_in_uruguay/" target='_blank' className="text-foreground/80 hover:text-foreground transition-colors">
                    Instagram
                  </Link>
                  <Link href="/contacto" className="text-foreground/80 hover:text-foreground transition-colors">
                    Contacto
                  </Link>
                   <Link href="/submit-place" className="text-foreground/80 hover:text-foreground transition-colors">
                    Envía tu Lugar
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
