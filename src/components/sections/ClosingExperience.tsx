import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Search, Wrench, Store } from 'lucide-react';

export type ModalRole = 'customer' | 'professional' | 'supplier';

interface ClosingExperienceProps {
  onOpenModal: (role: ModalRole) => void;
}

export const ClosingExperience: React.FC<ClosingExperienceProps> = ({ onOpenModal }) => {
  const { t } = useTranslation();

  const options: Array<{
    role: ModalRole;
    icon: React.FC<{ className?: string }>;
    accent: string;
  }> = [
    {
      role: 'customer',
      icon: Search,
      accent: 'text-taskoo-blue bg-sky-50 border-sky-100',
    },
    {
      role: 'professional',
      icon: Wrench,
      accent: 'text-teal-700 bg-teal-50 border-teal-100',
    },
    {
      role: 'supplier',
      icon: Store,
      accent: 'text-taskoo-orange-hover bg-orange-50 border-orange-100',
    },
  ];

  return (
    <section id="join" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-taskoo-blue">
            {t('closing.eyebrow')}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-taskoo-navy sm:text-5xl">
            {t('closing.headline')}
          </h2>
          <p className="mt-4 text-base text-taskoo-muted sm:text-xl">
            {t('closing.supporting')}
          </p>
        </div>

        {/* Three Minimal Interactive Options */}
        <div className="mt-12 space-y-3.5">
          {options.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.role}
                type="button"
                onClick={() => onOpenModal(opt.role)}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-taskoo-border bg-taskoo-surface/70 px-5 py-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-taskoo-navy/30 hover:bg-white hover:shadow-elevated sm:px-7"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${opt.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-taskoo-navy sm:text-xl">
                      {t(`closing.options.${opt.role}.title`)}
                    </p>
                    <p className="mt-0.5 text-xs text-taskoo-muted sm:text-sm">
                      {t(`closing.options.${opt.role}.hint`)}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-taskoo-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-taskoo-orange" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
