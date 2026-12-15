import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Search,
  CheckCircle2,
  Wrench,
  BellRing,
  Store,
  PackageSearch,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { TaskooIcon } from '../brand/TaskooLogo';

export type StakeholderTab = 'consumer' | 'worker' | 'supplier';

interface EcosystemStageProps {
  activeTab: StakeholderTab;
  step: number; // 0..4
}

const ILLUSTRATIONS: Record<StakeholderTab, { src: string; alt: string }> = {
  consumer: {
    src: '/illustrations/story-consumer.jpg',
    alt: 'Consumer discovering local service professionals on smartphone',
  },
  worker: {
    src: '/illustrations/story-worker.jpg',
    alt: 'Skilled professional receiving local customer enquiries',
  },
  supplier: {
    src: '/illustrations/story-supplier.jpg',
    alt: 'Local material supplier connecting with professionals and buyers',
  },
};

export const EcosystemStage: React.FC<EcosystemStageProps> = ({ activeTab, step }) => {
  const { t } = useTranslation();
  const illu = ILLUSTRATIONS[activeTab];

  return (
    <div className="relative flex w-full flex-col overflow-hidden rounded-3xl border border-taskoo-border bg-white shadow-elevated">
      {/* Top Visual Illustration + Live Overlay Badge */}
      <div className="relative border-b border-taskoo-border bg-taskoo-surface">
        <img
          src={illu.src}
          alt={illu.alt}
          className="aspect-[16/10] w-full object-cover object-center"
        />

        {/* Floating Top Pill */}
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-taskoo-border bg-white/95 px-2.5 py-1 shadow-sm backdrop-blur-sm sm:left-4 sm:top-4 sm:gap-2 sm:px-3">
          <TaskooIcon className="h-4 w-auto sm:h-5" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-taskoo-navy sm:text-[11px]">
            {t(`ecosystem.tabs.${activeTab}.short`)} • 0{step + 1} / 05
          </span>
        </div>

        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold shadow-sm sm:right-4 sm:top-4 sm:px-3 sm:text-[11px] ${
            activeTab === 'consumer'
              ? 'bg-taskoo-blue text-white'
              : activeTab === 'worker'
                ? 'bg-teal-600 text-white'
                : 'bg-taskoo-orange text-white'
          }`}
        >
          {t(`ecosystem.tabs.${activeTab}.steps.${step}.badge`)}
        </span>
      </div>

      {/* Progress Rail */}
      <div className="h-1 w-full bg-slate-100">
        <motion.div
          animate={{ width: `${((step + 1) / 5) * 100}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className={`h-full ${
            activeTab === 'consumer'
              ? 'bg-taskoo-blue'
              : activeTab === 'worker'
                ? 'bg-teal-600'
                : 'bg-taskoo-orange'
          }`}
        />
      </div>

      {/* Animated Scenario Micro-Cards */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === 'consumer' && (
            <motion.div
              key="scene-consumer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              <div className="grid gap-2.5 sm:grid-cols-2">
                <motion.div
                  animate={{
                    borderColor: step <= 1 ? '#0284C7' : '#E2E8F0',
                    scale: step === 0 || step === 1 ? 1.01 : 1,
                  }}
                  className="flex items-center gap-2.5 rounded-xl border bg-taskoo-surface px-3.5 py-2.5"
                >
                  <Zap className="h-4 w-4 shrink-0 text-taskoo-blue" />
                  <span className="truncate text-xs font-semibold text-taskoo-navy">
                    {t('ecosystem.tabs.consumer.scene.searchLabel')}
                  </span>
                </motion.div>

                <motion.div
                  animate={{
                    opacity: step >= 1 ? 1 : 0.6,
                    borderColor: step === 1 ? '#0284C7' : '#E2E8F0',
                  }}
                  className="flex items-center gap-2.5 rounded-xl border bg-white px-3.5 py-2.5"
                >
                  <Search className="h-4 w-4 shrink-0 text-taskoo-blue" />
                  <span className="truncate text-xs font-medium text-taskoo-muted">
                    {t('ecosystem.tabs.consumer.steps.1.title')}
                  </span>
                </motion.div>
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                {[
                  t('ecosystem.tabs.consumer.scene.pro1'),
                  t('ecosystem.tabs.consumer.scene.pro2'),
                  t('ecosystem.tabs.consumer.scene.pro3'),
                ].map((label, idx) => {
                  const isSelected = step >= 3 && idx === 0;
                  return (
                    <motion.div
                      key={label}
                      animate={{
                        opacity: step >= 2 ? (step >= 3 && idx !== 0 ? 0.55 : 1) : 0.45,
                        borderColor: isSelected ? '#0284C7' : '#E2E8F0',
                      }}
                      className={`flex items-center justify-between gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
                        isSelected ? 'bg-sky-50 text-taskoo-navy' : 'bg-white text-taskoo-muted'
                      }`}
                    >
                      <span className="truncate">{label}</span>
                      {isSelected && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-taskoo-blue" />}
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                animate={{ opacity: step >= 4 ? 1 : 0.5 }}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
                  step >= 4
                    ? 'bg-taskoo-navy text-white'
                    : 'border border-dashed border-taskoo-border bg-taskoo-surface text-taskoo-muted'
                }`}
              >
                <span>{t('ecosystem.tabs.consumer.scene.pro1')}</span>
                <span className="inline-flex items-center gap-1 text-sky-400">
                  <Sparkles className="h-3.5 w-3.5 text-taskoo-orange" />
                  {t('ecosystem.tabs.consumer.scene.statusActive')}
                </span>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'worker' && (
            <motion.div
              key="scene-worker"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              <div className="grid items-center gap-3 sm:grid-cols-12">
                <motion.div
                  animate={{ borderColor: step <= 2 ? '#0D9488' : '#E2E8F0' }}
                  className="sm:col-span-8 flex items-center gap-3 rounded-xl border bg-taskoo-surface p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-taskoo-navy">
                      {t('ecosystem.tabs.worker.scene.trade')}
                    </p>
                    <p className="truncate text-[11px] text-taskoo-muted">
                      {t('ecosystem.tabs.worker.scene.area')}
                    </p>
                  </div>
                </motion.div>

                <div className="sm:col-span-4 flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-3">
                  <span className="relative flex h-3 w-3">
                    {step >= 2 && (
                      <motion.span
                        animate={{ scale: [1, 2], opacity: [0.7, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-teal-500"
                      />
                    )}
                    <span className="relative h-3 w-3 rounded-full bg-teal-600" />
                  </span>
                  <span className="font-mono text-[11px] font-bold text-teal-800">
                    {t(`ecosystem.tabs.worker.steps.${Math.max(2, step)}.badge`)}
                  </span>
                </div>
              </div>

              <motion.div
                animate={{ opacity: step >= 4 ? 1 : 0.5 }}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${
                  step >= 4
                    ? 'border-teal-600 bg-taskoo-navy text-white'
                    : 'border-dashed border-taskoo-border bg-taskoo-surface text-taskoo-muted'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <BellRing className="h-4 w-4 shrink-0 text-teal-400" />
                  <span className="truncate text-xs font-semibold">
                    {t('ecosystem.tabs.worker.scene.leadTitle')} — {t('ecosystem.tabs.worker.scene.leadSub')}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-taskoo-orange" />
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'supplier' && (
            <motion.div
              key="scene-supplier"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              <motion.div
                animate={{ borderColor: step <= 1 ? '#F97316' : '#E2E8F0' }}
                className="flex items-center gap-3 rounded-xl border bg-taskoo-surface p-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-taskoo-orange-hover">
                  <Store className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-taskoo-navy">
                    {t('ecosystem.tabs.supplier.scene.shopName')}
                  </p>
                  <p className="truncate text-[11px] text-taskoo-muted">
                    {t('ecosystem.tabs.supplier.scene.items')}
                  </p>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  opacity: step >= 2 ? 1 : 0.55,
                  borderColor: step === 2 || step === 3 ? '#F97316' : '#E2E8F0',
                }}
                className="flex items-center gap-2.5 rounded-xl border bg-white px-3.5 py-2.5"
              >
                <PackageSearch className="h-4 w-4 shrink-0 text-taskoo-orange" />
                <span className="truncate text-xs font-semibold text-taskoo-navy">
                  {t('ecosystem.tabs.supplier.scene.searchPing')}
                </span>
              </motion.div>

              <motion.div
                animate={{ opacity: step >= 4 ? 1 : 0.5 }}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
                  step >= 4
                    ? 'bg-taskoo-navy text-white'
                    : 'border border-dashed border-taskoo-border bg-taskoo-surface text-taskoo-muted'
                }`}
              >
                <span className="truncate">{t('ecosystem.tabs.supplier.scene.shopName')}</span>
                <span className="inline-flex shrink-0 items-center gap-1 text-orange-300">
                  <Sparkles className="h-3.5 w-3.5 text-taskoo-orange" />
                  {t('ecosystem.tabs.supplier.scene.matchPill')}
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Step Caption */}
        <div className="mt-3.5 rounded-xl border border-taskoo-border bg-taskoo-surface px-3.5 py-2.5">
          <p className="font-display text-sm font-bold text-taskoo-navy">
            {t(`ecosystem.tabs.${activeTab}.steps.${step}.title`)}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-taskoo-muted">
            {t(`ecosystem.tabs.${activeTab}.steps.${step}.caption`)}
          </p>
        </div>
      </div>
    </div>
  );
};
