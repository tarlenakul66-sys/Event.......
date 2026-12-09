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
    <footer className="border-t border-amber-200/15 bg-[#0e0308]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="font-display text-lg font-bold tracking-wider text-amber-50">
            {config.brandName}
          </p>
          <p className="mt-1.5 text-sm text-amber-100/65">
            {config.ownerName} · {config.location}
            {config.fullAddress ? ` · ${config.fullAddress}` : ''}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-amber-100/80"
        >
          <a href="#services" className="hover:text-white">
            Services
          </a>
          <a href="#gallery" className="hover:text-white">
            Gallery
          </a>
          <a href="#studio" className="hover:text-white">
            Studio
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-amber-300 hover:text-white"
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
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>BOOK ON WHATSAPP</span>
          </a>

          {telUrl ? (
            <a
              href={telUrl}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-amber-200/20 bg-amber-50/5 px-4 py-2 text-xs font-bold text-amber-50 hover:bg-amber-50/10"
            >
              <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>CALL NOW</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onRequestContactSetup}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-amber-200/20 bg-amber-50/5 px-4 py-2 text-xs font-bold text-amber-50 hover:bg-amber-50/10"
            >
              <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>CALL NOW</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
