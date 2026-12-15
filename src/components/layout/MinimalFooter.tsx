import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { TaskooLogo } from '../brand/TaskooLogo';

interface MinimalFooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export const MinimalFooter: React.FC<MinimalFooterProps> = ({ onOpenLegal }) => {
  const { t } = useTranslation();

  return (
    <footer
      style={{ paddingBottom: 'calc(3rem + env(safe-area-inset-bottom))' }}
      className="border-t border-taskoo-border bg-taskoo-surface pt-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <TaskooLogo variant="light" />
            <p className="mt-3 font-mono text-xs font-semibold text-taskoo-navy">
              {t('footer.positioning')}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-taskoo-muted">
              <MapPin className="h-3.5 w-3.5 text-taskoo-orange" />
              {t('footer.location')}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-taskoo-navy">
              {t('footer.contactTitle')}
            </p>
            <div className="mt-3 space-y-2 text-xs text-taskoo-muted">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-taskoo-blue" />
                <a href="mailto:hello@taskoo.in" className="hover:text-taskoo-navy transition-colors">
                  {t('footer.email')}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-taskoo-blue" />
                <span>{t('footer.phone')}</span>
              </p>
            </div>
          </div>

          <nav className="md:col-span-3 flex flex-col gap-2 text-xs font-semibold text-taskoo-muted md:items-end">
            <a href="#services-overview" className="transition-colors hover:text-taskoo-navy">
              {t('nav.services')}
            </a>
            <a href="#for-consumers" className="transition-colors hover:text-taskoo-navy">
              {t('nav.consumers')}
            </a>
            <a href="#for-workers" className="transition-colors hover:text-taskoo-navy">
              {t('nav.workers')}
            </a>
            <a href="#for-suppliers" className="transition-colors hover:text-taskoo-navy">
              {t('nav.suppliers')}
            </a>
            <a href="#vision" className="transition-colors hover:text-taskoo-navy">
              {t('nav.vision')}
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-taskoo-border pt-6 text-xs text-taskoo-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Taskoo. {t('footer.rights')}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-taskoo-navy transition-colors"
            >
              {t('footer.privacy')}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-taskoo-navy transition-colors"
            >
              {t('footer.terms')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
