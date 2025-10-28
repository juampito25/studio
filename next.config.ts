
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
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: '*.googleusercontent.com' },
      { protocol: 'https', hostname: '*.imgur.com' },
      { protocol: 'https', hostname: 's3.amazonaws.com' },
      { protocol: 'https', hostname: 'viajesoceanic.com' },
      { protocol: 'https', hostname: 'www.turismodeestrellas.com' },
      { protocol: 'https', hostname: 'media.traveler.es' },
      { protocol: 'https', hostname: '*.com.uy' },
      { protocol: 'https', hostname: 'media.istockphoto.com' },
      { protocol: 'https', hostname: '*.trvl-media.com' },
      { protocol: 'https', hostname: '*.gub.uy' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: '*.mil.uy' },
      { protocol: 'https', hostname: '*.org.uy' },
      { protocol: 'https', hostname: 'preview.redd.it' },
      { protocol: 'https', hostname: '*.tripadvisor.com' },
      { protocol: 'https', hostname: 'senderismoparatodos.uy' },
      { protocol: 'https', hostname: 'adventureuruguay.com' },
      { protocol: 'https', hostname: '*.wklcdn.com' },
      { protocol: 'https', hostname: 'determoymate.com' },
      { protocol: 'https', hostname: '*.clvaw-cdnwnd.com' },
      { protocol: 'https', hostname: 'static.wixstatic.com' },
      { protocol: 'https', hostname: 'pbs.twimg.com' },
      { protocol: 'https', hostname: '*.wordpress.com' },
      { protocol: 'https', hostname: 'www.globalnationalparks.com' },
      { protocol: 'https', hostname: 'uruguaytravel.org' },
      { protocol: 'https', hostname: 'www.stonek.com' },
      { protocol: 'https', hostname: '7maravillas.uy' },
      { protocol: 'https', hostname: 'encrypted-tbn0.gstatic.com' },
    ],
  },
};

export default nextConfig;
