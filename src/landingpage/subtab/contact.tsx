import { useEffect, useRef, useState } from 'react';
import BarsHeading from '../../components/BarsHeading';
import { emailService } from '../../services/emailService';
import {
  CONTACT_LIMITS,
  validateContact,
  validateContactField,
  type ContactErrors,
  type ContactFields,
} from '../../utils/contactValidation';
import { SITE } from '../../config/site';

type FieldName = keyof ContactFields;

const EMPTY_FORM: ContactFields = { name: '', email: '', subject: '', message: '' };

// Real people take a few seconds to fill the form; instant submissions are bots
const MIN_FILL_TIME_MS = 3000;

const FIELD_ORDER: FieldName[] = ['name', 'email', 'subject', 'message'];

const Contact = () => {
  const [formData, setFormData] = useState<ContactFields>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const startedAt = useRef(Date.now());
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  useEffect(() => {
    startedAt.current = Date.now();
  }, [sent]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as FieldName;
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSubmitError('');
    // Once a field has been visited, re-check it live so errors clear as soon as they're fixed
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateContactField(field, value) }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as FieldName;
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateContactField(field, e.target.value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const nextErrors = validateContact(formData);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    // Bot checks: hidden field filled in, or form submitted impossibly fast. Pretend it worked.
    if (honeypot || Date.now() - startedAt.current < MIN_FILL_TIME_MS) {
      setSent(true);
      return;
    }

    setLoading(true);
    setSubmitError('');
    try {
      await emailService.sendEmail(formData);
      setSent(true);
      setFormData(EMPTY_FORM);
      setTouched({});
      setErrors({});
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Failed to send message. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = (field: FieldName) =>
    `w-full px-3.5 py-2.5 rounded-lg bg-transparent border text-paper placeholder-muted/70 focus:border-bar-4 ${
      errors[field] ? 'border-red-300' : 'border-field'
    }`;

  const renderError = (field: FieldName) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-red-300">
        {errors[field]}
      </p>
    ) : null;

  const fieldA11y = (field: FieldName) => ({
    id: `contact-${field}`,
    name: field,
    value: formData[field],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
    ref: (el: HTMLInputElement | HTMLTextAreaElement | null) => {
      fieldRefs.current[field] = el;
    },
  });

  const messageLength = formData.message.trim().length;

  return (
    <div className="wrap py-10 sm:py-12">
      <BarsHeading word="talk" as="h1" className="mb-4" />
      <p className="mb-8 max-w-[62ch] text-[17px]">
        Have a question or want to work together? Feel free to get in touch with me.
      </p>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        {sent ? (
          <div role="status">
            <h2 className="text-[22px] leading-tight font-bold">Message sent</h2>
            <p className="mt-2 mb-3">Thanks for reaching out. I usually reply within 1–2 days.</p>
            <button type="button" onClick={() => setSent(false)} className="link py-2">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="relative space-y-4">
            {submitError && (
              <div role="alert" className="p-4 rounded-lg border border-red-300 text-red-200">
                {submitError}
              </div>
            )}

            {/* Honeypot: hidden from people and screen readers, bots tend to fill it */}
            <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block font-medium mb-1.5">
                  Name
                </label>
                <input
                  {...fieldA11y('name')}
                  type="text"
                  autoComplete="name"
                  maxLength={CONTACT_LIMITS.name.max}
                  placeholder="Your name"
                  className={fieldClass('name')}
                />
                {renderError('name')}
              </div>
              <div>
                <label htmlFor="contact-email" className="block font-medium mb-1.5">
                  Email
                </label>
                <input
                  {...fieldA11y('email')}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  maxLength={CONTACT_LIMITS.email.max}
                  placeholder="you@company.com"
                  className={fieldClass('email')}
                />
                {renderError('email')}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block font-medium mb-1.5">
                Subject
              </label>
              <input
                {...fieldA11y('subject')}
                type="text"
                maxLength={CONTACT_LIMITS.subject.max}
                placeholder="Job opportunity, project inquiry…"
                className={fieldClass('subject')}
              />
              {renderError('subject')}
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label htmlFor="contact-message" className="block font-medium">
                  Message
                </label>
                <span
                  className={`tabular-nums ${
                    messageLength > CONTACT_LIMITS.message.max * 0.9 ? 'text-amber-300' : 'text-muted'
                  }`}
                  aria-live="polite"
                >
                  {messageLength} / {CONTACT_LIMITS.message.max}
                </span>
              </div>
              <textarea
                {...fieldA11y('message')}
                rows={5}
                maxLength={CONTACT_LIMITS.message.max}
                placeholder="Tell me a bit about the role or project…"
                className={`${fieldClass('message')} block resize-y`}
              />
              {renderError('message')}
            </div>

            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="bar-button disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}

        <dl>
          <div className="py-3.5 border-t border-line">
            <dt className="text-muted">Email</dt>
            <dd><a href={`mailto:${SITE.email}`} className="link wrap-anywhere">{SITE.email}</a></dd>
          </div>
          <div className="py-3.5 border-t border-line">
            <dt className="text-muted">Phone</dt>
            <dd><a href={`tel:${SITE.phone}`} className="link">{SITE.phone}</a></dd>
          </div>
          <div className="py-3.5 border-t border-line">
            <dt className="text-muted">Location</dt>
            <dd>{SITE.location}</dd>
            <dd className="text-muted">University of Science and Technology of Southern Philippines</dd>
          </div>
          <div className="py-3.5 border-t border-line">
            <dt className="text-muted">Available for</dt>
            <dd>Freelance, web development projects, QA testing</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default Contact;
