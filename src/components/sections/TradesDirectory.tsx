import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Droplets,
  Zap,
  PaintRoller,
  HardHat,
  Hammer,
  Users,
  Truck,
  Sparkles,
  Wind,
  Briefcase,
  ArrowRight,
} from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface TradesDirectoryProps {
  onOpenModal: (role: PortalRole, preselectedCategory?: string) => void;
}

const TRADE_ICONS = [
  Droplets,
  Zap,
  PaintRoller,
  HardHat,
  Hammer,
  Users,
  Truck,
  Sparkles,
  Wind,
  Briefcase,
];

export const TradesDirectory: React.FC<TradesDirectoryProps> = ({ onOpenModal }) => {
  const { t } = useTranslation();
  const trades = t('trades.list', { returnObjects: true }) as Array<{
    id: string;
    title: string;
    sub: string;
  }>;

  return (
    <section id="trades" className="border-b border-taskoo-border bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-l-4 border-taskoo-orange pl-4">
          <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-taskoo-blue">
            {t('trades.eyebrow')}
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy sm:text-3xl">
            {t('trades.title')}
          </h2>
          <p className="mt-1.5 text-sm text-taskoo-muted sm:text-base">{t('trades.subtitle')}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {trades.map((trade, idx) => {
            const Icon = TRADE_ICONS[idx % TRADE_ICONS.length];
            return (
              <button
                key={trade.id}
                type="button"
                onClick={() => onOpenModal('professional', trade.title)}
                className="group flex flex-col justify-between rounded-xl border border-taskoo-border bg-taskoo-surface p-3.5 text-left transition-all hover:border-taskoo-orange hover:bg-white hover:shadow-card sm:p-4"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-taskoo-navy group-hover:border-orange-200 group-hover:bg-orange-50 group-hover:text-taskoo-orange-hover">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-extrabold text-taskoo-navy sm:text-base">
                    {trade.title}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-taskoo-muted">{trade.sub}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-taskoo-border/80 pt-2 text-xs font-bold text-taskoo-blue group-hover:text-taskoo-orange-hover">
                  <span>{t('trades.tapHint')}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
