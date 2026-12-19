import { useState, type FormEvent } from 'react';
import { Check, Copy, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { sanitizeText } from '../utils/formatters';
import { WhatsAppButton } from './WhatsAppButton';

interface ContactFormProps {
  defaultSubject?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactForm({ defaultSubject = '' }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    subject: defaultSubject,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [submittedToEndpoint, setSubmittedToEndpoint] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (data.email.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (data.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const buildSummary = (data: FormValues) => {
    const lines = [
      'Hello SV Crowns Real Estate,',
      `Name: ${sanitizeText(data.name)}`,
      `Phone: ${sanitizeText(data.phone)}`,
      data.email.trim() ? `Email: ${sanitizeText(data.email)}` : null,
      data.subject.trim() ? `Enquiry About: ${sanitizeText(data.subject)}` : null,
      `Message: ${sanitizeText(data.message)}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSubmittedToEndpoint(false);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const summary = buildSummary(values);

    // If an integration endpoint is configured, attempt real submission.
    if (siteConfig.formEndpointUrl) {
      setSubmitting(true);
      try {
        const res = await fetch(siteConfig.formEndpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: sanitizeText(values.name),
            phone: sanitizeText(values.phone),
            email: sanitizeText(values.email),
            subject: sanitizeText(values.subject),
            message: sanitizeText(values.message),
          }),
        });
        if (!res.ok) {
          throw new Error('Server rejected submission.');
        }
        setSubmittedToEndpoint(true);
        setPreparedSummary(summary);
      } catch {
        setSubmitError(
          'Could not reach the configured submission service. You can still send your validated enquiry directly via WhatsApp below.'
        );
        setPreparedSummary(summary);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Never pretend a form was sent when no submission service is configured.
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

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#102B50]">
            Full Name <span className="text-[#A68443]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your full name"
            className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
          />
          {errors.name && (
            <p id="contact-name-error" className="text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#102B50]">
            Phone Number <span className="text-[#A68443]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            placeholder="+91 98XXXXXXXX"
            className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none tabular-nums"
          />
          {errors.phone && (
            <p id="contact-phone-error" className="text-xs text-red-700" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#102B50]">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="block text-sm font-medium text-[#102B50]">
            Topic or Property Reference
          </label>
          <input
            id="contact-subject"
            type="text"
            value={values.subject}
            onChange={(e) => update('subject', e.target.value)}
            placeholder="Buying, selling, or general enquiry"
            className="w-full h-11 px-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#102B50]">
          Message <span className="text-[#A68443]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell us what kind of property you are looking to buy, rent, or sell in Patiala."
          className="w-full p-3.5 text-sm bg-white border border-[#102B50]/20 rounded-lg text-[#263445] placeholder:text-[#526275]/65 focus:border-[#102B50] focus:outline-none resize-y"
        />
        {errors.message && (
          <p id="contact-message-error" className="text-xs text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#102B50] hover:bg-[#091A30] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
        >
          {submitting ? 'Sending...' : 'Prepare Enquiry'}
        </button>
        <WhatsAppButton
          variant="secondary"
          label="Enquire on WhatsApp"
          message={preparedSummary ?? undefined}
        />
      </div>

      {submitError && (
        <div
          className="p-4 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800"
          role="alert"
        >
          {submitError}
        </div>
      )}

      {preparedSummary && (
        <div
          className="p-5 rounded-xl border border-[#102B50]/15 bg-[#EAF2FA]/60 space-y-3"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-[#263445] space-y-1">
              {submittedToEndpoint ? (
                <p className="font-semibold text-[#102B50]">
                  Thank you. Your enquiry has been sent to SV Crowns Real Estate.
                </p>
              ) : (
                <>
                  <p className="font-semibold text-[#102B50]">
                    Your enquiry is validated and ready to send.
                  </p>
                  <p className="text-[#526275]">
                    No automated backend email service is connected yet, so nothing has been transmitted automatically. Please send this message using WhatsApp or copy it below.
                  </p>
                </>
              )}
            </div>
          </div>

          <pre className="whitespace-pre-wrap text-xs text-[#263445] bg-white p-3.5 rounded-lg border border-[#102B50]/10 font-sans leading-relaxed">
            {preparedSummary}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <WhatsAppButton message={preparedSummary} label="Send via WhatsApp" />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#102B50] bg-white border border-[#102B50]/15 hover:bg-[#EAF2FA] rounded-lg transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#102B50]" aria-hidden="true" />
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
  );
}
