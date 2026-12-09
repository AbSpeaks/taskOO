import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { MinimalFooter } from './components/layout/MinimalFooter';
import { HeroExperience } from './components/sections/HeroExperience';
import { ServiceOverviewBand } from './components/sections/ServiceOverviewBand';
import { StakeholderExperiences } from './components/sections/StakeholderExperiences';
import { VisionExperience } from './components/sections/VisionExperience';
import { ClosingExperience, ModalRole } from './components/sections/ClosingExperience';
import { InterestModal } from './components/modals/InterestModal';
import { LegalModal } from './components/modals/LegalModal';

export function App() {
  const [activeModal, setActiveModal] = useState<ModalRole | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-taskoo-ink">
        <Navbar />

        <main className="flex-1">
          <HeroExperience />
          <ServiceOverviewBand />
          <StakeholderExperiences onOpenModal={setActiveModal} />
          <VisionExperience />
          <ClosingExperience onOpenModal={setActiveModal} />
        </main>

        <MinimalFooter onOpenLegal={setLegalDoc} />

        <InterestModal
          role={activeModal}
          onClose={() => setActiveModal(null)}
          onSwitchRole={setActiveModal}
        />
        <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
