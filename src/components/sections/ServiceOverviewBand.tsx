import React from 'react';
import { useTranslation } from 'react-i18next';
import { Zap, Droplets, Hammer, PaintRoller, Wind, HardHat } from 'lucide-react';

const ICONS = [Zap, Droplets, Hammer, PaintRoller, Wind, HardHat];

const ACCENTS = [
  'bg-sky-50 text-taskoo-blue border-sky-100',
  'bg-cyan-50 text-cyan-700 border-cyan-100',
  'bg-amber-50 text-amber-700 border-amber-100',
  'bg-orange-50 text-taskoo-orange-hover border-orange-100',
  'bg-teal-50 text-teal-700 border-teal-100',
  'bg-indigo-50 text-indigo-700 border-indigo-100',
];

export const ServiceOverviewBand: React.FC = () => {
  const { t } = useTranslation();
  const items = t('servicesBand.items', { returnObjects: true }) as Array<{
    title: string;
    tag: string;
  }>;

  return (
    <section
      id="services-overview"
      className="border-b border-taskoo-border bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-taskoo-blue">
              {t('servicesBand.eyebrow')}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-taskoo-navy sm:text-3xl">
              {t('servicesBand.title')}
            </h2>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <a
                key={item.title}
                href="#for-consumers"
                className="group flex flex-col justify-between rounded-2xl border border-taskoo-border bg-taskoo-surface/50 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-taskoo-blue/40 hover:bg-white hover:shadow-card"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent} transition-transform group-hover:scale-105`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-4">
                  <p className="font-display text-sm font-bold text-taskoo-navy">{item.title}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-taskoo-muted">{item.tag}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
