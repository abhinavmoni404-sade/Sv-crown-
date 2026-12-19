import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Info, SearchX } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyFilters } from '../components/PropertyFilters';
import { SeoHead } from '../components/SeoHead';
import { siteConfig } from '../config/siteConfig';
import { PROPERTY_CATEGORIES, SAMPLE_PROPERTIES } from '../data/properties';
import type { PropertyCategory, PropertyFilterState, TransactionType } from '../types/property';

function parseCategory(value: string | null): PropertyCategory | 'All' {
  if (!value) return 'All';
  return PROPERTY_CATEGORIES.includes(value as PropertyCategory)
    ? (value as PropertyCategory)
    : 'All';
}

function parseTransactionType(value: string | null): TransactionType | 'All' {
  if (value === 'Buy' || value === 'Rent') return value;
  return 'All';
}

const DEFAULT_FILTERS: PropertyFilterState = {
  location: '',
  category: 'All',
  transactionType: 'All',
  minBudget: '',
  maxBudget: '',
  sortBy: 'featured',
};

export function BuyPropertyPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<PropertyFilterState>({
    location: searchParams.get('location') ?? '',
    category: parseCategory(searchParams.get('category')),
    transactionType: parseTransactionType(searchParams.get('type')),
    minBudget: searchParams.get('min') ?? '',
    maxBudget: searchParams.get('max') ?? '',
    sortBy: 'featured',
  });

  const handleFilterChange = (next: PropertyFilterState) => {
    setFilters(next);
    const params = new URLSearchParams();
    if (next.transactionType !== 'All') params.set('type', next.transactionType);
    if (next.category !== 'All') params.set('category', next.category);
    if (next.location.trim()) params.set('location', next.location.trim());
    if (next.minBudget.trim()) params.set('min', next.minBudget.trim());
    if (next.maxBudget.trim()) params.set('max', next.maxBudget.trim());
    setSearchParams(params, { replace: true });
  };

  const handleClear = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchParams({}, { replace: true });
  };

  const filteredProperties = useMemo(() => {
    const query = filters.location.trim().toLowerCase();
    const min = filters.minBudget.trim() ? Number(filters.minBudget) : null;
    const max = filters.maxBudget.trim() ? Number(filters.maxBudget) : null;

    const list = SAMPLE_PROPERTIES.filter((property) => {
      if (filters.transactionType !== 'All' && property.transactionType !== filters.transactionType) {
        return false;
      }
      if (filters.category !== 'All' && property.category !== filters.category) {
        return false;
      }
      if (
        query &&
        !property.location.toLowerCase().includes(query) &&
        !property.title.toLowerCase().includes(query)
      ) {
        return false;
      }
      if (min !== null && !Number.isNaN(min) && property.price < min) {
        return false;
      }
      if (max !== null && !Number.isNaN(max) && property.price > max) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'area-desc':
          return b.area - a.area;
        case 'featured':
        default:
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
    });
  }, [filters]);

  return (
    <>
      <SeoHead
        title="Properties for Sale & Rent in Patiala – SV Crowns Real Estate"
        description="Search residential properties, apartments, villas, commercial spaces, and plots for sale or rent in Patiala with SV Crowns Real Estate."
        canonicalPath="/buy"
      />

      <section className="bg-[#102B50] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#C5A15D] tracking-wide">
            Property Directory · Patiala, Punjab
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            Buy &amp; Rent Properties
          </h1>
          <p className="text-sm sm:text-base text-[#EAF2FA]/85 max-w-2xl leading-relaxed">
            Filter by locality, category, budget, and transaction type to explore property options
            served by SV Crowns Real Estate.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-8">
        {siteConfig.showingSampleListings && (
          <div className="p-4 rounded-xl bg-[#EAF2FA]/70 border border-[#102B50]/10 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#263445] leading-relaxed">
              <strong className="font-semibold text-[#102B50]">Demo Catalogue Notice:</strong>{' '}
              Entries currently shown are sample placeholders stored in{' '}
              <span className="font-mono text-xs text-[#102B50]">src/data/properties.ts</span> so
              you can preview search, filtering, and property detail views before adding verified
              listings.
            </p>
          </div>
        )}

        <PropertyFilters
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClear}
          totalResults={filteredProperties.length}
        />

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="py-16 px-6 text-center rounded-xl border border-dashed border-[#102B50]/20 bg-[#EAF2FA]/25 space-y-4">
            <SearchX className="w-8 h-8 text-[#102B50]/60 mx-auto" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#102B50]">
              No Matching Properties Found
            </h2>
            <p className="text-sm text-[#526275] max-w-md mx-auto leading-relaxed">
              No listings match your current filter criteria. Try broadening your budget or
              clearing filters, or contact us directly with your specific Patiala requirement.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleClear}
                className="px-5 py-2.5 rounded-lg bg-[#102B50] hover:bg-[#091A30] text-white text-sm font-medium transition-colors"
              >
                Clear All Filters
              </button>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-lg bg-white border border-[#102B50]/20 hover:bg-[#EAF2FA] text-[#102B50] text-sm font-medium transition-colors"
              >
                Request Property Search
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
