import { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Goals from './components/Goals';
import Contact from './components/Contact';
import Footer from './components/Footer';

function PageMeta() {
  const { lang, t } = useLanguage();

  useEffect(() => {
    document.title = t.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t.meta.description);
  }, [lang, t]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <PageMeta />
      <div className="min-h-screen bg-cream-50 text-charcoal-900 antialiased">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Interests />
          <Goals />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
