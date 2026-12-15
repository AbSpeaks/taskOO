import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, CheckCircle2, MapPin } from 'lucide-react';
import { ModalRole } from '../sections/ClosingExperience';

interface InterestModalProps {
  role: ModalRole | null;
  onClose: () => void;
  onSwitchRole: (role: ModalRole) => void;
}

export const InterestModal: React.FC<InterestModalProps> = ({
  role,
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
      setArea(areas[0] || '');
      setCategory(categories[0] || '');
      setSubmitted(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, i18n.language]);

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-taskoo-navy/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bilingual-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-taskoo-border bg-white p-5 shadow-elevated sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-taskoo-muted hover:bg-taskoo-surface hover:text-taskoo-navy"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Role Selector Tabs */}
        <div className="mb-4 flex flex-wrap gap-1.5 pr-8">
          {(['customer', 'professional', 'supplier'] as ModalRole[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onSwitchRole(r)}
              className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-colors ${
                role === r
                  ? 'bg-taskoo-navy text-white'
                  : 'bg-taskoo-surface text-taskoo-muted hover:text-taskoo-navy'
              }`}
            >
              {t(`modal.roles.${r}`)}
            </button>
          ))}
        </div>

        {!submitted ? (
          <>
            <span className="font-mono text-[11px] font-semibold text-taskoo-blue">
              {t('modal.placeholderBadge')}
            </span>
            <h2
              id="bilingual-modal-title"
              className="mt-1 font-display text-xl font-bold text-taskoo-navy sm:text-2xl"
            >
              {t(`modal.titles.${role}`)}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-taskoo-muted sm:text-sm">
              {t(`modal.subtitles.${role}`)}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-taskoo-navy">
                  {role === 'supplier' ? t('modal.supplierNameLabel') : t('modal.nameLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-taskoo-border px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none focus:ring-2 focus:ring-taskoo-blue/20 sm:text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-taskoo-navy">
                    {t('modal.phoneLabel')}
                  </label>
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1 w-full rounded-xl border border-taskoo-border px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none focus:ring-2 focus:ring-taskoo-blue/20 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-taskoo-navy">
                    {t('modal.areaLabel')}
                  </label>
                  <div className="relative mt-1">
                    <MapPin className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-taskoo-orange sm:top-3" />
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full rounded-xl border border-taskoo-border bg-white py-2.5 pl-9 pr-3 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                    >
                      {areas.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-taskoo-navy">
                  {t(`modal.categoryLabel.${role}`)}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-taskoo-border bg-white px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-taskoo-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-taskoo-navy-mid"
              >
                {t('modal.submit')}
              </button>
            </form>
          </>
        ) : (
          <div className="py-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-taskoo-navy">
              {t('modal.thankYouTitle', { name })}
            </h3>
            <p className="mt-2 text-sm text-taskoo-muted">
              {t('modal.thankYouBody', {
                role: t(`modal.roles.${role}`),
                area,
              })}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-taskoo-navy px-6 py-2.5 text-sm font-semibold text-white"
            >
              {t('modal.done')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
