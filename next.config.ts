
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
      { protocol: 'https', hostname: '*.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: '*.amazonaws.com' },
      { protocol: 'https', hostname: '*.com' },
      { protocol: 'https', hostname: '*.org' },
      { protocol: 'https', hostname: '*.uy' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: '*.wikimedia.org' },
      { protocol: 'https', hostname: '*.wklcdn.com' },
      { protocol: 'https', hostname: '*.clvaw-cdnwnd.com' },
      { protocol: 'https', hostname: 'static.wixstatic.com' },
      { protocol: 'https', hostname: 'pbs.twimg.com' },
      { protocol: 'https', hostname: 'uuee.ejercito.mil.uy' },
      { protocol: 'https', hostname: '*.wordpress.com' },
      { protocol: 'https', hostname: 'i.imgur.com' }
    ]
  }
};

export default nextConfig;
