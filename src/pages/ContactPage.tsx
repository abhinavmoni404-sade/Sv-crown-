import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton, WhatsAppIcon } from '../components/WhatsAppButton';
import {
  buildWhatsAppUrl,
  GENERAL_WHATSAPP_MESSAGE,
  siteConfig,
} from '../config/siteConfig';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultSubject = searchParams.get('subject') ?? '';

  return (
    <>
      <SeoHead
        title="Contact Us – SV Crowns Real Estate, Patiala"
        description="Contact SV Crowns Real Estate in Patiala, Punjab for residential, commercial, and land property enquiries. Reach us via our enquiry form or WhatsApp."
        canonicalPath="/contact"
      />

      <section className="bg-[#102B50] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#C5A15D] tracking-wide">
            Get in Touch · {siteConfig.location}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            Contact SV Crowns Real Estate
          </h1>
          <p className="text-sm sm:text-base text-[#EAF2FA]/85 max-w-2xl leading-relaxed">
            Reach out for buying, selling, or rental enquiries across Patiala, Punjab.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-semibold text-[#102B50]">
                {siteConfig.businessName}
              </h2>
              <p className="text-sm text-[#526275] leading-relaxed">
                Reach us directly by phone or WhatsApp for prompt property assistance in Patiala.
                Remaining office address and email placeholders can be updated in{' '}
                <span className="font-mono text-xs text-[#102B50]">src/config/siteConfig.ts</span>.
              </p>
            </div>

            <dl className="space-y-5 divide-y divide-[#EAF2FA]">
              <div className="pt-4 first:pt-0 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C5A15D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#102B50] mb-0.5">Location</dt>
                  <dd className="text-sm text-[#263445]">{siteConfig.officeAddress}</dd>
                </div>
              </div>

              <div className="pt-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#C5A15D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#102B50] mb-0.5">Phone</dt>
                  <dd className="text-sm text-[#263445]">
                    <a
                      href={siteConfig.phoneHref}
                      className="font-medium text-[#102B50] hover:text-[#A68443] transition-colors tabular-nums"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="pt-5 flex items-start gap-3.5">
                <WhatsAppIcon className="w-5 h-5 text-[#1F8E47] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-[#102B50] mb-0.5">WhatsApp</dt>
                  <dd className="text-sm text-[#263445]">
                    <a
                      href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#102B50] hover:text-[#A68443] transition-colors tabular-nums"
                    >
                      {siteConfig.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="pt-5 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#C5A15D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#102B50] mb-0.5">Email</dt>
                  <dd className="text-sm text-[#263445] break-all">{siteConfig.email}</dd>
                </div>
              </div>

              <div className="pt-5 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#C5A15D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#102B50] mb-0.5">Office Hours</dt>
                  <dd className="text-sm text-[#263445]">{siteConfig.officeHours}</dd>
                </div>
              </div>
            </dl>

            <div className="pt-2">
              <WhatsAppButton label="Start WhatsApp Chat" className="w-full sm:w-auto" />
            </div>
          </aside>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#102B50]/12 p-6 sm:p-8 space-y-6">
            <div className="space-y-1 pb-4 border-b border-[#EAF2FA]">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#102B50]">
                Send an Enquiry
              </h2>
              <p className="text-sm text-[#526275]">
                Complete the form below to prepare your message for SV Crowns Real Estate.
              </p>
            </div>
            <ContactForm defaultSubject={defaultSubject} />
          </div>
        </div>

        {/* Google Maps Embed Placeholder */}
        <section aria-label="Office location map" className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#102B50]">
              Office Location Map
            </h2>
            <p className="text-sm text-[#526275]">
              Serving Patiala, Punjab, India.
            </p>
          </div>

          {siteConfig.googleMapsEmbedUrl ? (
            <div className="w-full h-[380px] rounded-xl overflow-hidden border border-[#102B50]/12 bg-[#EAF2FA]">
              <iframe
                title="SV Crowns Real Estate Patiala location map"
                src={siteConfig.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="w-full min-h-[280px] rounded-xl border border-dashed border-[#102B50]/25 bg-[#EAF2FA]/45 flex flex-col items-center justify-center p-8 text-center space-y-3">
              <MapPin className="w-8 h-8 text-[#102B50]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-[#102B50]">
                Google Maps Embed Placeholder
              </h3>
              <p className="text-sm text-[#526275] max-w-md leading-relaxed">
                Patiala, Punjab, India. Once your verified office address is confirmed, paste the
                Google Maps embed URL into{' '}
                <span className="font-mono text-xs text-[#102B50]">googleMapsEmbedUrl</span> in{' '}
                <span className="font-mono text-xs text-[#102B50]">src/config/siteConfig.ts</span>{' '}
                to display an interactive map here.
              </p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
