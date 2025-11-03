import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { FirebaseClientProvider } from '@/firebase';
import { playfairDisplay, ptSans } from './fonts';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  metadataBase: new URL('https://stayinuruguay.site'),
  title: 'Stay Uruguay - Lugares Secretos y Turismo Alternativo',
  description: 'Descubre los tesoros ocultos de Uruguay. Una guía para exploradores que buscan turismo alternativo y experiencias auténticas más allá de lo convencional.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={cn("scroll-smooth", playfairDisplay.variable, ptSans.variable)}>
      <head />
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
