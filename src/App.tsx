import { useEffect, useState } from 'react';
import { AlertTriangle, ExternalLink } from 'lucide-react';
import {
  BusinessContactConfig,
  loadContactSettings,
  saveContactSettings,
} from './config/business';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { GallerySection } from './components/GallerySection';
import { BookingFormSection } from './components/BookingFormSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ContactLocationSection } from './components/ContactLocationSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { BackgroundBansuriAudio } from './components/BackgroundBansuriAudio';

export default function App() {
  const [contactConfig, setContactConfig] = useState<BusinessContactConfig>(() =>
    loadContactSettings()
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const [highlightPrompt, setHighlightPrompt] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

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
    <div className="min-h-screen bg-[#18050f] text-rose-50">
      {mapsQuotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 border-b border-amber-400/40 bg-amber-950/95 px-4 py-2.5 text-center text-xs font-semibold text-amber-100 backdrop-blur-md"
        >
          <span className="inline-flex flex-wrap items-center justify-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span>
              Google Maps daily demo quota reached. Set up billing or your own Cloud project API key to restore map tiles.
            </span>
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-rose-300 underline underline-offset-4 hover:text-white"
            >
              <span>Learn more</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </span>
        </div>
      )}

      <Navbar config={contactConfig} />

      <main>
        {/* 1. Dashboard / Home */}
        <HeroSection />

        {/* 2. Features */}
        <FeaturesSection config={contactConfig} />

        {/* 3. Gallery */}
        <GallerySection
          config={contactConfig}
          onRequestContactSetup={handleRequestContactSetup}
        />

        {/* 4. Online Booking Form */}
        <BookingFormSection config={contactConfig} />

        {/* 5. Customer Reviews */}
        <ReviewsSection />

        {/* 6. FAQ (Marathi) */}
        <FaqSection />

        {/* 7. Contact & Location */}
        <ContactLocationSection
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
      <BackgroundBansuriAudio />
    </div>
  );
}
