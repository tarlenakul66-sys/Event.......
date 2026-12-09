import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BusinessContactConfig, buildWhatsAppEnquiryUrl } from '../config/business';

interface NavbarProps {
  config: BusinessContactConfig;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#studio', label: 'Studio' },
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

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-amber-200/15 bg-[#12040a]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base font-bold tracking-wider text-amber-100 whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          UTKARSH EVENTS
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-amber-100/80 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors duration-150 hover:text-amber-50 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:scale-x-0 after:bg-gradient-to-r after:from-amber-400 after:to-rose-400 after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2 text-xs font-bold tracking-wide text-slate-950 transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BOOK ON WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/20 bg-amber-50/5 text-amber-50 md:hidden focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {menuOpen && (
        <div className="border-t border-amber-200/15 bg-[#18060e] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] flex items-center rounded-lg px-3 text-base font-medium text-amber-100/90 hover:bg-amber-50/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2.5 text-sm font-bold text-slate-950"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>BOOK ON WHATSAPP</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
