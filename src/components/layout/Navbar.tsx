import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, UserPlus, Megaphone } from 'lucide-react';
import { TaskooLogo } from '../brand/TaskooLogo';
import { AppLanguage } from '../../i18n';

export type PortalRole = 'professional' | 'customer' | 'supplier';

interface NavbarProps {
  onOpenModal: (role: PortalRole, preselectedCategory?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');

  const currentLang: AppLanguage =
    i18n.language === 'mr' ? 'mr' : i18n.language === 'hi' ? 'hi' : 'en';

  useEffect(() => {
    const px = fontScale === 'sm' ? '14px' : fontScale === 'lg' ? '18px' : '16px';
    document.documentElement.style.fontSize = px;
  }, [fontScale]);

  const setLang = (lang: AppLanguage) => {
    i18n.changeLanguage(lang);
  };

  const navItems = [
    { label: t('nav.home'), href: '#hero' },
    { label: t('nav.trades'), href: '#trades' },
    { label: t('nav.howToJoin'), href: '#how-to-join' },
    { label: t('nav.suppliers'), href: '#three-groups' },
    { label: t('nav.trust'), href: '#coverage' },
  ];

  const langOptions: Array<{ code: AppLanguage; label: string }> = [
    { code: 'mr', label: 'मराठी' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'en', label: 'English' },
  ];

  return (
    <header
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
      className="sticky top-0 z-40 w-full bg-white shadow-sm"
    >
      {/* Top Accessibility & Large Language Switcher Bar */}
      <div className="bg-taskoo-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <span className="hidden truncate font-medium text-slate-200 sm:inline">
            {t('utility.portalTag')}
          </span>

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
            {/* A- A A+ Font Size Controls */}
            <div
              className="hidden items-center gap-1 border-r border-white/20 pr-3 md:inline-flex"
              aria-label={t('utility.fontSizeLabel')}
            >
              <button
                type="button"
                onClick={() => setFontScale('sm')}
                aria-pressed={fontScale === 'sm'}
                className={`rounded px-2 py-0.5 text-xs font-bold transition-colors ${
                  fontScale === 'sm' ? 'bg-white text-taskoo-navy' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontScale('md')}
                aria-pressed={fontScale === 'md'}
                className={`rounded px-2 py-0.5 text-xs font-bold transition-colors ${
                  fontScale === 'md' ? 'bg-white text-taskoo-navy' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontScale('lg')}
                aria-pressed={fontScale === 'lg'}
                className={`rounded px-2 py-0.5 text-sm font-bold transition-colors ${
                  fontScale === 'lg' ? 'bg-white text-taskoo-navy' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                A+
              </button>
            </div>

            {/* Large Language Switcher (मराठी / हिंदी / English) */}
            <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
              <span className="text-xs font-semibold text-slate-300 sm:hidden">
                {t('utility.langLabel')}:
              </span>
              <div
                role="group"
                aria-label="Language switcher"
                className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/10 p-1"
              >
                {langOptions.map((opt) => {
                  const active = currentLang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      aria-pressed={active}
                      className={`rounded-md px-3 py-1 text-xs font-extrabold transition-colors sm:px-3.5 sm:text-sm ${
                        active
                          ? opt.code === 'en'
                            ? 'bg-white text-taskoo-navy'
                            : 'bg-taskoo-orange text-white shadow-sm'
                          : 'text-white hover:bg-white/15'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-taskoo-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-taskoo-blue"
            aria-label="Taskoo"
          >
            <TaskooLogo variant="light" />
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-taskoo-navy transition-colors hover:text-taskoo-blue"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenModal('professional')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-taskoo-orange px-3.5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-taskoo-orange-hover sm:px-4 sm:text-sm"
            >
              <UserPlus className="h-4 w-4 shrink-0" />
              <span>{t('nav.cta')}</span>
            </button>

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
      </div>

      {/* Clear Free-to-Join Notice Strip */}
      <div className="border-b border-orange-200 bg-orange-50">
        <div className="mx-auto flex max-w-6xl items-center gap-2.5 px-4 py-2 text-xs text-taskoo-navy sm:px-6 lg:px-8">
          <span className="inline-flex shrink-0 items-center gap-1 rounded bg-taskoo-orange px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase text-white">
            <Megaphone className="h-3 w-3" />
            {t('notice.label')}
          </span>
          <p className="font-medium leading-snug">{t('notice.text')}</p>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-taskoo-border bg-white px-4 pb-4 pt-2 shadow-md lg:hidden">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-taskoo-navy hover:bg-taskoo-surface"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
