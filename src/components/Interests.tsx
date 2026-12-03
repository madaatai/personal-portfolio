import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const dotPatterns = [
  'bg-lavender-200',
  'bg-sand-300',
  'bg-charcoal-300',
  'bg-lavender-300',
  'bg-sand-200',
];

export default function Interests() {
  const { t } = useLanguage();

  return (
    <section
      id="interests"
      className="relative py-24 md:py-32 bg-cream-100/70 border-y border-charcoal-900/6"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          label={t.interests.label}
          title={t.interests.title}
          subtitle={t.interests.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.interests.items.map((item, i) => (
            <Reveal key={i} delay={(i % 3) * 70}>
              <article className="h-full rounded-3xl border border-charcoal-900/8 bg-cream-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-lavender-200/50">
                <span
                  className={`block w-10 h-10 rounded-2xl ${dotPatterns[i % dotPatterns.length]} mb-5`}
                  aria-hidden
                />
                <h3 className="font-display text-base md:text-lg font-semibold text-charcoal-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal-500 leading-relaxed">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
