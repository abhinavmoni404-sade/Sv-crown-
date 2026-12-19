import type { Property, PropertyCategory } from '../types/property';

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  'Residential',
  'Apartments',
  'Independent Houses',
  'Villas',
  'Commercial',
  'Shops',
  'Office Spaces',
  'Plots',
  'Agricultural Land',
  'Industrial Properties',
];

const IMG_HERO = '/src/assets/images/hero_luxury_residence_1797662593348.jpg';
const IMG_VILLA = '/src/assets/images/prop_modern_villa_1797662592869.jpg';
const IMG_APARTMENT = '/src/assets/images/prop_luxury_apartment_1797662593307.jpg';
const IMG_COMMERCIAL = '/src/assets/images/prop_commercial_office_1797662593862.jpg';
const IMG_PLOT = '/src/assets/images/prop_residential_plot_1797662592187.jpg';
const IMG_LOUNGE = '/src/assets/images/about_architecture_interior_1797662594336.jpg';

/**
 * SAMPLE / DEMO PROPERTY DATA ONLY.
 * Replace these illustrative records with verified SV Crowns Real Estate listings
 * before publishing. Every record is flagged `isSample: true` so the UI clearly
 * labels it as demonstration content rather than a live verified listing.
 */
export const SAMPLE_PROPERTIES: Property[] = [
  {
    id: 'SVC-DEMO-101',
    title: 'Sample Contemporary 4 BHK Villa',
    category: 'Villas',
    transactionType: 'Buy',
    location: 'Model Town, Patiala',
    price: 26500000,
    area: 3600,
    bedrooms: 4,
    bathrooms: 4,
    description:
      'Illustrative demo entry showcasing how an independent luxury villa listing appears on SV Crowns Real Estate. Specifications, pricing, locality, and imagery shown here are sample placeholders to demonstrate layout and enquiry workflows until verified listings are supplied.',
    images: [IMG_VILLA, IMG_HERO, IMG_APARTMENT],
    amenities: ['Private Driveway', 'Landscaped Courtyard', 'Modular Kitchen Provision', 'Dedicated Parking'],
    status: 'Sample · Available',
    isSample: true,
    featured: true,
  },
  {
    id: 'SVC-DEMO-102',
    title: 'Sample 3 BHK Residence Apartment',
    category: 'Apartments',
    transactionType: 'Buy',
    location: 'Urban Estate Phase II, Patiala',
    price: 9200000,
    area: 1850,
    bedrooms: 3,
    bathrooms: 3,
    description:
      'Illustrative demo entry representing a spacious family apartment listing. Replace this description with verified floor details, builder specifications, possession terms, and society rules once actual inventory is added.',
    images: [IMG_APARTMENT, IMG_LOUNGE, IMG_HERO],
    amenities: ['Elevator Access', 'Covered Parking', 'Balcony Seating', 'Power Backup Provision'],
    status: 'Sample · Ready to Move',
    isSample: true,
    featured: true,
  },
  {
    id: 'SVC-DEMO-103',
    title: 'Sample Boulevard Commercial Office Space',
    category: 'Office Spaces',
    transactionType: 'Rent',
    location: 'Leela Bhawan, Patiala',
    price: 68000,
    area: 1450,
    bathrooms: 2,
    description:
      'Illustrative demo entry for a commercial office suite suitable for consultancies, firms, or regional offices. All pricing and area metrics are placeholder figures intended solely to demonstrate rental filtering and detail presentation.',
    images: [IMG_COMMERCIAL, IMG_LOUNGE],
    amenities: ['Street Frontage', 'Visitor Parking', 'Reception Area', 'Washroom Provision'],
    status: 'Sample · Available',
    isSample: true,
    featured: true,
  },
  {
    id: 'SVC-DEMO-104',
    title: 'Sample Gated Residential Plot',
    category: 'Plots',
    transactionType: 'Buy',
    location: 'Rajpura Road, Patiala',
    price: 5400000,
    area: 2250,
    description:
      'Illustrative demo entry demonstrating a freehold residential plot listing. Verified plot dimensions, facing direction, road width, and approval documents should be inserted here when real listings are onboarded.',
    images: [IMG_PLOT, IMG_VILLA],
    amenities: ['Paved Approach Road', 'Street Lighting Provision', 'Gated Entry', 'Boundary Demarcation'],
    status: 'Sample · Available',
    isSample: true,
    featured: true,
  },
  {
    id: 'SVC-DEMO-105',
    title: 'Sample Independent Family House',
    category: 'Independent Houses',
    transactionType: 'Buy',
    location: 'Bhupindra Road, Patiala',
    price: 17500000,
    area: 2700,
    bedrooms: 4,
    bathrooms: 3,
    description:
      'Illustrative demo entry for an independent residential home. All details are sample placeholders designed to preview how independent house specifications, photos, and WhatsApp enquiry links function.',
    images: [IMG_HERO, IMG_VILLA, IMG_APARTMENT],
    amenities: ['Front Lawn', 'Terrace Access', 'Car Porch', 'Separate Drawing & Dining'],
    status: 'Sample · Under Offer',
    isSample: true,
    featured: false,
  },
  {
    id: 'SVC-DEMO-106',
    title: 'Sample High-Street Retail Shop',
    category: 'Shops',
    transactionType: 'Rent',
    location: 'SST Nagar, Patiala',
    price: 42000,
    area: 680,
    bathrooms: 1,
    description:
      'Illustrative demo entry for a ground-level retail showroom or shop. Replace with verified frontage dimensions, lease duration, maintenance terms, and utility details prior to launch.',
    images: [IMG_COMMERCIAL, IMG_PLOT],
    amenities: ['Ground Floor Visibility', 'Display Frontage', 'Customer Parking Nearby'],
    status: 'Sample · Available',
    isSample: true,
    featured: false,
  },
  {
    id: 'SVC-DEMO-107',
    title: 'Sample Modern Commercial Floor',
    category: 'Commercial',
    transactionType: 'Buy',
    location: 'Sirhind Road, Patiala',
    price: 14800000,
    area: 2100,
    bathrooms: 2,
    description:
      'Illustrative demo entry showcasing a commercial property for sale. Insert verified building status, floor plate measurements, and parking allocation when listing live properties.',
    images: [IMG_LOUNGE, IMG_COMMERCIAL],
    amenities: ['Main Road Access', 'Flexible Floor Plan', 'Lift Lobby'],
    status: 'Sample · Available',
    isSample: true,
    featured: false,
  },
  {
    id: 'SVC-DEMO-108',
    title: 'Sample Agricultural Land Parcel',
    category: 'Agricultural Land',
    transactionType: 'Buy',
    location: 'Outer Patiala Belt, Punjab',
    price: 8500000,
    area: 21780,
    description:
      'Illustrative demo entry for agricultural acreage. When live listings are supplied, verify exact land records, irrigation access, road connectivity, and unit conversions (acres / bigha / sq. ft.).',
    images: [IMG_PLOT],
    amenities: ['Level Terrain', 'Direct Track Access'],
    status: 'Sample · Available',
    isSample: true,
    featured: false,
  },
];

export function getPropertyById(id: string): Property | undefined {
  return SAMPLE_PROPERTIES.find((item) => item.id === id);
}

export function getRelatedProperties(current: Property, limit = 3): Property[] {
  const sameCategory = SAMPLE_PROPERTIES.filter(
    (item) => item.id !== current.id && item.category === current.category
  );
  const others = SAMPLE_PROPERTIES.filter(
    (item) => item.id !== current.id && item.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
