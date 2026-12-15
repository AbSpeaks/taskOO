import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { TaskooIcon } from '../brand/TaskooLogo';

export const HeroExperience: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-taskoo-border bg-white"
    >
      <div className="bg-minimal-dots pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Fixidu-inspired crisp headline + clear hierarchy */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-taskoo-border bg-taskoo-surface px-3.5 py-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-taskoo-orange" />
              <span className="font-mono text-xs font-semibold text-taskoo-navy">
                {t('hero.location')}
              </span>
            </div>

            <h1 className="mt-6 font-display text-[2rem] font-extrabold leading-[1.12] tracking-tight text-taskoo-navy sm:text-5xl lg:text-[3.45rem] lg:leading-[1.09]">
              <span className="block">{t('hero.headlineLine1')}</span>
              <span className="mt-1 block text-taskoo-blue">{t('hero.headlineLine2')}</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-taskoo-muted sm:text-xl">
              {t('hero.supporting')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#services-overview"
                className="inline-flex items-center gap-2 rounded-full bg-taskoo-navy px-7 py-3.5 text-sm font-semibold text-white shadow-elevated transition-all hover:-translate-y-0.5 hover:bg-taskoo-navy-mid"
              >
                {t('hero.cta')}
                <ArrowDownRight className="h-4 w-4 text-taskoo-orange" />
              </a>
              <a
                href="#join"
                className="inline-flex items-center rounded-full border border-taskoo-border bg-white px-6 py-3.5 text-sm font-semibold text-taskoo-navy transition-colors hover:bg-taskoo-surface"
              >
                {t('nav.cta')}
              </a>
            </div>

            {/* Compact 3-Stakeholder Legend Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href="#for-consumers"
                className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/70 px-3 py-1 text-xs font-semibold text-taskoo-navy transition-colors hover:bg-sky-100/80"
              >
                <span className="h-2 w-2 rounded-full bg-taskoo-blue" />
                {t('hero.nodes.consumer')}
              </a>
              <a
                href="#for-workers"
                className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/70 px-3 py-1 text-xs font-semibold text-taskoo-navy transition-colors hover:bg-teal-100/80"
              >
                <span className="h-2 w-2 rounded-full bg-teal-600" />
                {t('hero.nodes.worker')}
              </a>
              <a
                href="#for-suppliers"
                className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/70 px-3 py-1 text-xs font-semibold text-taskoo-navy transition-colors hover:bg-orange-100/80"
              >
                <span className="h-2 w-2 rounded-full bg-taskoo-orange" />
                {t('hero.nodes.supplier')}
              </a>
            </div>
          </div>

          {/* Right: Bespoke Editorial Illustration + Floating Animated Ecosystem Pills */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-taskoo-border bg-white p-3 shadow-elevated sm:p-4">
              <img
                src="/illustrations/hero-ecosystem.jpg"
                alt="Consumer, skilled service professional, and local supplier connected in Nashik"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />

              {/* Subtle Floating Animated Badges */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white/95 px-2.5 py-1 shadow-card backdrop-blur-sm sm:left-5 sm:top-5 sm:gap-2 sm:px-3 sm:py-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-taskoo-blue" />
                <span className="font-mono text-[10px] font-bold text-taskoo-navy sm:text-[11px]">
                  {t('hero.nodes.consumer')}
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white/95 px-2.5 py-1 shadow-card backdrop-blur-sm sm:right-5 sm:top-5 sm:gap-2 sm:px-3 sm:py-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-taskoo-orange" />
                <span className="font-mono text-[10px] font-bold text-taskoo-navy sm:text-[11px]">
                  {t('hero.nodes.supplier')}
                </span>
              </motion.div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-taskoo-navy px-3.5 py-2.5 text-white sm:px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <TaskooIcon className="h-6 w-auto shrink-0 rounded bg-white/95 px-1.5 py-0.5 sm:h-7" />
                  <span className="truncate text-[11px] font-semibold text-slate-100 sm:text-xs">
                    {t('hero.nodes.consumer')} → {t('hero.nodes.worker')} → {t('hero.nodes.supplier')}
                  </span>
                </div>
                <span className="hidden font-mono text-[11px] font-bold text-taskoo-orange sm:inline">
                  NASHIK
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
