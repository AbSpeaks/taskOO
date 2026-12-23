import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  UserPlus,
  Search,
  Store,
  Mail,
  ArrowRight,
  MapPin,
  Volume2,
  Square,
  Info,
  HelpCircle,
} from 'lucide-react';
import { PortalRole } from '../layout/Navbar';

interface HeroPortalProps {
  onOpenModal: (role: PortalRole) => void;
}

export const HeroPortal: React.FC<HeroPortalProps> = ({ onOpenModal }) => {
  const { t, i18n } = useTranslation();
  const [speaking, setSpeaking] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [i18n.language]);

  const toggleVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceNotice(true);
      return;
    }
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    setVoiceNotice(false);
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(t('hero.voice.script'));
    const langTag = i18n.language === 'mr' ? 'mr-IN' : i18n.language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.lang = langTag;
    const voices = synth.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(langTag.slice(0, 2)));
    if (match) {
      utterance.voice = match;
    }
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <section
      id="hero"
      className="border-b border-taskoo-border bg-gradient-to-b from-sky-50/80 to-white py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Plain Headline + Listen Button + 2 Primary Choices + Honest Status */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-taskoo-navy shadow-sm">
                <MapPin className="h-3.5 w-3.5 text-taskoo-orange" />
                <span>{t('hero.badge')}</span>
              </div>

              {/* Voice Read-Aloud Button for Workers */}
              <button
                type="button"
                onClick={toggleVoice}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-extrabold transition-colors ${
                  speaking
                    ? 'border-taskoo-orange bg-taskoo-orange text-white'
                    : 'border-taskoo-blue bg-white text-taskoo-blue hover:bg-sky-50'
                }`}
              >
                {speaking ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-4 w-4" />}
                <span>{speaking ? t('hero.voice.stop') : t('hero.voice.listen')}</span>
              </button>
            </div>

            {voiceNotice && (
              <p className="mt-2 text-xs font-medium text-taskoo-muted">
                {t('hero.voice.unsupported')}
              </p>
            )}

            <h1 className="mt-4 font-display text-2xl font-extrabold leading-snug text-taskoo-navy sm:text-4xl sm:leading-tight">
              {t('hero.headline')}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-taskoo-ink/85 sm:text-lg">
              {t('hero.supporting')}
            </p>

            {/* Two Big Primary Action Cards: I Want Work & I Want Worker */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {/* Primary 1: I want work */}
              <div className="flex flex-col justify-between rounded-xl border-2 border-taskoo-orange bg-white p-5 shadow-card">
                <div>
                  <span className="inline-block rounded bg-orange-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-taskoo-orange-hover">
                    {t('hero.cards.worker.tag')}
                  </span>
                  <h2 className="mt-2.5 font-display text-xl font-extrabold text-taskoo-navy">
                    {t('hero.cards.worker.title')}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-taskoo-muted">
                    {t('hero.cards.worker.desc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('professional')}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-taskoo-orange px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-taskoo-orange-hover"
                >
                  <UserPlus className="h-4 w-4 shrink-0" />
                  <span>{t('hero.cards.worker.btn')}</span>
                </button>
              </div>

              {/* Primary 2: I want worker */}
              <div className="flex flex-col justify-between rounded-xl border-2 border-taskoo-blue bg-white p-5 shadow-card">
                <div>
                  <span className="inline-block rounded bg-sky-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-taskoo-blue">
                    {t('hero.cards.customer.tag')}
                  </span>
                  <h2 className="mt-2.5 font-display text-xl font-extrabold text-taskoo-navy">
                    {t('hero.cards.customer.title')}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-taskoo-muted">
                    {t('hero.cards.customer.desc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('customer')}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-taskoo-blue px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-sky-700"
                >
                  <Search className="h-4 w-4 shrink-0" />
                  <span>{t('hero.cards.customer.btn')}</span>
                </button>
              </div>
            </div>

            {/* Honest Callout Directly Beside / Under Primary Buttons */}
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-taskoo-navy sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p className="leading-relaxed">
                <strong className="font-bold">{t('hero.launchPromiseTitle')} </strong>
                {t('hero.launchPromise')}
              </p>
            </div>

            {/* Material Shop Bar (Clear title so workers don't confuse it with jobs) */}
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-slate-300 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
              <div className="min-w-0">
                <span className="font-mono text-[11px] font-bold text-taskoo-navy">
                  {t('hero.cards.supplier.tag')}
                </span>
                <h3 className="mt-0.5 font-display text-base font-extrabold text-taskoo-navy">
                  {t('hero.cards.supplier.title')}
                </h3>
                <p className="mt-0.5 text-xs text-taskoo-muted">{t('hero.cards.supplier.desc')}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('supplier')}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-taskoo-navy px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-taskoo-navy-mid"
              >
                <Store className="h-3.5 w-3.5 shrink-0" />
                <span>{t('hero.cards.supplier.btn')}</span>
              </button>
            </div>
          </div>

          {/* Right: Worker Illustration + Honest Assisted Form Guidance (No fake 0000 phone) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-taskoo-border bg-white shadow-card">
              <img
                src="/illustrations/story-worker.jpg"
                alt="Worker in Nashik using mobile phone to view local job calls"
                className="aspect-[4/3] w-full border-b border-taskoo-border bg-white object-cover"
              />
              <div className="bg-taskoo-surface p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-taskoo-navy text-white">
                    <HelpCircle className="h-5 w-5 text-taskoo-orange" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-taskoo-navy">
                      {t('hero.helpCardTitle')}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-taskoo-muted">
                      {t('hero.helpCardDesc')}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-taskoo-border bg-white px-3.5 py-2.5 text-xs">
                  <span className="block font-semibold text-taskoo-muted">
                    {t('hero.helpContactLabel')}:
                  </span>
                  <a
                    href="mailto:taskootechnologies@gmail.com"
                    className="mt-1 inline-flex items-center gap-1.5 font-semibold text-taskoo-navy hover:text-taskoo-blue"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-taskoo-orange" />
                    <span>{t('hero.helpContactValue')}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal('professional')}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-taskoo-navy bg-white px-4 py-2.5 text-xs font-extrabold text-taskoo-navy transition-colors hover:bg-taskoo-navy hover:text-white"
                >
                  <span>{t('hero.cards.worker.btn')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
