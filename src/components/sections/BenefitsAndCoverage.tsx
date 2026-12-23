import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  CheckCircle2,
  MapPin,
  Mail,
  Clock,
  IndianRupee,
  PhoneCall,
  BadgeCheck,
  Handshake,
  UserPlus,
} from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface BenefitsAndCoverageProps {
  onOpenModal: (role: PortalRole) => void;
}

const ADVANTAGE_ICONS = [MapPin, Clock, IndianRupee, PhoneCall, BadgeCheck, Handshake];

export const BenefitsAndCoverage: React.FC<BenefitsAndCoverageProps> = ({ onOpenModal }) => {
  const { t } = useTranslation();
  const advantages = t('benefits.workerAdvantages', { returnObjects: true }) as Array<{
    id: string;
    title: string;
    desc: string;
  }>;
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
        {/* Part 1: Clear Worker Advantages & Benefits After Registering */}
        <div className="border-b border-taskoo-border pb-10 sm:pb-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="border-l-4 border-taskoo-orange pl-4">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-taskoo-orange-hover">
                {t('benefits.workerAdvantagesEyebrow')}
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy sm:text-3xl">
                {t('benefits.workerAdvantagesTitle')}
              </h2>
              <p className="mt-1.5 text-sm text-taskoo-muted sm:text-base">
                {t('benefits.workerAdvantagesSubtitle')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('professional')}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-taskoo-orange px-5 py-3 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-taskoo-orange-hover sm:text-sm"
            >
              <UserPlus className="h-4 w-4 shrink-0" />
              <span>{t('hero.cards.worker.btn')}</span>
            </button>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item, idx) => {
              const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length];
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-taskoo-border bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 text-taskoo-orange-hover">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-extrabold text-taskoo-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-taskoo-muted sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Money, Free Joining, Privacy & Areas */}
        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-12">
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
                  href="mailto:taskootechnologies@gmail.com"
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
