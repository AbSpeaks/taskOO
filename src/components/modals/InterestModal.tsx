import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, CheckCircle2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface InterestModalProps {
  role: PortalRole | null;
  preselectedCategory?: string;
  onClose: () => void;
  onSwitchRole: (role: PortalRole) => void;
}

export const InterestModal: React.FC<InterestModalProps> = ({
  role,
  preselectedCategory,
  onClose,
  onSwitchRole,
}) => {
  const { t, i18n } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [category, setCategory] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const areas = t('modal.areas', { returnObjects: true }) as string[];
  const categories = role
    ? (t(`modal.categories.${role}`, { returnObjects: true }) as string[])
    : [];

  useEffect(() => {
    if (role) {
      setArea((prev) => (areas.includes(prev) ? prev : areas[0] || ''));
      if (preselectedCategory && categories.includes(preselectedCategory)) {
        setCategory(preselectedCategory);
      } else {
        setCategory(categories[0] || '');
      }
      setSubmitted(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, preselectedCategory, i18n.language]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (role) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [role, onClose]);

  if (!role) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForAnother = () => {
    setName('');
    setPhone('');
    setSubmitted(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-taskoo-navy/70 p-3 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-xl border border-taskoo-border bg-white p-5 shadow-elevated sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-lg p-2 text-taskoo-muted hover:bg-taskoo-surface hover:text-taskoo-navy"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Role Selector Tabs */}
        <div className="mb-4 flex flex-wrap gap-1.5 pr-9">
          {(['professional', 'customer', 'supplier'] as PortalRole[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onSwitchRole(r)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                role === r
                  ? 'border-taskoo-navy bg-taskoo-navy text-white'
                  : 'border-taskoo-border bg-taskoo-surface text-taskoo-navy hover:bg-slate-100'
              }`}
            >
              {t(`modal.roles.${r}`)}
            </button>
          ))}
        </div>

        {!submitted ? (
          <>
            <span className="inline-block rounded bg-orange-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-taskoo-orange-hover">
              {t('modal.placeholderBadge')}
            </span>
            <h2
              id="portal-modal-title"
              className="mt-2 font-display text-xl font-extrabold text-taskoo-navy sm:text-2xl"
            >
              {t(`modal.titles.${role}`)}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-taskoo-muted sm:text-sm">
              {t(`modal.subtitles.${role}`)}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Simple 2 inputs: Name + Phone */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">
                    {role === 'supplier' ? t('modal.supplierNameLabel') : t('modal.nameLabel')}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      role === 'supplier'
                        ? t('modal.supplierPlaceholder')
                        : t('modal.namePlaceholder')
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none focus:ring-2 focus:ring-taskoo-blue/20 sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">
                    {t('modal.phoneLabel')}
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-taskoo-blue" />
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none focus:ring-2 focus:ring-taskoo-blue/20 sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Tap Buttons for Work / Trade */}
              <div>
                <label className="block text-xs font-bold text-taskoo-navy">
                  {t(`modal.categoryLabel.${role}`)}
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {categories.map((c) => {
                    const selected = category === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition-colors ${
                          selected
                            ? 'border-taskoo-orange bg-orange-50 text-taskoo-navy ring-1 ring-taskoo-orange'
                            : 'border-taskoo-border bg-taskoo-surface text-taskoo-muted hover:text-taskoo-navy'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tap Chips for Nashik Area */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-taskoo-navy">
                  <MapPin className="h-3.5 w-3.5 text-taskoo-orange" />
                  <span>{t('modal.areaLabel')}</span>
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {areas.map((a) => {
                    const selected = area === a;
                    return (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setArea(a)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                          selected
                            ? 'border-taskoo-blue bg-sky-50 text-taskoo-navy ring-1 ring-taskoo-blue'
                            : 'border-taskoo-border bg-white text-taskoo-muted hover:text-taskoo-navy'
                        }`}
                      >
                        {a}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clear Privacy + Early Launch Honesty Box */}
              <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 p-3 text-xs leading-relaxed text-taskoo-navy">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-taskoo-blue" />
                <p>{t('modal.privacyHint')}</p>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-taskoo-orange px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-taskoo-orange-hover"
              >
                {t('modal.submit')}
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-teal-200 bg-teal-50 text-teal-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-display text-xl font-extrabold text-taskoo-navy">
              {t('modal.thankYouTitle', { name })}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-taskoo-muted">
              {t('modal.thankYouBody', {
                role: t(`modal.roles.${role}`),
                category,
                area,
              })}
            </p>
            <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-left">
              <p className="text-xs font-extrabold text-taskoo-navy">
                {t('modal.thankYouBenefitsTitle')}
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-taskoo-ink">
                {(t('modal.thankYouBenefits', { returnObjects: true }) as string[]).map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={resetForAnother}
                className="rounded-lg border border-taskoo-navy bg-white px-5 py-2.5 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
              >
                {t('modal.registerAnother')}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-taskoo-navy px-6 py-2.5 text-xs font-bold text-white hover:bg-taskoo-navy-mid"
              >
                {t('modal.done')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
