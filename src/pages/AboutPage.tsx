import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PropertyImage } from '../components/PropertyImage';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { siteConfig } from '../config/siteConfig';

const VALUES = [
  {
    number: '01',
    title: 'Transparency',
    description:
      'Clear communication regarding property details, availability, and expectations without overstated claims.',
  },
  {
    number: '02',
    title: 'Integrity',
    description:
      'Acting responsibly in every buyer and seller conversation with respect for your time and investment.',
  },
  {
    number: '03',
    title: 'Local Focus',
    description:
      'Attentive understanding of residential colonies, commercial corridors, and land pockets across Patiala.',
  },
  {
    number: '04',
    title: 'Personalised Support',
    description:
      'Listening closely to each requirement before recommending properties or outlining next steps.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us – SV Crowns Real Estate in Patiala, Punjab"
        description="Learn about SV Crowns Real Estate, our mission, vision, values, and buyer and seller property consultation services in Patiala, Punjab."
        canonicalPath="/about"
      />

      <section className="bg-[#102B50] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#C5A15D] tracking-wide">
            About SV Crowns Real Estate
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            Your Property. Your Future.
          </h1>
          <p className="text-sm sm:text-base text-[#EAF2FA]/85 max-w-2xl leading-relaxed">
            A real estate agency serving buyers and sellers across {siteConfig.location}.
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#A68443] tracking-wide">
            Company Introduction
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50] leading-tight">
            Thoughtful Property Advisory for Patiala
          </h2>
          <p className="text-sm sm:text-base text-[#263445] leading-relaxed">
            SV Crowns Real Estate assists clients looking to buy, sell, or lease residential homes,
            apartments, independent houses, villas, commercial spaces, shops, office suites, plots,
            agricultural land, and industrial properties across Patiala, Punjab.
          </p>
          <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
            Property decisions carry significant long-term weight. Our agency prioritizes careful
            requirement listening, structured property shortlisting, and clear communication from
            the first conversation through to decision-making.
          </p>
          <p className="text-xs text-[#526275] pt-2">
            Note: Agency founding details, team profiles, and verified credentials can be inserted
            in this section via <span className="font-mono">src/pages/AboutPage.tsx</span> once
            confirmed.
          </p>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#102B50]/10 min-h-[300px]">
          <PropertyImage
            src={siteConfig.media.aboutImage}
            alt="SV Crowns Real Estate advisory lounge"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#EAF2FA]/55 border-y border-[#102B50]/8 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-[#102B50]/10 p-8 space-y-3">
            <p className="text-xs font-semibold text-[#A68443] tracking-wide">Our Mission</p>
            <h2 className="font-display text-3xl font-semibold text-[#102B50]">
              Clear Guidance at Every Step
            </h2>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              To make buying, selling, and leasing property in Patiala straightforward and well-informed
              by pairing attentive local knowledge with transparent, respectful service for every client.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#102B50]/10 p-8 space-y-3">
            <p className="text-xs font-semibold text-[#A68443] tracking-wide">Our Vision</p>
            <h2 className="font-display text-3xl font-semibold text-[#102B50]">
              A Trusted Name in Patiala Real Estate
            </h2>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              To earn long-term trust across Patiala families, investors, and businesses as a
              dependable property partner known for integrity, clarity, and personalised discovery.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#A68443] tracking-wide">Core Values</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#102B50]">
            Principles That Guide Our Work
          </h2>
        </div>

        <div className="divide-y divide-[#102B50]/10 border-t border-b border-[#102B50]/10">
          {VALUES.map((item) => (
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
      </section>

      {/* Buyer & Seller Assistance */}
      <section className="bg-[#EAF2FA]/40 border-t border-[#102B50]/8 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#102B50]">
              Buyer Consultation
            </h2>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              We help buyers define practical criteria—property category, locality preference,
              space requirements, and budget range—before coordinating visits and answering
              questions clearly.
            </p>
            <Link
              to="/buy"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102B50] hover:text-[#A68443] transition-colors"
            >
              <span>Browse Property Categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#102B50]">
              Seller Assistance
            </h2>
            <p className="text-sm sm:text-base text-[#526275] leading-relaxed">
              Owners looking to sell residential, commercial, or land assets receive structured
              intake, honest market discussions, and coordinated communication with prospective buyers.
            </p>
            <Link
              to="/sell"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102B50] hover:text-[#A68443] transition-colors"
            >
              <span>Submit Your Property Details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-14 pt-10 border-t border-[#102B50]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-semibold text-[#102B50]">
              Speak With SV Crowns Real Estate
            </h3>
            <p className="text-sm text-[#526275]">
              Have a requirement in Patiala? Reach out to start a conversation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-lg bg-[#102B50] hover:bg-[#091A30] text-white text-sm font-medium transition-colors"
            >
              Contact Us
            </Link>
            <WhatsAppButton variant="secondary" label="WhatsApp Enquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
