import { useState } from 'react';
import {
  BusinessContactConfig,
  loadContactSettings,
  saveContactSettings,
} from './config/business';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { StudioStorySection } from './components/StudioStorySection';
import { ContactBookingSection } from './components/ContactBookingSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { WeddingMusicPlayer } from './components/WeddingMusicPlayer';

export default function App() {
  const [contactConfig, setContactConfig] = useState<BusinessContactConfig>(() =>
    loadContactSettings()
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const [highlightPrompt, setHighlightPrompt] = useState(false);

  const handleSaveConfig = (
    updates: Pick<BusinessContactConfig, 'phoneNumber' | 'whatsappNumber' | 'fullAddress'>
  ) => {
    const next = saveContactSettings(updates);
    setContactConfig(next);
    setHighlightPrompt(false);
  };

  const handleRequestContactSetup = () => {
    setEditorOpen(true);
    setHighlightPrompt(true);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const phoneInput = document.getElementById('edit-phone-number');
      phoneInput?.focus();
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#12040a] text-amber-50">
      <Navbar config={contactConfig} />

      <main>
        <HeroSection />
        <ServicesSection config={contactConfig} />
        <GallerySection
          config={contactConfig}
          onRequestContactSetup={handleRequestContactSetup}
        />
        <StudioStorySection config={contactConfig} />
        <ContactBookingSection
          config={contactConfig}
          editorOpen={editorOpen}
          onToggleEditor={(open) => {
            setEditorOpen(open);
            if (!open) setHighlightPrompt(false);
          }}
          onSaveConfig={handleSaveConfig}
          highlightPrompt={highlightPrompt}
        />
      </main>

      <Footer
        config={contactConfig}
        onRequestContactSetup={handleRequestContactSetup}
      />
      <FloatingActions
        config={contactConfig}
        onRequestContactSetup={handleRequestContactSetup}
      />
      <WeddingMusicPlayer />
    </div>
  );
}
