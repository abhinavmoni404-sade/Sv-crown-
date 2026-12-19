export type PropertyCategory =
  | 'Residential'
  | 'Apartments'
  | 'Independent Houses'
  | 'Villas'
  | 'Commercial'
  | 'Shops'
  | 'Office Spaces'
  | 'Plots'
  | 'Agricultural Land'
  | 'Industrial Properties';

export type TransactionType = 'Buy' | 'Rent';

export type PropertyStatus =
  | 'Sample · Available'
  | 'Sample · Under Offer'
  | 'Sample · Ready to Move'
  | 'Available'
  | 'Sold'
  | 'Leased';

export interface Property {
  id: string;
  title: string;
  category: PropertyCategory;
  transactionType: TransactionType;
  location: string;
  /** Numeric price in INR (total price for Buy, monthly rent for Rent). */
  price: number;
  /** Built-up or plot area in square feet. */
  area: number;
  /** Number of bedrooms when applicable; omit for land/commercial spaces. */
  bedrooms?: number;
  /** Number of bathrooms when applicable; omit for bare plots/land. */
  bathrooms?: number;
  description: string;
  images: string[];
  amenities: string[];
  status: PropertyStatus;
  /** Marks illustrative placeholder data until verified agency listings are supplied. */
  isSample: boolean;
  featured?: boolean;
}

export interface PropertyFilterState {
  location: string;
  category: PropertyCategory | 'All';
  transactionType: TransactionType | 'All';
  minBudget: string;
  maxBudget: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'area-desc';
}
