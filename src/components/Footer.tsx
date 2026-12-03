import { ArrowUp, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { scrollToSection } from '../lib/scrollTo';

const navKeys = ['home', 'about', 'skills', 'projects', 'interests', 'goals', 'contact'] as const;

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const go = (id: string) => scrollToSection(id);

  return (
    <footer className="relative border-t border-charcoal-900/10 bg-cream-100">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold text-charcoal-900 mb-3">
              Madina<span className="text-lavender-600">.</span>
            </p>
            <p className="text-charcoal-500 leading-relaxed max-w-sm text-sm md:text-base">
              {t.footer.tagline}
            </p>
            <p className="mt-5 flex items-center gap-2 text-xs text-charcoal-400">
              <Sparkles className="w-3.5 h-3.5 text-lavender-500" strokeWidth={1.75} />
              {t.footer.builtWith}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal-400 mb-4">
              {t.footer.navigate}
            </p>
            <ul className="space-y-2.5">
              {navKeys.map((key) => (
                <li key={key}>
                  <button
                    onClick={() => go(key)}
                    className="text-sm text-charcoal-600 hover:text-lavender-700 transition-colors"
                  >
                    {t.nav[key]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start md:items-end justify-between gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-2 text-sm text-charcoal-600 hover:text-lavender-700 transition-colors"
            >
              {t.footer.backToTop}
              <span className="p-2 rounded-full border border-charcoal-900/10 group-hover:-translate-y-0.5 group-hover:border-lavender-400 transition-all">
                <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
              </span>
            </button>
            <p className="text-xs text-charcoal-400 md:text-right">
              © {year} Madina Ataibekova. {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
