import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  HardHat,
  Zap,
  Droplets,
  Hammer,
  PaintRoller,
  Wind,
  Users,
  Briefcase,
  ArrowRight,
} from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface TradesDirectoryProps {
  onOpenModal: (role: PortalRole, preselectedCategory?: string) => void;
}

const TRADE_ICONS = [HardHat, Zap, Droplets, Hammer, PaintRoller, Wind, Users, Briefcase];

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

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {trades.map((trade, idx) => {
            const Icon = TRADE_ICONS[idx % TRADE_ICONS.length];
            return (
              <button
                key={trade.id}
                type="button"
                onClick={() => onOpenModal('professional', trade.title)}
                className="group flex flex-col justify-between rounded-xl border border-taskoo-border bg-taskoo-surface p-4 text-left transition-all hover:border-taskoo-orange hover:bg-white hover:shadow-card"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-taskoo-navy group-hover:border-orange-200 group-hover:bg-orange-50 group-hover:text-taskoo-orange-hover">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-taskoo-navy">
                      {trade.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-taskoo-muted">{trade.sub}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-taskoo-border/80 pt-2.5 text-xs font-bold text-taskoo-blue group-hover:text-taskoo-orange-hover">
                  <span>{t('trades.tapHint')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
