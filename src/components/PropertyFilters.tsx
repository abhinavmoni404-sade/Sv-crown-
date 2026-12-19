import { RotateCcw, Search } from 'lucide-react';
import { PROPERTY_CATEGORIES } from '../data/properties';
import type { PropertyCategory, PropertyFilterState, TransactionType } from '../types/property';

interface PropertyFiltersProps {
  filters: PropertyFilterState;
  onChange: (next: PropertyFilterState) => void;
  onClear: () => void;
  totalResults: number;
}

const TRANSACTION_OPTIONS: Array<{ label: string; value: TransactionType | 'All' }> = [
  { label: 'All', value: 'All' },
  { label: 'Buy', value: 'Buy' },
  { label: 'Rent', value: 'Rent' },
];

export function PropertyFilters({
  filters,
  onChange,
  onClear,
  totalResults,
}: PropertyFiltersProps) {
  const hasActiveFilters =
    filters.location.trim() !== '' ||
    filters.category !== 'All' ||
    filters.transactionType !== 'All' ||
    filters.minBudget !== '' ||
    filters.maxBudget !== '' ||
    filters.sortBy !== 'featured';

  const updateField = <K extends keyof PropertyFilterState>(
    key: K,
    value: PropertyFilterState[K]
  ) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <section
      aria-label="Filter properties"
      className="bg-[#EAF2FA]/55 border border-[#102B50]/10 rounded-xl p-5 sm:p-6 space-y-5"
    >
      {/* Top row: Buy/Rent segmented control + count + Clear */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="inline-flex items-center p-1 bg-white rounded-lg border border-[#102B50]/10 w-fit"
          role="group"
          aria-label="Transaction type"
        >
          {TRANSACTION_OPTIONS.map((option) => {
            const active = filters.transactionType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField('transactionType', option.value)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#102B50] text-white'
                    : 'text-[#526275] hover:text-[#102B50]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-[#526275] tabular-nums">
            <strong className="font-semibold text-[#102B50]">{totalResults}</strong>{' '}
            {totalResults === 1 ? 'listing' : 'listings'} found
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102B50] hover:text-[#A68443] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter fields grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="filter-location" className="block text-xs font-medium text-[#102B50]">
            Location
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#526275] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="filter-location"
              type="text"
              value={filters.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="e.g. Model Town"
              className="w-full h-11 pl-9 pr-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] placeholder:text-[#526275]/70 focus:border-[#102B50] focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-category" className="block text-xs font-medium text-[#102B50]">
            Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) =>
              updateField('category', e.target.value as PropertyCategory | 'All')
            }
            className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] focus:border-[#102B50] focus:outline-none"
          >
            <option value="All">All Categories</option>
            {PROPERTY_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-min-budget" className="block text-xs font-medium text-[#102B50]">
            Min Budget (INR)
          </label>
          <input
            id="filter-min-budget"
            type="number"
            min={0}
            step={10000}
            value={filters.minBudget}
            onChange={(e) => updateField('minBudget', e.target.value)}
            placeholder="No minimum"
            className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] tabular-nums placeholder:text-[#526275]/70 focus:border-[#102B50] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-max-budget" className="block text-xs font-medium text-[#102B50]">
            Max Budget (INR)
          </label>
          <input
            id="filter-max-budget"
            type="number"
            min={0}
            step={10000}
            value={filters.maxBudget}
            onChange={(e) => updateField('maxBudget', e.target.value)}
            placeholder="No maximum"
            className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] tabular-nums placeholder:text-[#526275]/70 focus:border-[#102B50] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-sort" className="block text-xs font-medium text-[#102B50]">
            Sort By
          </label>
          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(e) =>
              updateField('sortBy', e.target.value as PropertyFilterState['sortBy'])
            }
            className="w-full h-11 px-3 text-sm bg-white border border-[#102B50]/15 rounded-lg text-[#263445] focus:border-[#102B50] focus:outline-none"
          >
            <option value="featured">Featured First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="area-desc">Area: Largest First</option>
          </select>
        </div>
      </div>
    </section>
  );
}
