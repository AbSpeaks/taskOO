import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import { TaskooLogo } from './components/brand/TaskooLogo';

type Role = 'professional' | 'customer' | 'supplier';

export function App() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language === 'mr' ? 'mr' : 'en';

  const [role, setRole] = useState<Role>('professional');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [work, setWork] = useState('');
  const [area, setArea] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const workOptions = t(`form.works.${role}`, { returnObjects: true }) as string[];
  const areaOptions = t('form.areaOptions', { returnObjects: true }) as string[];

  useEffect(() => {
    setWork(workOptions[0] || '');
    setArea((prev) => (areaOptions.includes(prev) ? prev : areaOptions[0] || ''));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, i18n.language]);

  const handleSelectGroup = (selectedRole: Role) => {
    setRole(selectedRole);
    setSubmitted(false);
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip bg-white text-taskoo-ink">
      {/* Ultra-Simple Header: Logo + Language Switcher Only */}
      <header
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
        className="border-b border-taskoo-border bg-white"
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" aria-label="Taskoo">
            <TaskooLogo variant="light" />
          </a>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-taskoo-border bg-taskoo-surface p-0.5 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => i18n.changeLanguage('en')}
              aria-pressed={currentLang === 'en'}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${
                currentLang === 'en'
                  ? 'bg-taskoo-navy text-white'
                  : 'text-taskoo-muted hover:text-taskoo-navy'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => i18n.changeLanguage('mr')}
              aria-pressed={currentLang === 'mr'}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${
                currentLang === 'mr'
                  ? 'bg-taskoo-orange text-white'
                  : 'text-taskoo-muted hover:text-taskoo-navy'
              }`}
            >
              मराठी
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* 1. Simple Hero: Clear Idea + 1 Illustration */}
        <section className="mx-auto max-w-4xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12">
          <p className="text-xs font-bold uppercase tracking-wider text-taskoo-orange-hover">
            {t('location')}
          </p>

          <h1 className="mt-2 font-display text-2xl font-extrabold leading-snug text-taskoo-navy sm:text-4xl sm:leading-tight">
            {t('hero.title')}
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-taskoo-muted sm:text-lg">
            {t('hero.subtitle')}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#register"
              className="inline-flex items-center justify-center rounded-lg bg-taskoo-orange px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-taskoo-orange-hover"
            >
              {t('hero.cta')}
            </a>
            <a
              href="#idea"
              className="inline-flex items-center justify-center rounded-lg border border-taskoo-border bg-white px-5 py-3 text-sm font-bold text-taskoo-navy transition-colors hover:bg-taskoo-surface"
            >
              {t('hero.learnMore')}
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-taskoo-border bg-taskoo-surface">
            <img
              src="/illustrations/hero-ecosystem.jpg"
              alt="Workers, families, and local shops connected in Nashik"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </section>

        {/* 2. Simple Explanation: Who It Helps */}
        <section id="idea" className="border-y border-taskoo-border bg-taskoo-surface py-10 sm:py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="font-display text-xl font-extrabold text-taskoo-navy sm:text-2xl">
              {t('idea.heading')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-taskoo-muted sm:text-base">
              {t('idea.intro')}
            </p>

            <div className="mt-6 space-y-3.5">
              {(
                t('idea.groups', { returnObjects: true }) as Array<{
                  num: string;
                  role: Role;
                  title: string;
                  desc: string;
                }>
              ).map((item) => (
                <div
                  key={item.role}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-taskoo-border bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
                        item.role === 'professional'
                          ? 'bg-taskoo-orange'
                          : item.role === 'customer'
                            ? 'bg-taskoo-blue'
                            : 'bg-taskoo-navy'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-taskoo-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-taskoo-muted">{item.desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectGroup(item.role)}
                    className="shrink-0 self-start rounded-lg border border-taskoo-border bg-taskoo-surface px-4 py-2 text-xs font-bold text-taskoo-navy transition-colors hover:border-taskoo-navy sm:self-center"
                  >
                    {t('hero.cta')}
                  </button>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-taskoo-muted sm:text-sm">
              <strong className="text-taskoo-navy">{t('areas.label')}</strong> {t('areas.list')}
            </p>
          </div>
        </section>

        {/* 3. Direct Inline Registration Form (No Hidden Popups Needed) */}
        <section id="register" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="rounded-xl border border-taskoo-border bg-white p-5 sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-taskoo-navy sm:text-2xl">
              {t('form.heading')}
            </h2>
            <p className="mt-1.5 text-sm text-taskoo-muted">{t('form.sub')}</p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Role Selector */}
                <div>
                  <span className="block text-xs font-bold text-taskoo-navy">
                    {t('form.whoLabel')}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(['professional', 'customer', 'supplier'] as Role[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`rounded-lg border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                          role === r
                            ? 'border-taskoo-navy bg-taskoo-navy text-white'
                            : 'border-taskoo-border bg-taskoo-surface text-taskoo-navy hover:bg-slate-100'
                        }`}
                      >
                        {t(`form.roles.${r}`)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name + Phone */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-taskoo-navy">
                      {t('form.nameLabel')}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('form.namePlaceholder')}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-taskoo-navy">
                      {t('form.phoneLabel')}
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t('form.phonePlaceholder')}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                {/* Work + Area */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-taskoo-navy">
                      {t('form.workLabel')}
                    </label>
                    <select
                      value={work}
                      onChange={(e) => setWork(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                    >
                      {workOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-taskoo-navy">
                      {t('form.areaLabel')}
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                    >
                      {areaOptions.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-taskoo-orange px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-taskoo-orange-hover sm:w-auto"
                  >
                    {t('form.submit')}
                  </button>
                  <p className="mt-2.5 text-xs text-taskoo-muted">{t('form.note')}</p>
                </div>
              </form>
            ) : (
              <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50/60 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-700" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-taskoo-navy">
                      {t('form.successTitle', { name })}
                    </h3>
                    <p className="mt-1 text-sm text-taskoo-muted">
                      {t('form.successMsg', {
                        role: t(`form.roles.${role}`),
                        work,
                        area,
                      })}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        setPhone('');
                        setSubmitted(false);
                      }}
                      className="mt-4 rounded-lg border border-taskoo-navy bg-white px-4 py-2 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
                    >
                      {t('form.another')}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Ultra-Clean Minimal Footer */}
      <footer
        style={{ paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}
        className="border-t border-taskoo-border bg-taskoo-surface pt-7"
      >
        <div className="mx-auto flex max-w-4xl flex-col justify-between gap-4 px-4 text-xs text-taskoo-muted sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-semibold text-taskoo-navy">{t('footer.tagline')}</p>
            <p className="mt-1">{t('footer.rights')}</p>
          </div>
          <a
            href="mailto:hello@taskoo.in"
            className="font-semibold text-taskoo-blue hover:underline"
          >
            {t('footer.contact')}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
