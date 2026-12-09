import { ArrowDownRight } from 'lucide-react';
import { HeroCanvas3D } from './HeroCanvas3D';

export function HeroSection() {
  return (
    <section
      id="top"
      data-mood="wedding"
      className="relative flex min-h-[700px] h-[100svh] max-h-[980px] w-full flex-col justify-center overflow-hidden pt-20 pb-20 sm:pb-8"
    >
      {/* Isolated 3D Photo-to-Spatial Zoom-Out Video Canvas */}
      <HeroCanvas3D mood="wedding" />

      {/* Readability gradient scrim over left text column (desktop) and full backdrop (mobile), keeping floral stage glowing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14040a]/78 via-[#14040a]/52 to-[#12040a]/92 lg:bg-gradient-to-r lg:from-[#12040a]/90 lg:via-[#14040a]/50 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#12040a] to-transparent"
      />

      {/* Semantic Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-amber-300 uppercase">
            UTKARSH EVENTS &amp; MANAGEMENT
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-amber-100/80">
            <span>Nashik, Maharashtra, India</span>
            <span aria-hidden="true" className="text-amber-400">
              ·
            </span>
            <span>Curated by Hemant Kawale</span>
          </div>

          <h1 className="text-balance font-display text-4xl font-bold leading-[1.06] tracking-tight text-amber-50 sm:text-6xl lg:text-[4.25rem]">
            WE TURN MOMENTS{' '}
            <span className="animate-gradient-flow bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
              INTO MAGIC.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-amber-100/85 sm:text-lg">
            Experience Extraordinary Weddings, Celebrations &amp; Events. Grand Indian mandaps,
            warm marigold florals, and futuristic architectural lighting crafted for timeless
            celebrations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#gallery"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 px-6 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-rose-950/60 transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-amber-200/30 bg-[#1f0811]/90 px-6 py-3 text-sm font-semibold tracking-wide text-amber-50 transition-colors duration-200 hover:border-amber-400/80 hover:bg-[#2c0b18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
            >
              <span>CONTACT US</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
