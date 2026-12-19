import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building,
  Building2,
  Factory,
  Home,
  Info,
  Landmark,
  Map as MapIcon,
  Store,
  Trees,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyImage } from '../components/PropertyImage';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { siteConfig } from '../config/siteConfig';
import { SAMPLE_PROPERTIES } from '../data/properties';
import type { PropertyCategory } from '../types/property';

const CATEGORY_CARDS: Array<{
  name: PropertyCategory;
  description: string;
  icon: typeof Home;
}> = [
  { name: 'Residential', description: 'Family homes and residential options', icon: Home },
  { name: 'Apartments', description: 'Modern flats and multi-storey residences', icon: Building2 },
  { name: 'Independent Houses', description: 'Standalone homes with private space', icon: Landmark },
  { name: 'Villas', description: 'Spacious contemporary villa estates', icon: Building },
  { name: 'Commercial', description: 'Business premises and investment units', icon: Briefcase },
  { name: 'Shops', description: 'Retail spaces and showroom frontages', icon: Store },
  { name: 'Office Spaces', description: 'Professional floors and workspaces', icon: Building2 },
  { name: 'Plots', description: 'Residential and planned land plots', icon: MapIcon },
  { name: 'Agricultural Land', description: 'Farmland around Patiala belt', icon: Trees },
  { name: 'Industrial Properties', description: 'Warehouses and industrial parcels', icon: Factory },
];

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Professional Property Assistance',
    description:
      'Structured support from initial requirement briefing through site visits, comparison, and closing steps.',
  },
  {
    number: '02',
    title: 'Buyer and Seller Support',
    description:
      'Dedicated coordination for both property seekers searching for the right fit and owners listing their assets.',
  },
  {
    number: '03',
    title: 'Local Market Knowledge',
    description:
      'Focused on Patiala neighbourhoods including residential colonies, commercial corridors, and developing outskirts.',
  },
  {
    number: '04',
    title: 'Transparent Communication',
    description:
      'Clear updates regarding availability, property details, and next steps without inflated claims or hidden surprises.',
  },
  {
    number: '05',
    title: 'Personalised Property Discovery',
    description:
      'Shortlists tailored to your preferred category, locality, space requirements, and realistic budget range.',
  },
];

export function HomePage() {
  const featured = SAMPLE_PROPERTIES.filter((item) => item.featured).slice(0, 4);

  return (
    <>
      <SeoHead
        title="SV Crowns Real Estate – Property Agency in Patiala, Punjab"
        description="Discover residential, commercial, and land properties in Patiala with SV Crowns Real Estate. Transparent guidance for buyers and sellers. Your Property. Your Future."
        canonicalPath="/"
      />

      <Hero />

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 lg:pt-28 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#A68443] tracking-wide">
              Featured Preview
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50]">
              Explore Featured Properties
            </h2>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              Browse sample residential, commercial, and plot layouts demonstrating how verified
              Patiala listings will appear on our platform.
            </p>
          </div>
          <Link
            to="/buy"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102B50] hover:text-[#A68443] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All Listings</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {siteConfig.showingSampleListings && (
          <div className="mb-8 p-4 rounded-xl bg-[#EAF2FA]/70 border border-[#102B50]/10 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#263445] leading-relaxed">
              <strong className="font-semibold text-[#102B50]">Sample Listing Notice:</strong>{' '}
              The properties below are illustrative demo entries for website preview purposes only
              and do not represent live available inventory. Contact us directly for current
              verified options in Patiala.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Property Categories */}
      <section className="bg-[#EAF2FA]/55 border-y border-[#102B50]/8 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-xs font-semibold text-[#A68443] tracking-wide">
              Property Categories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50]">
              Across Every Property Requirement
            </h2>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              Select a category to filter listings across residential, commercial, land, and
              industrial properties in Patiala.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORY_CARDS.map(({ name, description, icon: Icon }) => (
              <Link
                key={name}
                to={`/buy?category=${encodeURIComponent(name)}`}
                className="group bg-white p-5 rounded-xl border border-[#102B50]/10 hover:border-[#C5A15D] transition-colors flex flex-col gap-3"
              >
                <Icon
                  className="w-5 h-5 text-[#102B50] group-hover:text-[#A68443] transition-colors"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="font-sans text-sm font-semibold text-[#102B50] leading-snug">
                    {name}
                  </h3>
                  <p className="text-xs text-[#526275] leading-relaxed">{description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us — editorial numbered list */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold text-[#A68443] tracking-wide">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50] leading-tight">
              A Clear, Disciplined Approach to Real Estate
            </h2>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              We focus on straightforward guidance, realistic market context, and responsive
              support for every buyer and seller in Patiala.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#102B50]/10 border-t border-b border-[#102B50]/10">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-1 text-sm font-semibold text-[#C5A15D] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="sm:col-span-4 font-sans text-base font-semibold text-[#102B50]">
                  {item.title}
                </h3>
                <p className="sm:col-span-7 text-sm text-[#526275] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#EAF2FA]/40 border-y border-[#102B50]/8 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#102B50]/10 min-h-[300px]">
            <PropertyImage
              src={siteConfig.media.aboutImage}
              alt="SV Crowns Real Estate consultation space"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold text-[#A68443] tracking-wide">
              About SV Crowns Real Estate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50] leading-tight">
              Serving Property Buyers and Sellers in Patiala, Punjab
            </h2>
            <p className="text-sm sm:text-base text-[#263445] leading-relaxed">
              SV Crowns Real Estate is a property agency dedicated to helping individuals,
              families, and businesses navigate buying, selling, and leasing decisions across
              Patiala. From residential houses and plots to commercial spaces and land parcels, our
              focus is attentive service and honest communication.
            </p>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              Every property enquiry begins with understanding your priorities—preferred locality,
              budget comfort, and long-term goals—so you can make informed decisions with clarity.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#102B50] hover:bg-[#091A30] text-white text-sm font-medium transition-colors"
              >
                <span>Learn About Our Agency</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/sell"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102B50] hover:text-[#A68443] transition-colors"
              >
                <span>List a Property</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials — clearly marked placeholders until genuine reviews are supplied */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="max-w-2xl space-y-2 mb-10">
          <p className="text-xs font-semibold text-[#A68443] tracking-wide">
            Client Feedback
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50]">
            Client Testimonials
          </h2>
          <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
            Genuine customer reviews from Patiala buyers and sellers will be published here once
            verified testimonials are supplied. We do not display fabricated reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="p-6 rounded-xl border border-dashed border-[#102B50]/20 bg-[#EAF2FA]/30 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#8B6B2E]">
                  Testimonial Placeholder 0{slot} · Awaited
                </p>
                <p className="text-sm text-[#526275] leading-relaxed italic">
                  Reserved for a verified client experience detailing the property requirement,
                  guidance received, and outcome in Patiala.
                </p>
              </div>
              <div className="pt-4 border-t border-[#102B50]/10 text-xs text-[#526275]">
                <p className="font-medium text-[#102B50]">Verified Client Name Placeholder</p>
                <p>Buyer / Seller · Patiala, Punjab</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#102B50] text-white py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="text-xs font-semibold text-[#C5A15D] tracking-wide">
            {siteConfig.tagline}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-tight mx-auto max-w-2xl">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-sm sm:text-base text-[#EAF2FA]/85 max-w-xl mx-auto leading-relaxed">
            Share your requirements or schedule a consultation with SV Crowns Real Estate to
            explore residential, commercial, and land options in Patiala.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C5A15D] hover:bg-[#b5914d] text-[#091A30] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Contact SV Crowns Real Estate</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton variant="outline-light" label="WhatsApp Enquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
