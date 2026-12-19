/**
 * Central editable business configuration for SV Crowns Real Estate.
 * Replace placeholder values below with verified business details before launch.
 */
export const siteConfig = {
  businessName: 'SV Crowns Real Estate',
  shortName: 'SV Crowns',
  tagline: 'Your Property. Your Future.',
  location: 'Patiala, Punjab, India',
  city: 'Patiala',
  state: 'Punjab',
  country: 'India',

  /** Verified official business phone and WhatsApp number. */
  whatsappNumber: '919872021518',
  phoneDisplay: '+91 9872021518',
  whatsappDisplay: '+91 9872021518',
  phoneHref: 'tel:+919872021518',
  email: '[info@yourdomain.com]',
  officeAddress: '[Office Street Address Placeholder], Patiala, Punjab, India',
  officeHours: '[Office Hours Placeholder — e.g. Mon–Sat, 10:00 AM – 6:30 PM]',

  /**
   * Optional Google Maps embed URL (e.g. from Google Maps > Share > Embed a map).
   * Leave empty to display the clean Patiala location placeholder card.
   */
  googleMapsEmbedUrl: '',

  /**
   * Optional form submission endpoint for Contact and Sell Property forms.
   * Leave empty until a backend API or email service (e.g. Formspree, custom /api route) is connected.
   */
  formEndpointUrl: '',

  /** Key Patiala areas commonly served — editable as inventory grows. */
  serviceLocalities: [
    'Model Town',
    'Urban Estate',
    'Leela Bhawan',
    'Bhupindra Road',
    'Rajpura Road',
    'Sirhind Road',
    'Punjabi University Road',
    'SST Nagar',
  ],

  /** Set to false once verified real listings replace sample demo listings in src/data/properties.ts. */
  showingSampleListings: true,

  /** Brand media generated for site sections. */
  media: {
    heroImage: '/src/assets/images/hero_luxury_residence_1797662593348.jpg',
    aboutImage: '/src/assets/images/about_architecture_interior_1797662594336.jpg',
  },
} as const;

export const isWhatsAppPlaceholder = siteConfig.whatsappNumber.includes('YOURNUMBER');

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\s+/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_WHATSAPP_MESSAGE =
  'Hello SV Crowns Real Estate, I am interested in your property services. Please share more information.';

export function buildPropertyWhatsAppMessage(propertyTitle: string, propertyId: string): string {
  return `Hello SV Crowns Real Estate, I would like to enquire about the property "${propertyTitle}" (Property ID: ${propertyId}). Please share verified details and availability.`;
}
