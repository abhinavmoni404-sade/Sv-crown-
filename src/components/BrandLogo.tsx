interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * SV Crowns Real Estate wordmark with a refined architectural crown emblem.
 * Kept single-line and compact for Top Bar Contract compliance.
 */
export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const primaryText = variant === 'light' ? 'text-white' : 'text-[#102B50]';
  const strokeColor = variant === 'light' ? '#C5A15D' : '#102B50';
  const accentColor = '#C5A15D';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="24"
        viewBox="0 0 28 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimalist crown-inspired architectural crest */}
        <path
          d="M3 17.5L5.2 6.5L10.5 11.5L14 4L17.5 11.5L22.8 6.5L25 17.5H3Z"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="3" y1="20.5" x2="25" y2="20.5" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="14" cy="3" r="1.4" fill={accentColor} />
        <circle cx="4.8" cy="5.2" r="1.1" fill={accentColor} />
        <circle cx="23.2" cy="5.2" r="1.1" fill={accentColor} />
      </svg>
      <span className={`font-display text-[1.28rem] sm:text-[1.42rem] font-semibold tracking-tight leading-none ${primaryText}`}>
        SV Crowns <span className={variant === 'light' ? 'text-[#EAF2FA]' : 'text-[#263445]'}>Real Estate</span>
      </span>
    </span>
  );
}
