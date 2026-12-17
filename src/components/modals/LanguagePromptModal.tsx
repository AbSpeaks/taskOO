import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, X } from 'lucide-react';
import { TaskooLogo } from '../brand/TaskooLogo';
import { AppLanguage } from '../../i18n';

interface LanguagePromptModalProps {
  open: boolean;
  onClose: () => void;
}

const LANGUAGES: Array<{
  code: AppLanguage;
  native: string;
  helper: string;
  accentClass: string;
}> = [
  {
    code: 'mr',
    native: 'मराठी',
    helper: 'नाशिकसाठी सोपी मराठी माहिती',
    accentClass: 'border-taskoo-orange bg-orange-50 hover:bg-orange-100 text-taskoo-navy',
  },
  {
    code: 'hi',
    native: 'हिंदी',
    helper: 'नाशिक के लिए आसान हिंदी में पढ़ें',
    accentClass: 'border-taskoo-blue bg-sky-50 hover:bg-sky-100 text-taskoo-navy',
  },
  {
    code: 'en',
    native: 'English',
    helper: 'Read in simple English',
    accentClass: 'border-taskoo-navy bg-taskoo-surface hover:bg-slate-100 text-taskoo-navy',
  },
];

export const LanguagePromptModal: React.FC<LanguagePromptModalProps> = ({ open, onClose }) => {
  const { t, i18n } = useTranslation();

  if (!open) return null;

  const choose = (lang: AppLanguage) => {
    i18n.changeLanguage(lang);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-taskoo-navy/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-prompt-title"
      onClick={() => choose((i18n.language as AppLanguage) || 'mr')}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-taskoo-border bg-white p-5 shadow-elevated sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => choose((i18n.language as AppLanguage) || 'mr')}
          className="absolute right-3 top-3 rounded-lg p-2 text-taskoo-muted hover:bg-taskoo-surface hover:text-taskoo-navy"
          aria-label={t('legal.close')}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <TaskooLogo variant="light" />
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs font-bold text-taskoo-blue">
          <Globe className="h-4 w-4 shrink-0" />
          <span id="lang-prompt-title" className="text-sm font-extrabold text-taskoo-navy">
            {t('langPrompt.title')}
          </span>
        </div>
        <p className="mt-1 text-xs text-taskoo-muted">{t('langPrompt.subtitle')}</p>

        <div className="mt-4 space-y-2.5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => choose(lang.code)}
              className={`flex w-full items-center justify-between rounded-xl border-2 px-4 py-3.5 text-left transition-colors ${lang.accentClass}`}
            >
              <div>
                <span className="block font-display text-lg font-extrabold">{lang.native}</span>
                <span className="block text-xs font-medium text-taskoo-muted">{lang.helper}</span>
              </div>
              <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-taskoo-navy shadow-sm">
                Tap →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
