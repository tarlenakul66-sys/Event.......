import { Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  BusinessContactConfig,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';

interface FooterProps {
  config: BusinessContactConfig;
  onRequestContactSetup: () => void;
}

export function Footer({ config, onRequestContactSetup }: FooterProps) {
  const whatsappUrl = buildWhatsAppEnquiryUrl(config.whatsappNumber);
  const telUrl = buildTelUrl(config.phoneNumber);

  return (
    <footer className="border-t border-rose-400/20 bg-[#10030a]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-12 pb-24 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="font-display text-lg font-bold tracking-wider bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
            {config.brandName}
          </p>
          <p className="mt-1.5 text-sm text-rose-200/75">
            {config.ownerName} · {config.location}
            {config.fullAddress ? ` · ${config.fullAddress}` : ''}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-sm text-rose-100/80"
        >
          <a href="#features" className="hover:text-rose-300">
            Features
          </a>
          <a href="#gallery" className="hover:text-rose-300">
            Gallery
          </a>
          <a href="#booking" className="hover:text-rose-300">
            Book Online
          </a>
          <a href="#reviews" className="hover:text-rose-300">
            Reviews
          </a>
          <a href="#faq" className="hover:text-rose-300">
            FAQ
          </a>
          <a href="#contact" className="hover:text-rose-300">
            Contact
          </a>
          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-rose-300 hover:text-white"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>{config.instagramHandle}</span>
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-4 py-2 text-xs font-bold text-white shadow-[0_0_18px_rgba(16,185,129,0.35)] hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>BOOK ON WHATSAPP</span>
          </a>

          {telUrl ? (
            <a
              href={telUrl}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.3)] hover:brightness-110"
            >
              <Phone className="h-4 w-4 text-slate-950" aria-hidden="true" />
              <span>CALL NOW</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onRequestContactSetup}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.3)] hover:brightness-110"
            >
              <Phone className="h-4 w-4 text-slate-950" aria-hidden="true" />
              <span>CALL NOW</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
