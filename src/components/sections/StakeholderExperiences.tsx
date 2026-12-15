import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, Pause, ArrowRight, User, Wrench, Store } from 'lucide-react';
import { EcosystemStage, StakeholderTab } from './EcosystemStage';
import { ModalRole } from './ClosingExperience';

interface StakeholderExperiencesProps {
  onOpenModal: (role: ModalRole) => void;
}

interface ExperienceBlockProps {
  tab: StakeholderTab;
  anchorId: string;
  sectionNum: string;
  reversed?: boolean;
  bgClass: string;
  onOpenModal: (role: ModalRole) => void;
}

const META: Record<
  StakeholderTab,
  {
    icon: React.FC<{ className?: string }>;
    badgeClass: string;
    dotClass: string;
    role: ModalRole;
  }
> = {
  consumer: {
    icon: User,
    badgeClass: 'border-sky-200 bg-sky-50 text-taskoo-blue',
    dotClass: 'bg-taskoo-blue',
    role: 'customer',
  },
  worker: {
    icon: Wrench,
    badgeClass: 'border-teal-200 bg-teal-50 text-teal-700',
    dotClass: 'bg-teal-600',
    role: 'professional',
  },
  supplier: {
    icon: Store,
    badgeClass: 'border-orange-200 bg-orange-50 text-taskoo-orange-hover',
    dotClass: 'bg-taskoo-orange',
    role: 'supplier',
  },
};

const StakeholderStoryBlock: React.FC<ExperienceBlockProps> = ({
  tab,
  anchorId,
  sectionNum,
  reversed = false,
  bgClass,
  onOpenModal,
}) => {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 5);
    }, 2300);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const meta = META[tab];
  const Icon = meta.icon;

  return (
    <section id={anchorId} className={`border-b border-taskoo-border py-20 sm:py-24 ${bgClass}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & 5-Step Interactive Controller */}
          <div className={`min-w-0 lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider sm:text-xs ${meta.badgeClass}`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {sectionNum} • {t(`ecosystem.tabs.${tab}.label`)}
              </span>

              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-taskoo-border bg-white px-3 py-1.5 text-[11px] font-semibold text-taskoo-navy shadow-sm hover:bg-slate-50"
              >
                {autoPlay ? (
                  <Pause className="h-3 w-3 text-taskoo-orange" />
                ) : (
                  <Play className="h-3 w-3 text-taskoo-blue" />
                )}
                <span>{autoPlay ? t('ecosystem.autoPlay') : t('ecosystem.paused')}</span>
              </button>
            </div>

            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-taskoo-navy sm:text-4xl">
              {t(`ecosystem.tabs.${tab}.headline`)}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-taskoo-muted">
              {t(`ecosystem.tabs.${tab}.supporting`)}
            </p>

            {/* Interactive 5-Step Storyboard Scrubber */}
            <div className="mt-7 space-y-2">
              {[0, 1, 2, 3, 4].map((idx) => {
                const active = step === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setStep(idx);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      active
                        ? 'border-taskoo-navy/25 bg-white shadow-card'
                        : 'border-transparent bg-transparent opacity-70 hover:bg-white/75 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        active ? meta.dotClass : 'bg-slate-300'
                      }`}
                    />
                    <span className="font-mono text-[11px] font-bold text-taskoo-muted">
                      0{idx + 1}
                    </span>
                    <span className="truncate text-xs font-semibold text-taskoo-navy sm:text-sm">
                      {t(`ecosystem.tabs.${tab}.steps.${idx}.title`)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenModal(meta.role)}
                className="inline-flex items-center gap-2 text-sm font-bold text-taskoo-navy transition-colors hover:text-taskoo-blue"
              >
                {t(`ecosystem.tabs.${tab}.cta`)}
                <ArrowRight className="h-4 w-4 text-taskoo-orange" />
              </button>
            </div>
          </div>

          {/* Animated Visual Scenario Stage */}
          <div className={`min-w-0 lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
            <EcosystemStage activeTab={tab} step={step} />
          </div>
        </div>
      </div>
    </section>
  );
};

export const StakeholderExperiences: React.FC<StakeholderExperiencesProps> = ({
  onOpenModal,
}) => {
  const { t } = useTranslation();

  return (
    <div id="ecosystem">
      {/* Experience 2A: For Consumers */}
      <StakeholderStoryBlock
        tab="consumer"
        anchorId="for-consumers"
        sectionNum="01"
        bgClass="bg-taskoo-surface"
        onOpenModal={onOpenModal}
      />

      {/* Experience 2B: For Workers / Service Professionals */}
      <StakeholderStoryBlock
        tab="worker"
        anchorId="for-workers"
        sectionNum="02"
        reversed
        bgClass="bg-white"
        onOpenModal={onOpenModal}
      />

      {/* Experience 2C: For Suppliers */}
      <StakeholderStoryBlock
        tab="supplier"
        anchorId="for-suppliers"
        sectionNum="03"
        bgClass="bg-taskoo-surface"
        onOpenModal={onOpenModal}
      />

      <div className="border-b border-taskoo-border bg-white py-4 text-center text-xs text-taskoo-muted">
        {t('ecosystem.conceptualNote')}
      </div>
    </div>
  );
};
