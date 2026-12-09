import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export const VisionExperience: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      id="vision"
      className="relative overflow-hidden border-b border-white/10 bg-taskoo-navy py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Expressive Minimal Vision Typography */}
          <div className="min-w-0 lg:col-span-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-taskoo-orange">
              {t('vision.eyebrow')}
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.18]">
              “{t('vision.statement')}”
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t('vision.supporting')}
            </p>
          </div>

          {/* Subtle Connected Local Ecosystem SVG Animation */}
          <div className="min-w-0 lg:col-span-4 flex flex-col items-center">
            <svg
              viewBox="0 0 280 280"
              className="w-56 sm:w-64 h-auto"
              role="img"
              aria-label="Connected local ecosystem visualization"
            >
              <circle
                cx="140"
                cy="140"
                r="105"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
              <motion.circle
                cx="140"
                cy="140"
                r="68"
                fill="none"
                stroke="rgba(14,165,233,0.35)"
                strokeWidth="1.5"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                strokeDasharray="16 10"
                style={{ transformOrigin: '140px 140px' }}
              />

              {/* Triangle Connections */}
              <polygon
                points="140,44 58,188 222,188"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />

              {/* Three Pulsing Ecosystem Nodes */}
              <motion.circle
                cx="140"
                cy="44"
                r="10"
                fill="#0EA5E9"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.8, repeat: Infinity }}
                style={{ transformOrigin: '140px 44px' }}
              />
              <motion.circle
                cx="58"
                cy="188"
                r="10"
                fill="#14B8A6"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.8, delay: 0.9, repeat: Infinity }}
                style={{ transformOrigin: '58px 188px' }}
              />
              <motion.circle
                cx="222"
                cy="188"
                r="10"
                fill="#F97316"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.8, delay: 1.8, repeat: Infinity }}
                style={{ transformOrigin: '222px 188px' }}
              />

              <circle cx="140" cy="140" r="14" fill="#FFFFFF" />
              <circle cx="140" cy="140" r="6" fill="#0A1D37" />
            </svg>

            <p className="mt-3 text-center font-mono text-[11px] font-semibold tracking-wider text-slate-300">
              {t('vision.constellationLabel')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
