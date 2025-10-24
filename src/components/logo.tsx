import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = React.HTMLAttributes<HTMLDivElement>;

export function Logo({ className, ...props }: LogoProps) {
  return (
    <div className={cn("relative", className)} {...props}>
      <Image
        src="https://i.imgur.com/4dCYj9A.png"
        alt="Stay in Uruguay Logo"
        fill
        className="object-contain"
        sizes="(max-width: 768px) 100vw, 50vw"
        priority
      />
    </div>
  );
}
