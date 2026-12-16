import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserPlus, Search, Store, PhoneCall, ArrowRight, MapPin } from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface HeroPortalProps {
  onOpenModal: (role: PortalRole) => void;
}

export const HeroPortal: React.FC<HeroPortalProps> = ({ onOpenModal }) => {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="border-b border-taskoo-border bg-gradient-to-b from-sky-50/80 to-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Plain-Spoken Worker Headline + 3 Big Portal Action Cards */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-taskoo-navy shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-taskoo-orange" />
              <span>{t('hero.badge')}</span>
            </div>

            <h1 className="mt-4 font-display text-2xl font-extrabold leading-snug text-taskoo-navy sm:text-4xl sm:leading-tight">
              {t('hero.headline')}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-taskoo-ink/80 sm:text-lg">
              {t('hero.supporting')}
            </p>

            {/* Primary Featured Box: Worker Registration (Highlighted like e-Shram / MAHABOCW) */}
            <div className="mt-6 rounded-xl border-2 border-taskoo-orange bg-white p-5 shadow-card">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <span className="inline-block rounded bg-orange-100 px-2 py-0.5 font-mono text-[11px] font-extrabold text-taskoo-orange-hover">
                    {t('hero.cards.worker.tag')}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-extrabold text-taskoo-navy">
                    {t('hero.cards.worker.title')}
                  </h2>
                  <p className="mt-1 text-sm text-taskoo-muted">
                    {t('hero.cards.worker.desc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('professional')}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-taskoo-orange px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-taskoo-orange-hover"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{t('hero.cards.worker.btn')}</span>
                </button>
              </div>
            </div>

            {/* Secondary 2 Portal Action Cards: Customers & Material Shops (Mahaswayam 3-way split) */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
                <div>
                  <span className="font-mono text-[11px] font-bold text-taskoo-blue">
                    {t('hero.cards.customer.tag')}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-taskoo-navy">
                    {t('hero.cards.customer.title')}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-taskoo-muted">
                    {t('hero.cards.customer.desc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('customer')}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-taskoo-blue px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-sky-700"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>{t('hero.cards.customer.btn')}</span>
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-300 bg-white p-4 shadow-sm">
                <div>
                  <span className="font-mono text-[11px] font-bold text-taskoo-navy">
                    {t('hero.cards.supplier.tag')}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-taskoo-navy">
                    {t('hero.cards.supplier.title')}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-taskoo-muted">
                    {t('hero.cards.supplier.desc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('supplier')}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-taskoo-navy px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-taskoo-navy-mid"
                >
                  <Store className="h-3.5 w-3.5" />
                  <span>{t('hero.cards.supplier.btn')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Relatable Worker Visual + Assisted Registration Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-taskoo-border bg-white shadow-card">
              <img
                src="/illustrations/story-worker.jpg"
                alt="Skilled worker receiving local work notifications on smartphone"
                className="aspect-[4/3] w-full border-b border-taskoo-border bg-white object-cover"
              />
              <div className="bg-taskoo-surface p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-taskoo-navy text-white">
                    <PhoneCall className="h-5 w-5 text-taskoo-orange" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-taskoo-navy">
                      {t('hero.helpCardTitle')}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-taskoo-muted">
                      {t('hero.helpCardDesc')}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-lg border border-taskoo-border bg-white px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-taskoo-muted">{t('hero.helpPhoneLabel')}:</span>
                  <span className="font-mono font-bold text-taskoo-navy">{t('hero.helpPhone')}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal('professional')}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-taskoo-navy bg-white px-4 py-2.5 text-xs font-bold text-taskoo-navy transition-colors hover:bg-taskoo-navy hover:text-white"
                >
                  <span>{t('hero.cards.worker.btn')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
