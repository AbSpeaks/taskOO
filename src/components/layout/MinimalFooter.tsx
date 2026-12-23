import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import { TaskooLogo } from '../brand/TaskooLogo';

interface MinimalFooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export const MinimalFooter: React.FC<MinimalFooterProps> = ({ onOpenLegal }) => {
  const { t } = useTranslation();

  return (
    <footer
      style={{ paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom))' }}
      className="bg-taskoo-navy pt-12 text-slate-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <TaskooLogo variant="dark" />
            <p className="mt-3 text-sm font-semibold text-white">{t('footer.positioning')}</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-taskoo-orange" />
              {t('footer.location')}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-taskoo-orange">
              {t('footer.contactTitle')}
            </p>
            <div className="mt-3 space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2 leading-relaxed">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>{t('footer.honestContact')}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <a href="mailto:taskootechnologies@gmail.com" className="font-semibold text-white hover:underline">
                  {t('footer.email')}
                </a>
              </p>
            </div>
          </div>

          <nav className="flex flex-col gap-2 text-xs font-semibold text-slate-300 md:col-span-3 md:items-end">
            <a href="#hero" className="hover:text-white transition-colors">
              {t('nav.home')}
            </a>
            <a href="#trades" className="hover:text-white transition-colors">
              {t('nav.trades')}
            </a>
            <a href="#how-to-join" className="hover:text-white transition-colors">
              {t('nav.howToJoin')}
            </a>
            <a href="#coverage" className="hover:text-white transition-colors">
              {t('nav.trust')}
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Taskoo. {t('footer.rights')}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              {t('footer.privacy')}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              {t('footer.terms')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
