import React from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ doc, onClose }) => {
  const { t } = useTranslation();
  if (!doc) return null;

  const titleKey = doc === 'privacy' ? 'legal.privacyTitle' : 'legal.termsTitle';
  const bodyKey = doc === 'privacy' ? 'legal.privacyBody' : 'legal.termsBody';
  const paragraphs = t(bodyKey, { returnObjects: true }) as string[];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-taskoo-navy/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-taskoo-border bg-white p-5 shadow-elevated sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-taskoo-muted hover:bg-taskoo-surface hover:text-taskoo-navy"
          aria-label={t('legal.close')}
        >
          <X className="h-5 w-5" />
        </button>

        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-taskoo-blue">
          {t('legal.badge')}
        </span>
        <h2 className="mt-1.5 font-display text-xl font-bold text-taskoo-navy">
          {t(titleKey)}
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-taskoo-muted">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-xl bg-taskoo-navy px-5 py-2.5 text-xs font-semibold text-white hover:bg-taskoo-navy-mid"
        >
          {t('legal.close')}
        </button>
      </div>
    </div>
  );
};
