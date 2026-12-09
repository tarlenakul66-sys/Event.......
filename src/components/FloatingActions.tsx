import { MessageCircle, Phone } from 'lucide-react';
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
      {telUrl ? (
        <a
          href={telUrl}
          aria-label="Call UTKARSH EVENTS & MANAGEMENT now"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-200/30 bg-gradient-to-tr from-amber-500 to-rose-600 text-white shadow-xl shadow-black/50 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={onRequestContactSetup}
          aria-label="Call UTKARSH EVENTS & MANAGEMENT now"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-200/30 bg-gradient-to-tr from-amber-500 to-rose-600 text-white shadow-xl shadow-black/50 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp with UTKARSH EVENTS & MANAGEMENT"
        className="inline-flex h-12 items-center gap-2 rounded-full border border-amber-200/30 bg-gradient-to-r from-emerald-500 to-teal-400 px-4 text-xs font-extrabold tracking-wide text-slate-950 shadow-xl shadow-black/50 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WHATSAPP</span>
      </a>
    </div>
  );
}
