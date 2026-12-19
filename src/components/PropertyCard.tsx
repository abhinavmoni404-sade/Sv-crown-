import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buildPropertyWhatsAppMessage } from '../config/siteConfig';
import type { Property } from '../types/property';
import { formatArea, formatPropertyPrice } from '../utils/formatters';
import { PropertyImage } from './PropertyImage';
import { WhatsAppButton } from './WhatsAppButton';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const primaryImage = property.images[0] ?? '';
  const whatsAppMessage = buildPropertyWhatsAppMessage(property.title, property.id);

  return (
    <article className="group bg-white rounded-xl border border-[#102B50]/10 overflow-hidden flex flex-col h-full transition-colors duration-200 hover:border-[#C5A15D]/70">
      <Link
        to={`/property/${property.id}`}
        className="block relative aspect-[4/3] overflow-hidden bg-[#EAF2FA]"
        aria-label={`View details for ${property.title}`}
      >
        <PropertyImage
          src={primaryImage}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-6 flex flex-col flex-1 gap-4">
        {/* Clean unboxed metadata (no pill enclosures) */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526275]">
          <span className="font-medium text-[#102B50]">{property.category}</span>
          <span aria-hidden="true">·</span>
          <span>{property.transactionType === 'Buy' ? 'For Sale' : 'For Rent'}</span>
          {property.isSample && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#8B6B2E] font-medium">Sample Data</span>
            </>
          )}
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display text-2xl font-semibold text-[#102B50] leading-snug group-hover:text-[#091A30] transition-colors">
            <Link to={`/property/${property.id}`} className="focus-visible:outline-[#C5A15D] rounded-sm">
              {property.title}
            </Link>
          </h3>
          <p className="text-sm text-[#526275]">{property.location}</p>
        </div>

        {/* Key specifications separated by hairline */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#263445] pt-3 border-t border-[#EAF2FA] tabular-nums">
          <span>{formatArea(property.area)}</span>
          {typeof property.bedrooms === 'number' && (
            <>
              <span className="text-[#526275]" aria-hidden="true">·</span>
              <span>{property.bedrooms} Bedrooms</span>
            </>
          )}
          {typeof property.bathrooms === 'number' && (
            <>
              <span className="text-[#526275]" aria-hidden="true">·</span>
              <span>{property.bathrooms} Baths</span>
            </>
          )}
        </div>

        {/* Price and responsive actions */}
        <div className="mt-auto pt-3 space-y-3 border-t border-[#EAF2FA]">
          <p className="text-lg font-semibold text-[#102B50] tabular-nums whitespace-nowrap">
            {formatPropertyPrice(property.price, property.transactionType)}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/property/${property.id}`}
              className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#102B50]/15 bg-[#EAF2FA]/50 hover:bg-[#EAF2FA] text-xs font-medium text-[#102B50] transition-colors whitespace-nowrap"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              size="sm"
              message={whatsAppMessage}
              label="WhatsApp"
              ariaLabel={`Enquire on WhatsApp about ${property.title}`}
              className="flex-1"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
