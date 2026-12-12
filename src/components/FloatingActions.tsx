import { Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  BusinessContactConfig,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';

interface FloatingActionsProps {
  config: BusinessContactConfig;
  onRequestContactSetup: () => void;
}

export function FloatingActions({ config, onRequestContactSetup }: FloatingActionsProps) {
  const whatsappUrl = buildWhatsAppEnquiryUrl(config.whatsappNumber);
  const telUrl = buildTelUrl(config.phoneNumber);

  return (
    <div
      aria-label="Quick booking actions"
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 sm:right-6 sm:bottom-6"
    >
      <a
        href={config.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Follow ${config.brandName} on Instagram`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-pink-300/60 bg-gradient-to-tr from-amber-500 via-rose-500 to-fuchsia-600 text-white shadow-[0_8px_28px_rgba(236,72,153,0.45)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300"
      >
        <Instagram className="h-5 w-5" aria-hidden="true" />
      </a>

      {telUrl ? (
        <a
          href={telUrl}
          aria-label="Call UTKARSH EVENTS & MANAGEMENT now"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/60 bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 text-slate-950 shadow-[0_8px_28px_rgba(245,158,11,0.45)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={onRequestContactSetup}
          aria-label="Call UTKARSH EVENTS & MANAGEMENT now"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/60 bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 text-slate-950 shadow-[0_8px_28px_rgba(245,158,11,0.45)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp with UTKARSH EVENTS & MANAGEMENT"
        className="inline-flex h-12 items-center gap-2 rounded-full border border-emerald-300/50 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-4 text-xs font-extrabold tracking-wide text-white shadow-[0_8px_28px_rgba(16,185,129,0.45)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WHATSAPP</span>
      </a>
    </div>
  );
}
