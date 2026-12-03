import { GraduationCap, MapPin, CalendarDays, BookOpen } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading label={t.about.label} title={t.about.title} />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-lg md:text-xl text-charcoal-600 leading-relaxed mb-5">
                {t.about.bio}
              </p>
              <p className="text-base md:text-lg text-charcoal-500 leading-relaxed mb-10">
                {t.about.bioExtra}
              </p>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal-400 mb-6">
                {t.about.educationLabel}
              </p>
              <ol className="relative border-l-2 border-lavender-200 space-y-10 ml-2">
                {t.about.timeline.map((item, i) => (
                  <li key={i} className="relative pl-8">
                    <span className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-cream-50 border-2 border-lavender-400 flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-lavender-500" />
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-charcoal-900 mb-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-lavender-700 font-medium mb-2">{item.period}</p>
                    <p className="text-sm md:text-base text-charcoal-500 leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="lg:pt-10">
            <Reveal delay={200}>
              <div className="rounded-3xl bg-cream-100 border border-charcoal-900/8 p-7 md:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal-400 mb-6">
                  {t.about.factsTitle}
                </p>
                <ul className="space-y-5">
                  {t.about.facts.map((fact, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="mt-0.5 p-2 rounded-xl bg-lavender-100 text-lavender-700">
                        {i === 0 && <GraduationCap className="w-4 h-4" strokeWidth={1.75} />}
                        {i === 1 && <BookOpen className="w-4 h-4" strokeWidth={1.75} />}
                        {i === 2 && <CalendarDays className="w-4 h-4" strokeWidth={1.75} />}
                        {i === 3 && <MapPin className="w-4 h-4" strokeWidth={1.75} />}
                      </span>
                      <div>
                        <p className="text-xs text-charcoal-400 uppercase tracking-wide">
                          {fact.label}
                        </p>
                        <p className="text-sm md:text-base font-medium text-charcoal-800">
                          {fact.value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
