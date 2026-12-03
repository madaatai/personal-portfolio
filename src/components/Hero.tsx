import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';
import { scrollToSection } from '../lib/scrollTo';

export default function Hero() {
  const { t } = useLanguage();

  const go = (id: string) => scrollToSection(id);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Abstract decorative shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-lavender-200/50 blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-sand-200/60 blur-3xl" />
        <div className="absolute bottom-16 right-1/4 w-40 h-40 rotate-12 rounded-[2.5rem] border border-lavender-300/60" />
        <div className="absolute top-24 left-[12%] w-16 h-16 rounded-full bg-lavender-300/50 animate-float" />
        <div className="absolute bottom-32 left-[8%] w-24 h-1.5 rounded-full bg-charcoal-900/10 rotate-[-24deg]" />
        <div className="absolute top-1/2 right-[8%] hidden md:block w-3 h-3 rounded-full bg-lavender-500/60 animate-float [animation-delay:1.2s]" />
        <svg
          className="absolute bottom-10 right-[10%] w-40 h-40 text-lavender-400/50 hidden md:block"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden
        >
          <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 5" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.75" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8 w-full pt-24 pb-20">
        <div className="max-w-3xl">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs md:text-sm font-medium tracking-[0.18em] uppercase text-lavender-700 bg-lavender-100/70 border border-lavender-200 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-lavender-500" />
              KBTU · Information Systems
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-display text-[2.75rem] leading-[1.05] md:text-7xl font-semibold text-charcoal-900 tracking-tight mb-6">
              {t.hero.greeting.includes("I'm") ? (
                <>
                  {t.hero.greeting.split("I'm")[0]}
                  <span className="text-lavender-600">I'm</span>
                  {t.hero.greeting.split("I'm")[1]}
                </>
              ) : (
                t.hero.greeting
              )}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-lg md:text-xl text-charcoal-600 font-medium mb-5">
              {t.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p className="text-base md:text-lg text-charcoal-500 leading-relaxed max-w-xl mb-10">
              {t.hero.intro}
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => go('projects')}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-900 text-cream-50 px-7 py-3.5 text-sm font-medium transition-all hover:bg-charcoal-800 hover:shadow-lg hover:shadow-charcoal-900/20 hover:-translate-y-0.5"
              >
                {t.hero.primaryCta}
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </button>
              <button
                onClick={() => go('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal-900/15 bg-cream-50/60 px-7 py-3.5 text-sm font-medium text-charcoal-800 transition-all hover:border-lavender-400 hover:bg-lavender-50 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" strokeWidth={1.75} />
                {t.hero.secondaryCta}
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <button
        onClick={() => go('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal-400 hover:text-lavender-700 transition-colors"
        aria-label={t.hero.scrollHint}
      >
        <span className="text-[11px] tracking-[0.2em] uppercase">{t.hero.scrollHint}</span>
        <ArrowDown className="w-4 h-4 animate-bounce" strokeWidth={1.75} />
      </button>
    </section>
  );
}
