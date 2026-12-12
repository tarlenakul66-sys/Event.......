import { Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  BusinessContactConfig,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';
import { resolveAssetUrl } from '../utils/assets';

interface FooterProps {
  config: BusinessContactConfig;
  onRequestContactSetup: () => void;
}

export function Footer({ config, onRequestContactSetup }: FooterProps) {
  const whatsappUrl = buildWhatsAppEnquiryUrl(config.whatsappNumber);
  const telUrl = buildTelUrl(config.phoneNumber);
  const logoSrc = resolveAssetUrl(BRAND_LOGO_URL);

  return (
    <footer className="border-t border-rose-400/20 bg-[#10030a]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-12 pb-24 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex items-center gap-3.5">
          <img
            src={logoSrc}
            alt="UTKARSH EVENTS & MANAGEMENT Logo"
            className="h-14 w-14 rounded-full bg-white p-0.5 object-cover ring-2 ring-rose-400/45 shadow-[0_0_20px_rgba(244,63,94,0.3)] shrink-0"
          />
          <div>
            <p className="font-display text-lg font-bold tracking-wider bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
              {config.brandName}
            </p>
            <p className="mt-1 text-sm text-rose-200/75">
              {config.ownerName} · {config.location}
              {config.fullAddress ? ` · ${config.fullAddress}` : ''}
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-4 text-sm text-rose-100/80"
        >
          <a href="#features" className="hover:text-rose-300 whitespace-nowrap">
            Features
          </a>
          <a href="#gallery" className="hover:text-rose-300 whitespace-nowrap">
            Gallery
          </a>
          <a href="#booking" className="hover:text-rose-300 whitespace-nowrap">
            Book Online
          </a>
          <a href="#reviews" className="hover:text-rose-300 whitespace-nowrap">
            Reviews
          </a>
          <a href="#faq" className="hover:text-rose-300 whitespace-nowrap">
            FAQ
          </a>
          <a href="#contact" className="hover:text-rose-300 whitespace-nowrap">
            Contact
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 lg:flex-nowrap">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-3.5 py-2 text-xs font-bold text-white shadow-[0_0_18px_rgba(16,185,129,0.35)] hover:brightness-110 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WHATSAPP</span>
          </a>

          {telUrl ? (
            <a
              href={telUrl}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.3)] hover:brightness-110 whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-slate-950 shrink-0" aria-hidden="true" />
              <span>CALL NOW</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onRequestContactSetup}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.3)] hover:brightness-110 whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-slate-950 shrink-0" aria-hidden="true" />
              <span>CALL NOW</span>
            </button>
          )}

          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-[0_0_18px_rgba(236,72,153,0.35)] hover:brightness-110 whitespace-nowrap"
          >
            <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>INSTAGRAM</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
