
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
      { protocol: 'https', hostname: '*.googleusercontent.com' },
      { protocol: 'https', hostname: '*.imgur.com' },
      { protocol: 'https', hostname: 's3.amazonaws.com' },
      { protocol: 'https', hostname: '*.com' },
      { protocol: 'https', hostname: '*.uy' },
      { protocol: 'https', hostname: '*.org' },
      { protocol: 'https', hostname: '*.net' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https-cs-s', hostname: 'blogger.googleusercontent.com'}
    ],
  },
};

export default nextConfig;
