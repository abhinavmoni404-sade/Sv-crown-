import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bath, BedDouble, Check, Info, MapPin, Maximize2 } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyGallery } from '../components/PropertyGallery';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { buildPropertyWhatsAppMessage } from '../config/siteConfig';
import { getPropertyById, getRelatedProperties } from '../data/properties';
import { formatArea, formatPropertyPrice } from '../utils/formatters';

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const property = id ? getPropertyById(id) : undefined;

  if (!property) {
    return (
      <>
        <SeoHead
          title="Property Not Found – SV Crowns Real Estate"
          description="The requested property reference could not be found. Browse available property listings in Patiala."
        />
        <section className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50]">
            Property Listing Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
            The listing you are looking for may have been removed or the reference ID may be
            incorrect.
          </p>
          <div className="pt-2">
            <Link
              to="/buy"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102B50] hover:bg-[#091A30] text-white text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Properties</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const related = getRelatedProperties(property, 3);
  const whatsAppMsg = buildPropertyWhatsAppMessage(property.title, property.id);

  return (
    <>
      <SeoHead
        title={`${property.title} – SV Crowns Real Estate`}
        description={`${property.category} in ${property.location}. ${formatArea(property.area)} — ${formatPropertyPrice(property.price, property.transactionType)}. Enquire with SV Crowns Real Estate.`}
        canonicalPath={`/property/${property.id}`}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-12">
        {/* Back link */}
        <div>
          <Link
            to="/buy"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#526275] hover:text-[#102B50] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Property Listings</span>
          </Link>
        </div>

        {property.isSample && (
          <div className="p-4 rounded-xl bg-[#EAF2FA]/70 border border-[#102B50]/10 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#263445] leading-relaxed">
              <strong className="font-semibold text-[#102B50]">Sample Listing Preview:</strong>{' '}
              This property record (ID: {property.id}) uses illustrative placeholder details and is
              not an active verified offering. Contact us for verified properties currently
              available in Patiala.
            </p>
          </div>
        )}

        {/* Main Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <PropertyGallery images={property.images} title={property.title} />

            {/* Description */}
            <section className="space-y-4 pt-4 border-t border-[#EAF2FA]">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#102B50]">
                Property Overview
              </h2>
              <p className="text-sm sm:text-base text-[#263445] leading-relaxed">
                {property.description}
              </p>
            </section>

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <section className="space-y-4 pt-4 border-t border-[#EAF2FA]">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#102B50]">
                  Amenities &amp; Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2.5 text-sm text-[#263445] py-2 border-b border-[#EAF2FA]"
                    >
                      <Check className="w-4 h-4 text-[#C5A15D] shrink-0" aria-hidden="true" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sticky Summary & Enquiry Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-xl border border-[#102B50]/12 bg-white p-6 sm:p-8 space-y-6">
              {/* Unboxed metadata header */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526275]">
                  <span className="font-medium text-[#102B50]">{property.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.transactionType === 'Buy' ? 'For Sale' : 'For Rent'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8B6B2E] font-medium">{property.status}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50] leading-tight">
                  {property.title}
                </h1>

                <p className="inline-flex items-center gap-1.5 text-sm text-[#526275]">
                  <MapPin className="w-4 h-4 text-[#C5A15D] shrink-0" aria-hidden="true" />
                  <span>{property.location}</span>
                </p>
              </div>

              <div className="pt-5 border-t border-[#EAF2FA]">
                <p className="text-xs text-[#526275] mb-1">
                  {property.isSample ? 'Illustrative Price (Demo)' : 'Price'}
                </p>
                <p className="text-3xl font-semibold text-[#102B50] tabular-nums">
                  {formatPropertyPrice(property.price, property.transactionType)}
                </p>
              </div>

              {/* Specifications grid (shows only available fields) */}
              <dl className="grid grid-cols-2 gap-4 pt-5 border-t border-[#EAF2FA]">
                <div className="space-y-1">
                  <dt className="inline-flex items-center gap-1.5 text-xs text-[#526275]">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Area</span>
                  </dt>
                  <dd className="text-sm font-semibold text-[#102B50] tabular-nums">
                    {formatArea(property.area)}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs text-[#526275]">Property ID</dt>
                  <dd className="text-sm font-semibold text-[#102B50] tabular-nums">
                    {property.id}
                  </dd>
                </div>

                {typeof property.bedrooms === 'number' && (
                  <div className="space-y-1">
                    <dt className="inline-flex items-center gap-1.5 text-xs text-[#526275]">
                      <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bedrooms</span>
                    </dt>
                    <dd className="text-sm font-semibold text-[#102B50] tabular-nums">
                      {property.bedrooms}
                    </dd>
                  </div>
                )}

                {typeof property.bathrooms === 'number' && (
                  <div className="space-y-1">
                    <dt className="inline-flex items-center gap-1.5 text-xs text-[#526275]">
                      <Bath className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bathrooms</span>
                    </dt>
                    <dd className="text-sm font-semibold text-[#102B50] tabular-nums">
                      {property.bathrooms}
                    </dd>
                  </div>
                )}
              </dl>

              {/* CTAs */}
              <div className="pt-5 border-t border-[#EAF2FA] space-y-3">
                <WhatsAppButton
                  message={whatsAppMsg}
                  label="WhatsApp Enquiry"
                  className="w-full py-3"
                />
                <Link
                  to={`/contact?subject=${encodeURIComponent(`${property.title} (${property.id})`)}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#102B50]/20 bg-[#EAF2FA]/50 hover:bg-[#EAF2FA] text-[#102B50] text-sm font-medium transition-colors"
                >
                  Contact Agency About This Property
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Properties */}
        <section className="pt-12 border-t border-[#EAF2FA] space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#A68443] tracking-wide">
                Continue Exploring
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#102B50]">
                Related Properties
              </h2>
            </div>
            <Link
              to="/buy"
              className="text-sm font-medium text-[#102B50] hover:text-[#A68443] transition-colors whitespace-nowrap"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
