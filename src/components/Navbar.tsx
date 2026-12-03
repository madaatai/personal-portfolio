import { useEffect, useRef, useState } from 'react';
import { Menu, X, Globe, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { languages } from '../i18n/translations';
import { scrollToSection } from '../lib/scrollTo';

const sections = ['home', 'about', 'skills', 'projects', 'interests', 'goals', 'contact'] as const;
type SectionId = (typeof sections)[number];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [active, setActive] = useState<SectionId>('home');
  const langTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const closeLangMenu = (restoreFocus: boolean) => {
    setLangOpen(false);
    if (restoreFocus) langTriggerRef.current?.focus();
  };

  const onLangKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') closeLangMenu(true);
  };

  const labels: Record<SectionId, string> = {
    home: t.nav.home,
    about: t.nav.about,
    skills: t.nav.skills,
    projects: t.nav.projects,
    interests: t.nav.interests,
    goals: t.nav.goals,
    contact: t.nav.contact,
  };

  const go = (id: SectionId) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-cream-50/90 backdrop-blur-md border-b border-charcoal-900/8 shadow-[0_1px_20px_rgba(30,27,40,0.05)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between">
        <button
          onClick={() => go('home')}
          className="font-display text-lg md:text-xl font-semibold text-charcoal-900 tracking-tight hover:opacity-70 transition-opacity"
          aria-label="Madina Ataibekova — home"
        >
          Madina<span className="text-lavender-600">.</span>
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {sections.map((id) => (
            <button
              key={id}
              onClick={() => go(id)}
              className={`px-3 py-2 text-sm rounded-full transition-colors ${
                active === id
                  ? 'text-charcoal-900 font-medium bg-lavender-100'
                  : 'text-charcoal-500 hover:text-charcoal-900'
              }`}
            >
              {labels[id]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              ref={langTriggerRef}
              onClick={() => setLangOpen((v) => !v)}
              onKeyDown={onLangKeyDown}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-charcoal-700 rounded-full border border-charcoal-900/10 hover:bg-charcoal-900/5 transition-colors"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Change language"
            >
              <Globe className="w-4 h-4" strokeWidth={1.75} />
              <span className="hidden sm:inline font-medium">
                {languages.find((l) => l.code === lang)?.short}
              </span>
            </button>
            {langOpen && (
              <>
                <button
                  className="fixed inset-0 z-10 cursor-default"
                  aria-hidden
                  onClick={() => closeLangMenu(false)}
                  onKeyDown={onLangKeyDown}
                  tabIndex={-1}
                />
                <ul
                  className="absolute right-0 top-full mt-2 z-20 w-40 rounded-2xl border border-charcoal-900/10 bg-cream-50 shadow-lg shadow-charcoal-900/10 py-1.5"
                  role="listbox"
                  aria-label="Language"
                  onKeyDown={onLangKeyDown}
                >
                  {languages.map((l) => (
                    <li key={l.code}>
                      <button
                        onClick={() => {
                          setLang(l.code);
                          closeLangMenu(true);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-colors ${
                          l.code === lang
                            ? 'text-lavender-700 font-medium'
                            : 'text-charcoal-600 hover:bg-lavender-50'
                        }`}
                        role="option"
                        aria-selected={l.code === lang}
                      >
                        {l.label}
                        {l.code === lang && <Check className="w-4 h-4" strokeWidth={2} />}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 text-charcoal-800 rounded-full hover:bg-charcoal-900/5 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-charcoal-900/8 bg-cream-50/95 backdrop-blur-md">
          <div className="px-5 py-4 flex flex-col">
            {sections.map((id) => (
              <button
                key={id}
                onClick={() => go(id)}
                className={`text-left px-3 py-3 rounded-xl text-base transition-colors ${
                  active === id
                    ? 'text-lavender-700 font-medium bg-lavender-100'
                    : 'text-charcoal-600 hover:bg-charcoal-900/5'
                }`}
              >
                {labels[id]}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
