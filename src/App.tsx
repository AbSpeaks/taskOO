import { useState, useEffect } from 'react';
import { Navbar, PortalRole } from './components/layout/Navbar';
import { MinimalFooter } from './components/layout/MinimalFooter';
import { HeroPortal } from './components/sections/HeroPortal';
import { TradesDirectory } from './components/sections/TradesDirectory';
import { HowToJoinSection } from './components/sections/HowToJoinSection';
import { BenefitsAndCoverage } from './components/sections/BenefitsAndCoverage';
import { InterestModal } from './components/modals/InterestModal';
import { LegalModal } from './components/modals/LegalModal';
import { LanguagePromptModal } from './components/modals/LanguagePromptModal';
import { hasSavedLanguageChoice } from './i18n';
import { isCashCollectionDemoEnabled } from './cashDemo/featureFlag';
import {
  AppRoute,
  DemoShellBanner,
  getNormalizedRoute,
} from './cashDemo/components/DemoShellBanner';
import { WorkerPortal } from './cashDemo/components/WorkerPortal';
import { AgentPortal } from './cashDemo/components/AgentPortal';
import { AdminPortal } from './cashDemo/components/AdminPortal';

export function App() {
  const demoEnabled = isCashCollectionDemoEnabled();
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' && demoEnabled
      ? getNormalizedRoute(window.location.pathname)
      : '/',
  );
  const [modalState, setModalState] = useState<{
    role: PortalRole;
    category?: string;
  } | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [showLangPrompt, setShowLangPrompt] = useState<boolean>(
    () => route === '/' && !hasSavedLanguageChoice(),
  );

  useEffect(() => {
    if (!demoEnabled) return;
    const onPopState = () => {
      setRoute(getNormalizedRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [demoEnabled]);

  const openModal = (role: PortalRole, preselectedCategory?: string) => {
    setModalState({ role, category: preselectedCategory });
  };

  const isHomeRoute = !demoEnabled || route === '/';

  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip bg-white text-taskoo-ink">
      {demoEnabled && <DemoShellBanner currentRoute={route} />}
      {isHomeRoute && <Navbar onOpenModal={openModal} />}

      <main className={`flex-1 ${!isHomeRoute ? 'bg-taskoo-surface' : ''}`}>
        {demoEnabled && route === '/worker' ? (
          <WorkerPortal />
        ) : demoEnabled && route === '/agent' ? (
          <AgentPortal />
        ) : demoEnabled && route === '/admin' ? (
          <AdminPortal />
        ) : (
          <>
            <HeroPortal onOpenModal={openModal} />
            <TradesDirectory onOpenModal={openModal} />
            <HowToJoinSection onOpenModal={openModal} />
            <BenefitsAndCoverage onOpenModal={openModal} />
          </>
        )}
      </main>

      {isHomeRoute && <MinimalFooter onOpenLegal={setLegalDoc} />}

      <LanguagePromptModal
        open={showLangPrompt && route === '/'}
        onClose={() => setShowLangPrompt(false)}
      />

      <InterestModal
        role={modalState?.role ?? null}
        preselectedCategory={modalState?.category}
        onClose={() => setModalState(null)}
        onSwitchRole={(role) => setModalState({ role })}
      />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;
