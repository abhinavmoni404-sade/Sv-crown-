import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

/**
 * Resilient image container implementing fallback styling if an image fails to load.
 */
export function PropertyImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
}: PropertyImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#102B50] to-[#091A30] flex flex-col items-center justify-center gap-2 px-6 text-center text-[#EAF2FA]/80"
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-[#C5A15D]" aria-hidden="true" />
        <span className="text-xs font-medium leading-snug max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
