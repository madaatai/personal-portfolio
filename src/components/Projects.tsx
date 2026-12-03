import { Folder, Tag, PencilRuler } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          label={t.projects.label}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.projects.projects.map((project, i) => (
            <Reveal key={i} delay={i * 90}>
              <article className="group relative h-full flex flex-col rounded-3xl border border-charcoal-900/8 bg-cream-50 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal-900/10">
                <div
                  aria-hidden
                  className={`relative h-36 flex items-center justify-center ${
                    i % 3 === 0
                      ? 'bg-lavender-100'
                      : i % 3 === 1
                        ? 'bg-sand-200/70'
                        : 'bg-charcoal-900/5'
                  }`}
                >
                  <div
                    aria-hidden
                    className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-70 ${
                      i % 3 === 0 ? 'bg-lavender-300' : i % 3 === 1 ? 'bg-sand-300' : 'bg-charcoal-300'
                    }`}
                  />
                  <Folder
                    className="w-10 h-10 text-charcoal-900/25 group-hover:scale-110 transition-transform duration-300"
                    strokeWidth={1.25}
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-charcoal-500 bg-cream-50/90 border border-charcoal-900/10 rounded-full px-3 py-1">
                    <PencilRuler className="w-3 h-3" strokeWidth={1.75} />
                    {project.status}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-7">
                  <h3 className="font-display text-lg md:text-xl font-semibold text-charcoal-900 mb-3 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-charcoal-500 leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-charcoal-400 mb-2.5">
                      <Tag className="w-3 h-3" strokeWidth={1.75} />
                      {project.techLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, j) => (
                        <span
                          key={j}
                          className="text-xs text-charcoal-600 border border-charcoal-900/10 rounded-full px-3 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 text-sm text-charcoal-400 italic text-center">
            {t.projects.placeholderNote} — {t.projects.subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
