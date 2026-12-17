import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, MapPin, Mail } from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface BenefitsAndCoverageProps {
  onOpenModal: (role: PortalRole) => void;
}

export const BenefitsAndCoverage: React.FC<BenefitsAndCoverageProps> = ({ onOpenModal }) => {
  const { t } = useTranslation();
  const points = t('benefits.points', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;
  const areas = t('benefits.areas', { returnObjects: true }) as string[];

  return (
    <section
      id="coverage"
      className="border-b border-taskoo-border bg-taskoo-surface py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Money, Free Joining, Privacy, and Non-Govt Clarity */}
          <div className="min-w-0 lg:col-span-7">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-taskoo-blue">
              {t('benefits.eyebrow')}
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy sm:text-3xl">
              {t('benefits.title')}
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {points.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-taskoo-navy sm:text-base">
                        {pt.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-taskoo-muted sm:text-sm">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Areas We Work In + Contact Link */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-xl border border-taskoo-border bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2 border-b border-taskoo-border pb-3">
                <MapPin className="h-5 w-5 shrink-0 text-taskoo-orange" />
                <h3 className="font-display text-lg font-extrabold text-taskoo-navy">
                  {t('benefits.coverageTitle')}
                </h3>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-taskoo-muted sm:text-sm">
                {t('benefits.coverageDesc')}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {areas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2 rounded-lg border border-taskoo-border bg-taskoo-surface px-3 py-2 text-xs font-bold text-taskoo-navy"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-taskoo-orange" />
                    <span className="truncate">{area}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-taskoo-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href="mailto:hello@taskoo.in"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-taskoo-navy hover:text-taskoo-blue"
                >
                  <Mail className="h-4 w-4 shrink-0 text-taskoo-blue" />
                  <span>{t('benefits.contactCtaHint')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenModal('professional')}
                  className="shrink-0 rounded-lg bg-taskoo-orange px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-taskoo-orange-hover"
                >
                  {t('hero.cards.worker.btn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
