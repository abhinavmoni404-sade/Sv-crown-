import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  buildWhatsAppUrl,
  GENERAL_WHATSAPP_MESSAGE,
  siteConfig,
} from '../config/siteConfig';
import { WhatsAppButton, WhatsAppIcon } from './WhatsAppButton';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#091A30] text-[#EAF2FA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand overview */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-block rounded-sm">
              <BrandLogo variant="light" />
            </Link>
            <p className="font-display text-xl text-[#C5A15D] tracking-wide">
              {siteConfig.tagline}
            </p>
            <p className="text-sm text-[#EAF2FA]/80 leading-relaxed max-w-md">
              A real estate agency serving {siteConfig.location}. We assist property buyers and
              sellers across residential homes, commercial spaces, plots, agricultural land, and
              industrial properties.
            </p>
            <div className="pt-1">
              <WhatsAppButton
                variant="outline-light"
                label="Message on WhatsApp"
                className="text-sm"
              />
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF2FA]/75">
              <li>
                <Link to="/" className="hover:text-[#C5A15D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/buy" className="hover:text-[#C5A15D] transition-colors">
                  Buy Property
                </Link>
              </li>
              <li>
                <Link to="/sell" className="hover:text-[#C5A15D] transition-colors">
                  Sell Property
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C5A15D] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C5A15D] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Property Categories */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF2FA]/75">
              <li>
                <Link to="/buy?category=Residential" className="hover:text-[#C5A15D] transition-colors">
                  Residential
                </Link>
              </li>
              <li>
                <Link to="/buy?category=Villas" className="hover:text-[#C5A15D] transition-colors">
                  Villas &amp; Houses
                </Link>
              </li>
              <li>
                <Link to="/buy?category=Apartments" className="hover:text-[#C5A15D] transition-colors">
                  Apartments
                </Link>
              </li>
              <li>
                <Link to="/buy?category=Commercial" className="hover:text-[#C5A15D] transition-colors">
                  Commercial
                </Link>
              </li>
              <li>
                <Link to="/buy?category=Plots" className="hover:text-[#C5A15D] transition-colors">
                  Plots &amp; Land
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-[#EAF2FA]/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A15D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C5A15D] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={siteConfig.phoneHref}
                  className="hover:text-[#C5A15D] transition-colors tabular-nums"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <a
                  href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A15D] transition-colors tabular-nums"
                >
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C5A15D] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-all">{siteConfig.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet bottom line */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAF2FA]/65">
          <p>
            © {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <p>
            {siteConfig.location}
            <span className="mx-2" aria-hidden="true">·</span>
            Sample listings shown are illustrative placeholders until verified data is added.
          </p>
        </div>
      </div>
    </footer>
  );
}
