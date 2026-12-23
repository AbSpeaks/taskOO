import { useState } from 'react';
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

export function App() {
  const [modalState, setModalState] = useState<{
    role: PortalRole;
    category?: string;
  } | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [showLangPrompt, setShowLangPrompt] = useState<boolean>(() => !hasSavedLanguageChoice());

  const openModal = (role: PortalRole, preselectedCategory?: string) => {
    setModalState({ role, category: preselectedCategory });
  };

  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip bg-white text-taskoo-ink">
      <Navbar onOpenModal={openModal} />

      <main className="flex-1">
        <HeroPortal onOpenModal={openModal} />
        <TradesDirectory onOpenModal={openModal} />
        <HowToJoinSection onOpenModal={openModal} />
        <BenefitsAndCoverage onOpenModal={openModal} />
      </main>

      <MinimalFooter onOpenLegal={setLegalDoc} />

      <LanguagePromptModal
        open={showLangPrompt}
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
