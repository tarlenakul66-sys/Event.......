import { useEffect, useState } from 'react';
import { Instagram, Menu, MessageCircle, Phone, X } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  BusinessContactConfig,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';
import { resolveAssetUrl } from '../utils/assets';

interface NavbarProps {
  config: BusinessContactConfig;
}

const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#booking', label: 'Booking' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ config }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const whatsappUrl = buildWhatsAppEnquiryUrl(config.whatsappNumber);
  const telUrl = buildTelUrl(config.phoneNumber) ?? 'tel:+917796319647';
  const logoSrc = resolveAssetUrl(BRAND_LOGO_URL);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rose-400/20 bg-[#18050f]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo + Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-sm font-bold tracking-wider text-white whitespace-nowrap shrink-0 sm:text-base xl:text-lg focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <img
            src={logoSrc}
            alt="UTKARSH EVENTS & MANAGEMENT Logo"
            className="h-10 w-10 rounded-full bg-white p-0.5 object-cover ring-2 ring-rose-400/50 shadow-[0_0_16px_rgba(244,63,94,0.35)] shrink-0"
          />
          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
            UTKARSH EVENTS
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3.5 xl:gap-5 text-xs xl:text-sm font-medium text-rose-100/80 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:scale-x-0 after:bg-gradient-to-r after:from-pink-400 after:to-red-500 after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-rose-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct Call, WhatsApp, Instagram + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={telUrl}
            aria-label="Call UTKARSH EVENTS & MANAGEMENT"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-3 py-2 text-xs font-extrabold tracking-wide text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.35)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">CALL</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-3 py-2 text-xs font-bold tracking-wide text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WHATSAPP</span>
          </a>

          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow ${config.instagramHandle} on Instagram`}
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 px-3 py-2 text-xs font-bold tracking-wide text-white shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300"
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">INSTAGRAM</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-rose-400/30 bg-rose-500/15 text-rose-50 lg:hidden focus-visible:outline-2 focus-visible:outline-rose-400"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {menuOpen && (
        <div className="border-t border-rose-400/20 bg-[#200614]/95 px-6 py-4 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] flex items-center rounded-xl border border-rose-400/15 bg-rose-500/10 px-3 text-sm font-medium text-rose-100 hover:border-rose-400/45 hover:bg-rose-500/20 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <a
              href={telUrl}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-4 py-2 text-sm font-extrabold text-slate-950 shadow-lg"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>CALL NOW</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-4 py-2 text-sm font-bold text-white shadow-lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WHATSAPP</span>
            </a>

            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 px-4 py-2 text-sm font-bold text-white shadow-lg"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>INSTAGRAM</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
