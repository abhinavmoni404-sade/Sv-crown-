import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Copy, Info, Upload, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { siteConfig } from '../config/siteConfig';
import { PROPERTY_CATEGORIES } from '../data/properties';
import type { PropertyCategory } from '../types/property';
import { sanitizeText } from '../utils/formatters';

interface SellFormValues {
  sellerName: string;
  phone: string;
  email: string;
  category: PropertyCategory | '';
  location: string;
  expectedPrice: string;
  area: string;
  description: string;
}

interface SellFormErrors {
  sellerName?: string;
  phone?: string;
  email?: string;
  category?: string;
  location?: string;
  expectedPrice?: string;
  area?: string;
  description?: string;
  images?: string;
}

interface SelectedImage {
  name: string;
  previewUrl: string;
  size: number;
}

const MAX_IMAGES = 6;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export function SellPropertyPage() {
  const [values, setValues] = useState<SellFormValues>({
    sellerName: '',
    phone: '',
    email: '',
    category: '',
    location: '',
    expectedPrice: '',
    area: '',
    description: '',
  });
  const [images, setImages] = useState<SelectedImage[]>([]);
  const [errors, setErrors] = useState<SellFormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [submittedToEndpoint, setSubmittedToEndpoint] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (data: SellFormValues): SellFormErrors => {
    const next: SellFormErrors = {};
    if (data.sellerName.trim().length < 2) {
      next.sellerName = 'Please enter the seller or owner name.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.category) {
      next.category = 'Please select a property category.';
    }
    if (data.location.trim().length < 3) {
      next.location = 'Please provide the property locality or address in Patiala.';
    }
    const price = Number(data.expectedPrice);
    if (!data.expectedPrice.trim() || Number.isNaN(price) || price <= 0) {
      next.expectedPrice = 'Please enter a valid expected selling price in INR.';
    }
    const areaVal = Number(data.area);
    if (!data.area.trim() || Number.isNaN(areaVal) || areaVal <= 0) {
      next.area = 'Please enter the property area in sq. ft.';
    }
    if (data.description.trim().length < 15) {
      next.description = 'Please provide a brief property description (at least 15 characters).';
    }
    return next;
  };

  const buildSummary = (data: SellFormValues) => {
    const lines = [
      'Hello SV Crowns Real Estate, I would like to list my property:',
      `Seller Name: ${sanitizeText(data.sellerName)}`,
      `Phone: ${sanitizeText(data.phone)}`,
      `Email: ${sanitizeText(data.email)}`,
      `Category: ${sanitizeText(data.category)}`,
      `Location: ${sanitizeText(data.location)}`,
      `Expected Price: ₹${Number(data.expectedPrice).toLocaleString('en-IN')}`,
      `Property Area: ${Number(data.area).toLocaleString('en-IN')} sq. ft.`,
      `Description: ${sanitizeText(data.description)}`,
      images.length > 0
        ? `Selected Photos (${images.length}): ${images.map((i) => i.name).join(', ')} (please attach directly in WhatsApp chat)`
        : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const remainingSlots = MAX_IMAGES - images.length;
    if (remainingSlots <= 0) {
      setErrors((prev) => ({
        ...prev,
        images: `You can attach up to ${MAX_IMAGES} images.`,
      }));
      return;
    }

    const accepted: SelectedImage[] = [];
    for (const file of files.slice(0, remainingSlots)) {
      if (!file.type.startsWith('image/')) {
        setErrors((prev) => ({
          ...prev,
          images: 'Only image files (JPG, PNG, WEBP) are allowed.',
        }));
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        setErrors((prev) => ({
          ...prev,
          images: 'Each image must be smaller than 5 MB.',
        }));
        continue;
      }
      accepted.push({
        name: sanitizeText(file.name),
        previewUrl: URL.createObjectURL(file),
        size: file.size,
      });
    }

    if (accepted.length > 0) {
      setImages((prev) => [...prev, ...accepted]);
      setErrors((prev) => ({ ...prev, images: undefined }));
    }
    event.target.value = '';
  };

  const removeImage = (index: number) => {
    setImages((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSubmittedToEndpoint(false);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const summary = buildSummary(values);

    if (siteConfig.formEndpointUrl) {
      setSubmitting(true);
      try {
        const res = await fetch(siteConfig.formEndpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'sell_property',
            sellerName: sanitizeText(values.sellerName),
            phone: sanitizeText(values.phone),
            email: sanitizeText(values.email),
            category: sanitizeText(values.category),
            location: sanitizeText(values.location),
            expectedPrice: Number(values.expectedPrice),
            areaSqFt: Number(values.area),
            description: sanitizeText(values.description),
            imageCount: images.length,
          }),
        });
        if (!res.ok) throw new Error('Submission service error.');
        setSubmittedToEndpoint(true);
        setPreparedSummary(summary);
      } catch {
        setSubmitError(
          'Unable to reach the configured submission service. You can share your validated property details via WhatsApp below.'
        );
        setPreparedSummary(summary);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Integration-ready fallback: do not claim automatic submission without a backend endpoint.
    setPreparedSummary(summary);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const updateField = <K extends keyof SellFormValues>(key: K, value: SellFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <>
      <SeoHead
        title="Sell Your Property in Patiala – SV Crowns Real Estate"
        description="Submit your residential, commercial, or land property details to sell in Patiala with SV Crowns Real Estate. Transparent seller assistance and WhatsApp enquiry."
        canonicalPath="/sell"
      />

      <section className="bg-[#102B50] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#C5A15D] tracking-wide">
            Seller Assistance · Patiala, Punjab
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            Sell Your Property
          </h1>
          <p className="text-sm sm:text-base text-[#EAF2FA]/85 max-w-2xl leading-relaxed">
            Share the key details of your property below so SV Crowns Real Estate can review your
            submission and coordinate the next steps with you.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Form column */}
        <div className="lg:col-span-8">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-xl border border-[#102B50]/12 p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-1 pb-4 border-b border-[#EAF2FA]">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#102B50]">
                Property Details Form
              </h2>
              <p className="text-sm text-[#526275]">
                Fields marked with an asterisk (*) are required.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="sell-name" className="block text-sm font-medium text-[#102B50]">
                  Seller Name <span className="text-[#A68443]" aria-hidden="true">*</span>
                </label>
                <input
                  id="sell-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.sellerName}
                  onChange={(e) => updateField('sellerName', e.target.value)}
                  aria-invalid={Boolean(errors.sellerName)}
                  placeholder="Full name of owner or representative"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
                />
                {errors.sellerName && (
                  <p className="text-xs text-red-700" role="alert">{errors.sellerName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sell-phone" className="block text-sm font-medium text-[#102B50]">
                  Phone Number <span className="text-[#A68443]" aria-hidden="true">*</span>
                </label>
                <input
                  id="sell-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] tabular-nums placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
                />
                {errors.phone && (
                  <p className="text-xs text-red-700" role="alert">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="sell-email" className="block text-sm font-medium text-[#102B50]">
                  Email <span className="text-[#A68443]" aria-hidden="true">*</span>
                </label>
                <input
                  id="sell-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
                />
                {errors.email && (
                  <p className="text-xs text-red-700" role="alert">{errors.email}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sell-category" className="block text-sm font-medium text-[#102B50]">
                  Property Category <span className="text-[#A68443]" aria-hidden="true">*</span>
                </label>
                <select
                  id="sell-category"
                  required
                  value={values.category}
                  onChange={(e) =>
                    updateField('category', e.target.value as PropertyCategory | '')
                  }
                  aria-invalid={Boolean(errors.category)}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] focus:border-[#102B50] focus:outline-none"
                >
                  <option value="">Select category</option>
                  {PROPERTY_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-xs text-red-700" role="alert">{errors.category}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sell-location" className="block text-sm font-medium text-[#102B50]">
                Property Location <span className="text-[#A68443]" aria-hidden="true">*</span>
              </label>
              <input
                id="sell-location"
                type="text"
                required
                value={values.location}
                onChange={(e) => updateField('location', e.target.value)}
                aria-invalid={Boolean(errors.location)}
                placeholder="Locality / Colony / Road in Patiala"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
              />
              {errors.location && (
                <p className="text-xs text-red-700" role="alert">{errors.location}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="sell-price" className="block text-sm font-medium text-[#102B50]">
                  Expected Selling Price (INR) <span className="text-[#A68443]" aria-hidden="true">*</span>
                </label>
                <input
                  id="sell-price"
                  type="number"
                  min={1}
                  required
                  value={values.expectedPrice}
                  onChange={(e) => updateField('expectedPrice', e.target.value)}
                  aria-invalid={Boolean(errors.expectedPrice)}
                  placeholder="e.g. 9500000"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] tabular-nums placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
                />
                {errors.expectedPrice && (
                  <p className="text-xs text-red-700" role="alert">{errors.expectedPrice}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sell-area" className="block text-sm font-medium text-[#102B50]">
                  Property Area (sq. ft.) <span className="text-[#A68443]" aria-hidden="true">*</span>
                </label>
                <input
                  id="sell-area"
                  type="number"
                  min={1}
                  required
                  value={values.area}
                  onChange={(e) => updateField('area', e.target.value)}
                  aria-invalid={Boolean(errors.area)}
                  placeholder="e.g. 1800"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] tabular-nums placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
                />
                {errors.area && (
                  <p className="text-xs text-red-700" role="alert">{errors.area}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sell-description" className="block text-sm font-medium text-[#102B50]">
                Property Description <span className="text-[#A68443]" aria-hidden="true">*</span>
              </label>
              <textarea
                id="sell-description"
                rows={5}
                required
                value={values.description}
                onChange={(e) => updateField('description', e.target.value)}
                aria-invalid={Boolean(errors.description)}
                placeholder="Share property age, rooms/floors, facing, road access, parking, and any relevant highlights."
                className="w-full p-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none resize-y"
              />
              {errors.description && (
                <p className="text-xs text-red-700" role="alert">{errors.description}</p>
              )}
            </div>

            {/* Property images local preview */}
            <div className="space-y-3">
              <label htmlFor="sell-images" className="block text-sm font-medium text-[#102B50]">
                Property Images (optional preview, up to {MAX_IMAGES})
              </label>
              <label
                htmlFor="sell-images"
                className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border border-dashed border-[#102B50]/25 bg-[#EAF2FA]/35 hover:bg-[#EAF2FA]/60 transition-colors cursor-pointer text-center"
              >
                <Upload className="w-5 h-5 text-[#102B50]" aria-hidden="true" />
                <span className="text-sm font-medium text-[#102B50]">
                  Select property photographs
                </span>
                <span className="text-xs text-[#526275]">
                  JPG, PNG, or WEBP · Max 5 MB per photo
                </span>
                <input
                  id="sell-images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="sr-only"
                />
              </label>

              {errors.images && (
                <p className="text-xs text-red-700" role="alert">{errors.images}</p>
              )}

              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                  {images.map((img, index) => (
                    <div
                      key={`${img.name}-${index}`}
                      className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#102B50]/10 bg-[#EAF2FA]"
                    >
                      <img
                        src={img.previewUrl}
                        alt={`Selected property upload ${img.name}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        aria-label={`Remove ${img.name}`}
                        className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-[#091A30]/80 text-white flex items-center justify-center hover:bg-[#091A30]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-[#526275]">
                Selected photos are previewed locally in your browser and are not uploaded until a
                server storage endpoint is configured.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#102B50] hover:bg-[#091A30] disabled:opacity-60 text-white text-sm font-medium transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Property Details'}
              </button>
            </div>

            {submitError && (
              <div className="p-4 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800" role="alert">
                {submitError}
              </div>
            )}

            {preparedSummary && (
              <div
                className="p-5 rounded-xl border border-[#102B50]/15 bg-[#EAF2FA]/60 space-y-4"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm text-[#263445] space-y-1">
                    {submittedToEndpoint ? (
                      <p className="font-semibold text-[#102B50]">
                        Thank you. Your property details have been submitted to SV Crowns Real Estate.
                      </p>
                    ) : (
                      <>
                        <p className="font-semibold text-[#102B50]">
                          Your property submission is validated and ready to share.
                        </p>
                        <p className="text-[#526275]">
                          No automated backend submission service is configured yet, so your details
                          were not stored on a server. Send them directly via WhatsApp or copy the
                          formatted summary below.
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <pre className="whitespace-pre-wrap text-xs text-[#263445] bg-white p-3.5 rounded-lg border border-[#102B50]/10 font-sans leading-relaxed">
                  {preparedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <WhatsAppButton message={preparedSummary} label="Send Details via WhatsApp" />
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#102B50]/15 hover:bg-[#EAF2FA] text-[#102B50] text-sm font-medium transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Side guidance column */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-xl bg-[#EAF2FA]/55 border border-[#102B50]/10 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#102B50]">
              How Seller Assistance Works
            </h2>
            <ol className="space-y-4 text-sm text-[#263445]">
              <li className="space-y-1">
                <span className="font-semibold text-[#102B50]">01. Share Property Details</span>
                <p className="text-[#526275] leading-relaxed">
                  Provide basic facts including locality, area, expected price, and category.
                </p>
              </li>
              <li className="space-y-1">
                <span className="font-semibold text-[#102B50]">02. Consultation &amp; Review</span>
                <p className="text-[#526275] leading-relaxed">
                  Our team reviews the submission with you to align presentation and pricing expectations.
                </p>
              </li>
              <li className="space-y-1">
                <span className="font-semibold text-[#102B50]">03. Buyer Enquiries</span>
                <p className="text-[#526275] leading-relaxed">
                  Interested buyers are coordinated cleanly with transparent updates throughout.
                </p>
              </li>
            </ol>
          </div>

          <div className="p-6 rounded-xl bg-[#102B50] text-white space-y-4">
            <h3 className="font-display text-2xl font-semibold text-white">
              Prefer Direct Enquiry?
            </h3>
            <p className="text-sm text-[#EAF2FA]/85 leading-relaxed">
              You can also share property photographs and location pins directly over WhatsApp.
            </p>
            <WhatsAppButton
              variant="outline-light"
              label="Share on WhatsApp"
              message="Hello SV Crowns Real Estate, I would like to sell a property in Patiala. Please let me know what details you require."
              className="w-full"
            />
          </div>
        </aside>
      </div>
    </>
  );
}
