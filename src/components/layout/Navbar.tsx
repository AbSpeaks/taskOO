import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { TaskooLogo } from '../brand/TaskooLogo';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentLang = i18n.language === 'mr' ? 'mr' : 'en';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setLang = (lang: 'en' | 'mr') => {
    i18n.changeLanguage(lang);
  };

  const navItems = [
    { label: t('nav.services'), href: '#services-overview' },
    { label: t('nav.consumers'), href: '#for-consumers' },
    { label: t('nav.workers'), href: '#for-workers' },
    { label: t('nav.suppliers'), href: '#for-suppliers' },
    { label: t('nav.vision'), href: '#vision' },
  ];

  return (
    <header
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-taskoo-border/80 bg-white/95 backdrop-blur-md shadow-sm'
          : 'border-b border-taskoo-border/40 bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-taskoo-blue"
          aria-label="TASKOO"
        >
          <TaskooLogo variant="light" />
        </a>

        {/* Straightforward Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-taskoo-muted transition-colors hover:text-taskoo-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* EN | मराठी Switcher + CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-taskoo-border bg-taskoo-surface p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={currentLang === 'en'}
              className={`rounded-full px-2.5 py-1 transition-all ${
                currentLang === 'en'
                  ? 'bg-taskoo-navy text-white shadow-sm'
                  : 'text-taskoo-muted hover:text-taskoo-navy'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('mr')}
              aria-pressed={currentLang === 'mr'}
              className={`rounded-full px-2.5 py-1 transition-all ${
                currentLang === 'mr'
                  ? 'bg-taskoo-navy text-white shadow-sm'
                  : 'text-taskoo-muted hover:text-taskoo-navy'
              }`}
            >
              मराठी
            </button>
          </div>

          <a
            href="#join"
            className="hidden items-center gap-1.5 rounded-full bg-taskoo-navy px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-taskoo-navy-mid sm:inline-flex"
          >
            {t('nav.cta')}
            <ArrowUpRight className="h-3.5 w-3.5 text-taskoo-orange" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-taskoo-border text-taskoo-navy lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-taskoo-border bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-taskoo-navy hover:bg-taskoo-surface"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#join"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-taskoo-navy px-4 py-2.5 text-sm font-semibold text-white"
            >
              {t('nav.cta')}
              <ArrowUpRight className="h-4 w-4 text-taskoo-orange" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
