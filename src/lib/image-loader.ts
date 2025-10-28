
'use client'
 
interface ImageLoaderProps {
  src: string
  width: number
  quality?: number
}

export default function customImageLoader({ src, width, quality }: ImageLoaderProps): string {
  // This loader simply returns the original src.
  // This is used to bypass the 50 remotePatterns limit in next.config.js.
  // Be careful to only use trusted image sources.
  return `${src}?w=${width}&q=${quality || 75}`
}
