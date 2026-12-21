import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/studioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { DatePickerField } from './DatePickerField';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  eventDate: '',
  message: '',
};

interface EnquiryFormProps {
  /** Unique prefix for field IDs so inline & modal forms never collide in the DOM */
  idPrefix?: string;
  /** Whether to animate rows in 3D on mount (used inside the floating tab) */
  animateRows3D?: boolean;
  /** Whether to focus the Name input when mounted */
  autoFocusName?: boolean;
  /** Visual container classes */
  className?: string;
  /** Show corner sheen sweep inside the form */
  showSheen?: boolean;
}

export function EnquiryForm({
  idPrefix = 'enquiry',
  animateRows3D = false,
  autoFocusName = false,
  className = '',
  showSheen = false,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'validated-handoff'>('idle');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (!autoFocusName) return;
    const timer = window.setTimeout(
      () => {
        nameInputRef.current?.focus({ preventScroll: true });
      },
      prefersReducedMotion ? 80 : 380
    );
    return () => window.clearTimeout(timer);
  }, [autoFocusName, prefersReducedMotion]);

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!v.name.trim() || v.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,18}$/.test(v.phone.trim())) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (!v.service) {
      next.service = 'Please select one of our studio services.';
    }
    if (!v.eventDate) {
      next.eventDate = 'Please choose an approximate event or shoot date.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
    }
  };

  const buildFormattedBody = (v: FormValues) => {
    const lines = [
      `Hello ${STUDIO_INFO.fullName},`,
      '',
      `Name: ${v.name.trim()}`,
      ...(v.email.trim() ? [`Email: ${v.email.trim()}`] : []),
      `Phone: ${v.phone.trim()}`,
      `Service: ${v.service}`,
      `Preferred Date: ${v.eventDate}`,
    ];
    if (v.message.trim()) {
      lines.push('', 'Project Details:', v.message.trim());
    }
    return lines.join('\n');
  };

  const formattedBody = buildFormattedBody(values);

  const mailtoHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Enquiry: ${values.service || 'Photography'} — ${values.name || 'New Client'}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    formattedBody
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    // No backend/WhatsApp Business API is configured in this static portfolio,
    // so open WhatsApp immediately with the pre-filled message addressed to the studio number
    // and also render a validated handoff panel in case a popup blocker intercepts the tab.
    setSubmitState('validated-handoff');
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full bg-[var(--bg-secondary)] border px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors';

  const rowMotion = (index: number) =>
    animateRows3D && !prefersReducedMotion
      ? {
          initial: { opacity: 0, rotateX: 16, z: -28, y: 16 },
          animate: { opacity: 1, rotateX: 0, z: 0, y: 0 },
          transition: {
            duration: 0.56,
            delay: 0.14 + index * 0.065,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        }
      : {};

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ transformStyle: 'preserve-3d' }}
      className={`relative border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-10 space-y-6 ${className}`}
    >
      {showSheen && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-20"
        >
          <div className="absolute inset-y-0 left-0 w-1/2 enquiry-sheen" />
        </div>
      )}

      <motion.div
        {...rowMotion(0)}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 grid sm:grid-cols-2 gap-6"
      >
        <div className="enquiry-field-3d">
          <label
            htmlFor={`${idPrefix}-name`}
            className="block font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2 transition-colors"
          >
            Name *
          </label>
          <input
            ref={nameInputRef}
            id={`${idPrefix}-name`}
            type="text"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your full name"
            className={`${inputBase} ${
              errors.name ? 'border-red-400' : 'border-[var(--border-subtle)]'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="enquiry-field-3d">
          <label
            htmlFor={`${idPrefix}-email`}
            className="block font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2 transition-colors"
          >
            Email (Optional)
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            className={`${inputBase} ${
              errors.email ? 'border-red-400' : 'border-[var(--border-subtle)]'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </motion.div>

      <motion.div
        {...rowMotion(1)}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 grid sm:grid-cols-2 gap-6"
      >
        <div className="enquiry-field-3d">
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2 transition-colors"
          >
            Phone *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 00000 00000"
            className={`${inputBase} ${
              errors.phone ? 'border-red-400' : 'border-[var(--border-subtle)]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div className="enquiry-field-3d">
          <label
            htmlFor={`${idPrefix}-service`}
            className="block font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2 transition-colors"
          >
            Required Service *
          </label>
          <select
            id={`${idPrefix}-service`}
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className={`${inputBase} ${
              errors.service ? 'border-red-400' : 'border-[var(--border-subtle)]'
            }`}
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => {
              const label = s.slug === 'cinema' ? 'Other Events' : s.name;
              return (
                <option key={s.slug} value={label}>
                  {s.index} — {label}
                </option>
              );
            })}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.service}</span>
            </p>
          )}
        </div>
      </motion.div>

      <motion.div
        {...rowMotion(2)}
        style={{ transformStyle: 'preserve-3d' }}
        className={`enquiry-field-3d relative ${isCalendarOpen ? 'z-30' : 'z-10'}`}
      >
        <label
          htmlFor={`${idPrefix}-date`}
          className="block font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2 transition-colors"
        >
          Event / Project Date *
        </label>
        <DatePickerField
          id={`${idPrefix}-date`}
          value={values.eventDate}
          onChange={(val) => handleChange('eventDate', val)}
          hasError={Boolean(errors.eventDate)}
          inputClassName={inputBase}
          onOpenChange={setIsCalendarOpen}
        />
        {errors.eventDate && (
          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.eventDate}</span>
          </p>
        )}
      </motion.div>

      <motion.div
        {...rowMotion(3)}
        style={{ transformStyle: 'preserve-3d' }}
        className="enquiry-field-3d relative z-10"
      >
        <label
          htmlFor={`${idPrefix}-message`}
          className="block font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2 transition-colors"
        >
          Message (Optional)
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Share your venue, dates, vision, or brand requirements..."
          className={`${inputBase} resize-y border-[var(--border-subtle)]`}
        />
      </motion.div>

      <motion.div {...rowMotion(4)} style={{ transformStyle: 'preserve-3d' }} className="relative z-10">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 font-lemon text-[10px] uppercase tracking-[0.2em] font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send via WhatsApp</span>
        </button>
      </motion.div>

      {submitState === 'validated-handoff' && (
        <div
          role="status"
          className="relative z-10 p-5 border border-[var(--border-strong)] bg-[var(--bg-primary)] space-y-3"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                WhatsApp opened with your enquiry details
              </p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Press Send in WhatsApp to deliver your message to {STUDIO_INFO.whatsappDisplay}.
                If it didn&apos;t open automatically, use the button below or email us instead:
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 font-lemon text-[9.5px] uppercase tracking-[0.16em] bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send via WhatsApp</span>
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 font-lemon text-[9.5px] uppercase tracking-[0.16em] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Open Email Client</span>
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
