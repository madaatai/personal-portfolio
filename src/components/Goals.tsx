import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Goals() {
  const { t } = useLanguage();

  return (
    <section id="goals" className="relative py-24 md:py-32 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-0 w-[24rem] h-[24rem] rounded-full bg-lavender-100/70 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          label={t.goals.label}
          title={t.goals.title}
          subtitle={t.goals.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {t.goals.goals.map((goal, i) => (
            <Reveal key={i} delay={i * 80}>
              <article className="group relative h-full rounded-3xl border border-charcoal-900/8 bg-cream-50 p-7 md:p-8 transition-all duration-300 hover:border-lavender-300 hover:shadow-lg hover:shadow-lavender-200/50">
                <span
                  className="absolute top-7 right-7 font-display text-5xl font-semibold text-lavender-100 select-none group-hover:text-lavender-200 transition-colors"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="relative font-display text-lg md:text-xl font-semibold text-charcoal-900 mb-3 pr-16 leading-snug">
                  {goal.title}
                </h3>
                <p className="relative text-sm md:text-base text-charcoal-500 leading-relaxed flex items-start gap-2">
                  <ArrowRight
                    className="w-4 h-4 mt-1 shrink-0 text-lavender-500"
                    strokeWidth={1.75}
                  />
                  {goal.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
