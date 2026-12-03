import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SocialLinks } from './SocialLinks';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent' }
  | { status: 'validated_no_backend'; mailtoHref: string; plainSummary: string }
  | { status: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please provide a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = PROFILE.contactFormEndpoint.trim();

    if (endpoint) {
      setSubmitState({ status: 'submitting' });
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!response.ok) {
          throw new Error('Failed to send message via configured endpoint.');
        }
        setSubmitState({ status: 'sent' });
        setValues(INITIAL_VALUES);
        setTouched({});
      } catch {
        setSubmitState({
          status: 'error',
          message:
            'Could not deliver through the configured form endpoint. Please email Sharan directly instead.',
        });
      }
      return;
    }

    const cleanName = values.name.trim();
    const cleanEmail = values.email.trim();
    const cleanSubject = values.subject.trim();
    const cleanMessage = values.message.trim();

    const bodyText = `From: ${cleanName} (${cleanEmail})\n\n${cleanMessage}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    setSubmitState({
      status: 'validated_no_backend',
      mailtoHref,
      plainSummary: `To: ${PROFILE.email}\nSubject: ${cleanSubject}\n${bodyText}`,
    });
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-lg border bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          eyebrow="Contact"
          title="Let's Work Together"
          description="I'm always open to discussing data analytics opportunities, collaborations, and interesting projects."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Contact Details & Quick Actions */}
          <div className="space-y-6 lg:col-span-5">
            <div className="theme-surface space-y-5 rounded-2xl border p-6 shadow-[var(--shadow-sm)] sm:p-7">
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block break-all text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] sm:text-base"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                    Phone
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-0.5 block text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] sm:text-base"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>
                  <SocialLinks variant="button" />
                </div>
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="theme-surface rounded-2xl border p-6 shadow-[var(--shadow-sm)] sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`${inputBaseClass} ${
                      errors.name ? 'border-[var(--danger)]' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--danger)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`${inputBaseClass} ${
                      errors.email ? 'border-[var(--danger)]' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--danger)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Data Analyst opportunity or project inquiry"
                  className={`${inputBaseClass} ${
                    errors.subject ? 'border-[var(--danger)]' : 'border-[var(--border)]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--danger)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about the role, project, or collaboration..."
                  className={`${inputBaseClass} resize-y ${
                    errors.message ? 'border-[var(--danger)]' : 'border-[var(--border)]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--danger)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {submitState.status === 'validated_no_backend' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Your message is validated and ready to send.
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        No automated email backend is configured on this static
                        site, so your message has not been sent automatically.
                        Launch your email app below or copy the formatted message.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={submitState.mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-hover)]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopySummary(submitState.plainSummary)}
                          className="theme-surface inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {submitState.status === 'sent' && (
                <p
                  role="status"
                  className="mt-5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-sm font-medium text-[var(--text-primary)]"
                >
                  Thank you! Your message has been delivered.
                </p>
              )}

              {submitState.status === 'error' && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-[var(--danger)]/40 bg-[var(--danger)]/10 p-4 text-sm font-medium text-[var(--danger)]"
                >
                  {submitState.message}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitState.status === 'submitting'
                      ? 'Sending...'
                      : 'Prepare Message'}
                  </span>
                </button>
                <span className="text-xs text-[var(--text-secondary)]">
                  Direct email: {PROFILE.email}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
