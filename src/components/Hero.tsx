import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PROPERTY_CATEGORIES } from '../data/properties';
import { PropertyImage } from './PropertyImage';

export function Hero() {
  const navigate = useNavigate();
  const [transactionType, setTransactionType] = useState<'Buy' | 'Rent'>('Buy');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    params.set('type', transactionType);
    if (category) params.set('category', category);
    if (location.trim()) params.set('location', location.trim());
    if (minBudget.trim()) params.set('min', minBudget.trim());
    if (maxBudget.trim()) params.set('max', maxBudget.trim());
    navigate(`/buy?${params.toString()}`);
  };

  return (
    <section className="relative bg-[#091A30]">
      {/* Architectural photographic hero with measured scrim for WCAG AA contrast */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center">
        <div className="absolute inset-0">
          <PropertyImage
            src={siteConfig.media.heroImage}
            alt="Contemporary residential architecture at golden hour in Patiala"
            eager
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#091A30]/90 via-[#091A30]/65 to-[#091A30]/25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#091A30]/80 via-transparent to-[#091A30]/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-20 pb-28 lg:pt-24 lg:pb-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium text-[#C5A15D] tracking-wide animate-fade-up">
              {siteConfig.businessName} · {siteConfig.location}
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold text-white leading-[1.08] tracking-tight animate-fade-up-delay-1">
              Find the Perfect Property for Your Future
            </h1>
            <p className="text-base sm:text-lg text-[#EAF2FA]/90 leading-relaxed max-w-xl animate-fade-up-delay-2">
              Discover residential, commercial and investment properties with SV Crowns Real Estate
              in Patiala.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 animate-fade-up-delay-2">
              <Link
                to="/buy"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C5A15D] hover:bg-[#b5914d] text-[#091A30] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/sell"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 text-sm font-medium transition-colors whitespace-nowrap backdrop-blur-sm"
              >
                Sell Your Property
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Property Search Interface */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 -mt-14 pb-8 lg:pb-0 lg:-mb-12">
        <form
          onSubmit={handleSearch}
          aria-label="Search properties"
          className="bg-white rounded-xl border border-[#102B50]/12 shadow-xl shadow-[#091A30]/10 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex items-center p-1 bg-[#EAF2FA] rounded-lg"
              role="group"
              aria-label="Buy or Rent"
            >
              {(['Buy', 'Rent'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTransactionType(option)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    transactionType === option
                      ? 'bg-[#102B50] text-white'
                      : 'text-[#526275] hover:text-[#102B50]'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#526275]">{siteConfig.tagline}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-3 space-y-1">
              <label htmlFor="hero-category" className="block text-xs font-medium text-[#102B50]">
                Property Category
              </label>
              <select
                id="hero-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] focus:border-[#102B50] focus:outline-none"
              >
                <option value="">All Categories</option>
                {PROPERTY_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3 space-y-1">
              <label htmlFor="hero-location" className="block text-xs font-medium text-[#102B50]">
                Location
              </label>
              <input
                id="hero-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Model Town, Urban Estate..."
                className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] placeholder:text-[#526275]/70 focus:border-[#102B50] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2 space-y-1">
              <label htmlFor="hero-min" className="block text-xs font-medium text-[#102B50]">
                Min Budget (₹)
              </label>
              <input
                id="hero-min"
                type="number"
                min={0}
                step={10000}
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                placeholder="Min"
                className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] tabular-nums placeholder:text-[#526275]/70 focus:border-[#102B50] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2 space-y-1">
              <label htmlFor="hero-max" className="block text-xs font-medium text-[#102B50]">
                Max Budget (₹)
              </label>
              <input
                id="hero-max"
                type="number"
                min={0}
                step={10000}
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                placeholder="Max"
                className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] tabular-nums placeholder:text-[#526275]/70 focus:border-[#102B50] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg bg-[#102B50] hover:bg-[#091A30] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
