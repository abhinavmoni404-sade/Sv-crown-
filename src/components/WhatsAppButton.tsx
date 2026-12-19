import {
  buildWhatsAppUrl,
  GENERAL_WHATSAPP_MESSAGE,
  isWhatsAppPlaceholder,
} from '../config/siteConfig';

interface WhatsAppIconProps {
  className?: string;
}

/**
 * Recognizable WhatsApp brand icon (speech bubble with handset).
 */
export function WhatsAppIcon({ className = 'w-4 h-4' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26C2.17 6.46 6.61 2.02 12.06 2.02c2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'outline-light' | 'floating';
  size?: 'sm' | 'md';
  className?: string;
  ariaLabel?: string;
}

export function WhatsAppButton({
  message = GENERAL_WHATSAPP_MESSAGE,
  label = 'WhatsApp Enquiry',
  variant = 'primary',
  size = 'md',
  className = '',
  ariaLabel,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);
  const titleText = isWhatsAppPlaceholder
    ? 'Configure verified business WhatsApp number in src/config/siteConfig.ts'
    : 'Start a WhatsApp conversation with SV Crowns Real Estate (+91 9872021518)';

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={titleText}
        aria-label={ariaLabel ?? 'Contact SV Crowns Real Estate on WhatsApp (+91 9872021518)'}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center gap-2.5 min-w-[52px] min-h-[52px] px-3.5 sm:px-5 py-3 rounded-full bg-[#1F8E47] hover:bg-[#19783B] text-white shadow-lg shadow-[#091A30]/25 transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap ${className}`}
      >
        <WhatsAppIcon className="w-6 h-6 text-white shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
      </a>
    );
  }

  const sizeStyles =
    size === 'sm' ? 'px-3 py-2 text-xs gap-1.5 min-h-[38px]' : 'px-5 py-2.5 text-sm gap-2 min-h-[42px]';

  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  const styles =
    variant === 'primary'
      ? 'bg-[#1F8E47] hover:bg-[#19783B] text-white border border-[#1F8E47]'
      : variant === 'secondary'
      ? 'bg-[#EAF2FA] hover:bg-[#dce8f5] text-[#102B50] border border-[#102B50]/15'
      : 'bg-transparent hover:bg-white/10 text-white border border-white/30';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={titleText}
      aria-label={ariaLabel ?? label}
      className={`inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${sizeStyles} ${styles} ${className}`}
    >
      <WhatsAppIcon
        className={`${iconSize} shrink-0 ${
          variant === 'secondary' ? 'text-[#1F8E47]' : 'text-white'
        }`}
      />
      <span>{label}</span>
    </a>
  );
}
