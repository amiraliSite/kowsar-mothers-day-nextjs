'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Github,
  Globe,
  Linkedin,
  Moon,
  Send,
  Sparkles,
  Sun,
} from 'lucide-react';
import { DICTIONARIES, type Lang, type ThemeMode } from '@/data/i18n';
import { CREATOR_BRAND, SOCIAL_LINKS } from '@/data/socials';
import { assetPath } from '@/lib/assetPath';
import PreloaderCurtain from './PreloaderCurtain';
import LuminousBackdrop from './LuminousBackdrop';
import GreetingCardStudio from './GreetingCardStudio';
import TributeWallSection from './TributeWallSection';
import MobileBottomNav from './MobileBottomNav';

export default function KowsarApp() {
  const [lang, setLang] = useState<Lang>('fa');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('sanctuary');

  const dict = DICTIONARIES[lang];

  // Sync HTML attributes for RTL/LTR & Tailwind dark mode
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Track active section on scroll for desktop & mobile nav
  useEffect(() => {
    const sectionIds = ['sanctuary', 'virtues', 'studio', 'tributes'];
    const handleScroll = () => {
      const y = window.scrollY + 240;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= y) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mx', `${x}%`);
    e.currentTarget.style.setProperty('--my', `${y}%`);
  };

  const toggleLanguage = () => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  const toggleTheme = () =>
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#10241C] dark:text-[#F6F1E7]">
      {!preloaderDone && (
        <PreloaderCurtain
          dict={dict}
          lang={lang}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      <LuminousBackdrop theme={theme} />

      {/* Desktop Top Header (3 zones) + Compact Mobile Micro-Header */}
      <header className="sticky top-0 z-30 border-b border-[#B6832C]/20 dark:border-[#E6BE74]/15 bg-[#FBF8F1]/82 dark:bg-[#060D0B]/80 backdrop-blur-xl transition-colors">
        <div className="mx-auto flex h-12 md:h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => navigateTo('sanctuary')}
            className="flex items-center gap-2.5 text-start cursor-pointer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#B6832C]/40 dark:border-[#E6BE74]/40 bg-[#B6832C]/12 dark:bg-[#E6BE74]/15 text-[#B6832C] dark:text-[#FBE6B2] shadow-[0_0_16px_rgba(230,190,116,0.22)]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-sm font-bold leading-tight text-[#10241C] dark:text-[#FBE6B2]">
                {dict.brandName}
              </span>
              <span className="hidden sm:block text-[10px] text-[#4A5E54] dark:text-[#98A99F]">
                {dict.brandSub}
              </span>
            </div>
          </button>

          {/* Desktop Centered Nav */}
          <nav
            aria-label="Desktop navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-[#B6832C]/20 dark:border-[#E6BE74]/15 bg-white/60 dark:bg-[#0B1613]/70 p-1"
          >
            {(
              [
                ['sanctuary', dict.nav.sanctuary],
                ['virtues', dict.nav.virtues],
                ['studio', dict.nav.studio],
                ['tributes', dict.nav.tributes],
              ] as const
            ).map(([id, label]) => {
              const active = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigateTo(id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#B6832C] dark:bg-[#E6BE74] text-white dark:text-[#07110D] shadow-sm'
                      : 'text-[#4A5E54] dark:text-[#B9C5BC] hover:text-[#10241C] dark:hover:text-[#F6F1E7]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Controls Zone: Language Toggle & Sun/Moon Theme Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language FA EN"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B6832C]/30 dark:border-[#E6BE74]/25 bg-white/75 dark:bg-[#0B1613]/85 px-3 py-1.5 text-xs font-semibold text-[#10241C] dark:text-[#FBE6B2] transition hover:border-[#B6832C] dark:hover:border-[#E6BE74] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#B6832C] dark:text-[#E6BE74]" />
              <span className="font-mono-tech">
                {lang === 'fa' ? 'EN' : 'فا'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle day or night theme"
              className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border border-[#B6832C]/30 dark:border-[#E6BE74]/25 bg-white/75 dark:bg-[#0B1613]/85 text-[#B6832C] dark:text-[#FBE6B2] shadow-sm transition hover:border-[#B6832C] dark:hover:border-[#E6BE74] cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SANCTUARY SECTION */}
        <section
          id="sanctuary"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:pt-16 sm:pb-28"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B6832C] dark:text-[#E6BE74]">
                <span className="h-1.5 w-6 rounded-full bg-[#B6832C] dark:bg-[#E6BE74]" />
                <span>{dict.hero.occasionLine}</span>
              </p>

              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] text-[#10241C] dark:text-[#F6F1E7] ${
                  lang === 'en' ? 'font-editorial-en' : ''
                }`}
              >
                <span className="block">{dict.hero.headlineStart}</span>
                <span className="mt-1 block bg-gradient-to-r from-[#B6832C] via-[#9E6E1F] to-[#134A39] dark:from-[#FFF0C4] dark:via-[#E6BE74] dark:to-[#D0A14E] bg-clip-text text-transparent">
                  {dict.hero.headlineAccent}
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#4A5E54] dark:text-[#C5D1C8]">
                {dict.hero.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigateTo('studio')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#B6832C] to-[#D8A64B] dark:from-[#E6BE74] dark:to-[#C9963D] px-6 py-3.5 text-sm font-bold text-white dark:text-[#07110D] shadow-[0_12px_32px_rgba(230,190,116,0.34)] transition hover:brightness-105 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{dict.hero.primaryCta}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('tributes')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-[#B6832C]/40 dark:border-[#E6BE74]/35 bg-white/70 dark:bg-[#0B1613]/75 px-6 py-3.5 text-sm font-semibold text-[#10241C] dark:text-[#F6F1E7] backdrop-blur-md transition hover:bg-[#B6832C]/10 dark:hover:bg-[#E6BE74]/15 cursor-pointer"
                >
                  <span>{dict.hero.secondaryCta}</span>
                </button>
              </div>

              {/* Luminous Verse Bar */}
              <div className="rounded-2xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-white/75 dark:bg-[#0B1613]/70 backdrop-blur-md p-4 sm:p-5 shadow-sm">
                <p className="text-sm sm:text-base font-semibold text-[#10241C] dark:text-[#FBE6B2]">
                  {dict.hero.poetryVerse}
                </p>
                <p className="mt-1 text-xs text-[#4A5E54] dark:text-[#98A99F]">
                  {dict.hero.poetryRef}
                </p>
              </div>
            </motion.div>

            {/* Luminous Arch Hero Sanctuary Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative flex items-center justify-center"
            >
              {/* Radiant Rotating Geometric Halo Behind Image */}
              <div className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#E6BE74]/25 via-transparent to-[#1D6B52]/25 blur-2xl animate-halo-breathe" />

              <div className="relative w-full overflow-hidden rounded-[28px] border border-[#B6832C]/40 dark:border-[#E6BE74]/35 bg-[#08120E] shadow-[0_30px_80px_rgba(0,0,0,0.35)] luminous-sweep">
                <img
                  src={assetPath('/images/hero-sanctuary.jpg')}
                  alt={dict.hero.headlineAccent}
                  className="aspect-[16/10] w-full object-cover transition duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D0B]/85 via-transparent to-transparent" />

                {/* Floating Medallion Inset */}
                <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between gap-3 rounded-2xl border border-[#E6BE74]/30 bg-[#07110D]/80 backdrop-blur-md px-4 py-3 text-[#F6F1E7]">
                  <div className="flex items-center gap-3">
                    <img
                      src={assetPath('/images/pearl-medallion.jpg')}
                      alt="Kowsar Medallion"
                      className="h-10 w-10 rounded-full object-cover border border-[#E6BE74]/60"
                    />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#FBE6B2]">
                        {dict.preloaderCalligraphy}
                      </p>
                      <p className="text-[11px] text-[#C5D1C8]">
                        {dict.brandSub}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* VIRTUES & LUMINOUS REFLECTIONS GALLERY */}
        <section
          id="virtues"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
        >
          <div className="mb-12 max-w-2xl">
            <p className={`text-xs font-semibold text-[#B6832C] dark:text-[#E6BE74] ${lang === 'en' ? 'font-mono-tech uppercase tracking-[0.2em]' : ''}`}>
              {dict.virtuesSection.eyebrow}
            </p>
            <h2
              className={`mt-2 text-2xl sm:text-4xl font-bold text-[#10241C] dark:text-[#F6F1E7] ${
                lang === 'en' ? 'font-editorial-en' : ''
              }`}
            >
              {dict.virtuesSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5E54] dark:text-[#B9C5BC]">
              {dict.virtuesSection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {dict.virtuesSection.items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onMouseMove={handleCardPointerMove}
                className="luminous-card group overflow-hidden rounded-3xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-white/85 dark:bg-[#0B1613]/85 backdrop-blur-xl shadow-lg"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={assetPath(item.image)}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D0B]/75 via-transparent to-transparent" />
                  <span className="absolute top-4 start-4 rounded-full border border-[#E6BE74]/45 bg-[#07110D]/80 px-3 py-1 text-[11px] font-semibold text-[#FBE6B2] backdrop-blur-md">
                    {item.tag}
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <div>
                    <h3 className="text-xl font-bold text-[#10241C] dark:text-[#F6F1E7]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-[#B6832C] dark:text-[#E6BE74] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4A5E54] dark:text-[#B9C5BC]">
                    {item.excerpt}
                  </p>
                  <blockquote className="border-s-2 border-[#B6832C] dark:border-[#E6BE74] ps-3 pt-0.5 text-xs sm:text-sm italic text-[#10241C] dark:text-[#FBE6B2]">
                    {item.quote}
                  </blockquote>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* INTERACTIVE GREETING CARD STUDIO */}
        <GreetingCardStudio dict={dict} lang={lang} />

        {/* SALAWAT COUNTER & TRIBUTE WALL */}
        <TributeWallSection dict={dict} lang={lang} />
      </main>

      {/* CREATOR FOOTER WITH GITHUB, TELEGRAM & LINKEDIN */}
      <footer className="relative z-10 border-t border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-[#F4EDE0]/90 dark:bg-[#050A08]/95 backdrop-blur-xl pt-12 pb-24 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2 max-w-md">
              <p className="text-base sm:text-lg font-bold text-[#10241C] dark:text-[#FBE6B2]">
                {dict.footer.blessing}
              </p>
              <p className="text-xs sm:text-sm text-[#4A5E54] dark:text-[#B9C5BC]">
                {dict.footer.signature}
              </p>
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#B6832C] dark:text-[#E6BE74]">
                {CREATOR_BRAND.name} ·{' '}
                {lang === 'fa' ? CREATOR_BRAND.roleFa : CREATOR_BRAND.roleEn}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium text-[#4A5E54] dark:text-[#98A99F]">
                {dict.footer.socialNote}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon =
                    item.id === 'github'
                      ? Github
                      : item.id === 'repo'
                      ? Code2
                      : item.id === 'telegram'
                      ? Send
                      : Linkedin;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#B6832C]/30 dark:border-[#E6BE74]/25 bg-white/80 dark:bg-[#0B1613]/90 px-3.5 py-2.5 text-xs font-medium text-[#10241C] dark:text-[#F6F1E7] transition hover:border-[#B6832C] dark:hover:border-[#E6BE74] hover:shadow-[0_0_18px_rgba(230,190,116,0.22)]"
                    >
                      <Icon className="h-4 w-4 text-[#B6832C] dark:text-[#E6BE74]" />
                      <span>{lang === 'fa' ? item.labelFa : item.labelEn}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#B6832C]/15 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4A5E54] dark:text-[#98A99F]">
            <span>{dict.footer.rights}</span>
            <span className="font-mono-tech">AMIR KING © 2026</span>
          </div>
        </div>
      </footer>

      {/* FIXED MOBILE BOTTOM TAB BAR */}
      <MobileBottomNav
        dict={dict}
        activeSection={activeSection}
        onNavigate={navigateTo}
      />
    </div>
  );
}
