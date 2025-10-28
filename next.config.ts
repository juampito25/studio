
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 's3.amazonaws.com' },
      { protocol: 'https', hostname: 'viajesoceanic.com' },
      { protocol: 'https', hostname: 'www.turismodeestrellas.com' },
      { protocol: 'https', hostname: 'media.traveler.es' },
      { protocol: 'https', hostname: 'www.portaldelcabo.com.uy' },
      { protocol: 'https', hostname: 'media.istockphoto.com' },
      { protocol: 'https', hostname: 'mediaim.expedia.com' },
      { protocol: 'https', hostname: 'images.trvl-media.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'www.teledoce.com' },
      { protocol: 'https', hostname: 'encrypted-tbn0.gstatic.com' },
      { protocol: 'https', hostname: 'saltograndeextra.com' },
      { protocol: 'https', hostname: 'www.eltelegrafo.com' },
      { protocol: 'https', hostname: '*.gub.uy' },
      { protocol: 'https', hostname: 'castillomorato.com' },
      { protocol: 'https', hostname: 'matiasvillegas.com' },
      { protocol: 'https', hostname: 'www.xn--lamaana-7za.uy' },
      { protocol: 'https', hostname: 'ciudadmalvin.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'www.valledellunarejo.uy' },
      { protocol: 'https', hostname: '*.rivera.gub.uy' },
      { protocol: 'https', hostname: 'www.indra.org.uy' },
      { protocol: 'https', hostname: 'preview.redd.it' },
      { protocol: 'https', hostname: 'dynamic-media-cdn.tripadvisor.com' },
      { protocol: 'https', hostname: 'senderismoparatodos.uy' },
      { protocol: 'https', hostname: 'adventureuruguay.com' },
      { protocol: 'https', hostname: '*.wklcdn.com' },
      { protocol: 'https', hostname: 'determoymate.com' },
      { protocol: 'https', hostname: '*.clvaw-cdnwnd.com' },
      { protocol: 'https', hostname: 'static.wixstatic.com' },
      { protocol: 'https', hostname: 'pbs.twimg.com' },
      { protocol: 'https', hostname: 'uuee.ejercito.mil.uy' },
      { protocol: 'https', hostname: 'losjunys.wordpress.com' },
      { protocol: 'https', hostname: 'cdn1.infocasas.com.uy' },
      { protocol: 'https', hostname: 'statics.guiaturista.com.uy' },
      { protocol: 'https', hostname: 'www.globalnationalparks.com' },
      { protocol: 'https"hostname":"www.guiadesurfing.com"},'
      { protocol: 'https', hostname: 'www.stonek.com' },
      { protocol: 'https', hostname: 'quebradadeloscuervos.com.uy' },
      { protocol: 'https', hostname: '7maravillas.uy' },
      { protocol: 'https', hostname: 'uruguaysothebysrealty.com' },
      { protocol: 'https', hostname: 'www.infoturismo19.com.uy' },
      { protocol: 'https', hostname: 'imagenes.montevideo.com.uy' },
      { protocol: 'https', hostname: 'lavalleja.uy' },
      { protocol: 'https', hostname: 'www.elpandelospobres.com' },
      { protocol: 'https', hostname: 'iglesiacatolica.org.uy' },
      { protocol: 'https', hostname: 'i.imgur.com' },
      { protocol: 'https', hostname: 'tresalavuelta.wordpress.com' },
      { protocol: 'https', hostname: 'blogger.googleusercontent.com' },
      { protocol: 'https', hostname: 'www.descubriendouruguay.com' },
      { protocol: 'https', hostname: 'media-cdn.tripadvisor.com' },
      { protocol: 'https', hostname: 'i.imgur.com' }
    ]
  }
};

export default nextConfig;
