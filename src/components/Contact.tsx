import { ShieldCheck, Info } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useLanguage();
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) next.name = t.contact.errors.name;
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = t.contact.errors.email;
    if (values.message.trim().length < 10) next.message = t.contact.errors.message;
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      setValues({ name: '', email: '', message: '' });
    } else {
      setSubmitted(false);
    }
  };

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-2xl border bg-cream-50 px-4 py-3 text-sm md:text-base text-charcoal-900 placeholder:text-charcoal-300 transition-colors focus:outline-none focus:ring-2 focus:ring-lavender-400 ${
      hasError ? 'border-red-400' : 'border-charcoal-900/12 focus:border-lavender-400'
    }`;

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-cream-100/70 border-t border-charcoal-900/6"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          label={t.contact.label}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-3xl border border-charcoal-900/8 bg-cream-50 p-8 md:p-10"
              aria-labelledby="contact-form-title"
            >
              <p
                id="contact-form-title"
                className="inline-flex items-center gap-2 text-xs font-medium text-charcoal-600 bg-lavender-100/70 border border-lavender-200 rounded-full px-4 py-1.5 mb-8"
              >
                <Info className="w-3.5 h-3.5 text-lavender-700" strokeWidth={1.75} />
                {t.contact.formBadge}
              </p>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-charcoal-800 mb-2"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    placeholder={t.contact.namePlaceholder}
                    className={fieldClass(Boolean(errors.name))}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-2 text-xs text-red-600" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-charcoal-800 mb-2"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    placeholder={t.contact.emailPlaceholder}
                    className={fieldClass(Boolean(errors.email))}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-2 text-xs text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-charcoal-800 mb-2"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    placeholder={t.contact.messagePlaceholder}
                    className={`${fieldClass(Boolean(errors.message))} resize-y`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-2 text-xs text-red-600"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-full bg-charcoal-900 text-cream-50 px-8 py-3.5 text-sm font-medium transition-all hover:bg-charcoal-800 hover:shadow-lg hover:shadow-charcoal-900/20 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-lavender-400 focus:ring-offset-2"
                >
                  {t.contact.submitLabel}
                </button>

                <div aria-live="polite">
                  {submitted && (
                    <p className="rounded-2xl bg-lavender-100 border border-lavender-200 px-4 py-3 text-sm text-charcoal-800">
                      {t.contact.successMessage}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-3xl border border-lavender-200 bg-lavender-50 p-8 md:p-10 flex flex-col">
              <p className="flex items-center gap-2.5 font-display text-lg md:text-xl font-semibold text-charcoal-900 mb-4">
                <ShieldCheck className="w-5 h-5 text-lavender-600" strokeWidth={1.75} />
                {t.contact.noteLabel}
              </p>
              <p className="text-sm md:text-base text-charcoal-600 leading-relaxed flex-1">
                {t.contact.note}
              </p>
              <p className="mt-8 text-xs text-charcoal-400 italic border-t border-lavender-200 pt-5">
                {t.contact.privacy}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
