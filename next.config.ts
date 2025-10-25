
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
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'viajesoceanic.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.turismodeestrellas.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lens.usercontent.google.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'live.staticflickr.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'searched-images.s3.us-west-2.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'vui.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.traveler.es',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.portaldelcabo.com.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.istockphoto.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'mediaim.expedia.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.trvl-media.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.teledoce.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'saltograndeextra.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.eltelegrafo.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.gub.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'castillomorato.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'matiasvillegas.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.xn--lamaana-7za.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ciudadmalvin.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.valledellunarejo.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.rivera.gub.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.indra.org.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'preview.redd.it',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'dynamic-media-cdn.tripadvisor.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'senderismoparatodos.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'adventureuruguay.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's1.wklcdn.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's2.wklcdn.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's0.wklcdn.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'determoymate.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '5abe975d04.clvaw-cdnwnd.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'static.wixstatic.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'uuee.ejercito.mil.uy',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'losjunys.wordpress.com',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'cdn1.infocasas.com.uy',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'statics.guiaturista.com.uy',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'www.globalnationalparks.com',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'uruguaytravel.org',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'www.guiadesurfing.com',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'stonek.com',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'quebradadeloscuervos.com.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '7maravillas.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.ambiente.gub.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'uruguaysothebysrealty.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.infoturismo19.com.uy',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'imagenes.montevideo.com.uy',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
