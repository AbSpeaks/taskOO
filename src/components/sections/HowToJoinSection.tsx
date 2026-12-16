import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface HowToJoinSectionProps {
  onOpenModal: (role: PortalRole) => void;
}

const ROLE_IMAGES: Record<PortalRole, string> = {
  professional: '/illustrations/story-worker.jpg',
  customer: '/illustrations/story-consumer.jpg',
  supplier: '/illustrations/story-supplier.jpg',
};

export const HowToJoinSection: React.FC<HowToJoinSectionProps> = ({ onOpenModal }) => {
  const { t } = useTranslation();
  const stepItems = t('steps.items', { returnObjects: true }) as Array<{
    num: string;
    title: string;
    desc: string;
  }>;
  const roleCards = t('steps.roles', { returnObjects: true }) as Array<{
    role: PortalRole;
    badge: string;
    title: string;
    desc: string;
    cta: string;
  }>;

  return (
    <>
      {/* Simple 3-Step Worker Onboarding Guide (e-Shram style) */}
      <section
        id="how-to-join"
        className="border-b border-taskoo-border bg-taskoo-surface py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-l-4 border-taskoo-blue pl-4">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-taskoo-blue">
              {t('steps.eyebrow')}
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy sm:text-3xl">
              {t('steps.title')}
            </h2>
            <p className="mt-1.5 text-sm text-taskoo-muted sm:text-base">
              {t('steps.subtitle')}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {stepItems.map((item, idx) => (
              <div
                key={item.num}
                className="rounded-xl border border-taskoo-border bg-white p-5 shadow-sm"
              >
                <span
                  className={`inline-block rounded px-2.5 py-1 font-mono text-xs font-extrabold text-white ${
                    idx === 0 ? 'bg-taskoo-orange' : idx === 1 ? 'bg-taskoo-blue' : 'bg-taskoo-navy'
                  }`}
                >
                  {item.num}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-taskoo-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-taskoo-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Connected Groups Visual Overview (Worker, Customer, Supplier) */}
      <section id="three-groups" className="border-b border-taskoo-border bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-taskoo-navy sm:text-3xl">
            {t('steps.ecosystemTitle')}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {roleCards.map((card) => (
              <div
                key={card.role}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-taskoo-border bg-white shadow-sm"
              >
                <div>
                  <img
                    src={ROLE_IMAGES[card.role]}
                    alt={card.badge}
                    className="aspect-[16/10] w-full border-b border-taskoo-border bg-taskoo-surface object-cover"
                  />
                  <div className="p-5">
                    <span
                      className={`inline-block rounded px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                        card.role === 'professional'
                          ? 'bg-orange-100 text-taskoo-orange-hover'
                          : card.role === 'customer'
                            ? 'bg-sky-100 text-taskoo-blue'
                            : 'bg-slate-200 text-taskoo-navy'
                      }`}
                    >
                      {card.badge}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-taskoo-navy">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-taskoo-muted">{card.desc}</p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onOpenModal(card.role)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold text-white transition-colors ${
                      card.role === 'professional'
                        ? 'bg-taskoo-orange hover:bg-taskoo-orange-hover'
                        : card.role === 'customer'
                          ? 'bg-taskoo-blue hover:bg-sky-700'
                          : 'bg-taskoo-navy hover:bg-taskoo-navy-mid'
                    }`}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-xs font-medium text-taskoo-navy">
            {t('steps.note')}
          </p>
        </div>
      </section>
    </>
  );
};
