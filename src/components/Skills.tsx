import { Network, Code2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const icons = [Network, Code2, ShieldCheck];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 bg-cream-100/70 border-y border-charcoal-900/6"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          label={t.skills.label}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {t.skills.categories.map((category, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={i} delay={i * 90}>
                <article className="group h-full flex flex-col rounded-3xl border border-charcoal-900/8 bg-cream-50 p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-lavender-200/60 hover:border-lavender-300">
                  <div className="flex items-center gap-4 mb-5">
                    <span className="p-3 rounded-2xl bg-lavender-100 text-lavender-700 group-hover:bg-lavender-500 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-charcoal-900 leading-snug">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-charcoal-500 leading-relaxed mb-6">
                    {category.description}
                  </p>
                  <ul className="mt-auto space-y-2.5 border-t border-charcoal-900/8 pt-5">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm md:text-base text-charcoal-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-lavender-400 shrink-0" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={150}>
          <p className="mt-10 text-center text-sm text-charcoal-400 italic">{t.skills.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
