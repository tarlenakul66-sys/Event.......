import { ArrowDownRight, CalendarCheck2, Sparkles } from 'lucide-react';
import { HeroCanvas3D } from './HeroCanvas3D';

export function HeroSection() {
  return (
    <section
      id="top"
      data-mood="wedding"
      className="relative flex min-h-[700px] h-[100svh] max-h-[980px] w-full flex-col justify-center overflow-hidden pt-20 pb-20 sm:pb-10"
    >
      {/* Isolated 3D Spatial Mandap Diorama */}
      <HeroCanvas3D mood="wedding" />

      {/* Pink + Red Left Readability Scrim + Smooth Fade into Slide 2 (photo stays unblurred & sharp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(20,3,11,0.86)_0%,rgba(38,5,18,0.68)_65%,rgba(20,3,11,0.34)_100%)] lg:bg-[linear-gradient(90deg,rgba(20,3,11,0.88)_0%,rgba(40,5,18,0.68)_33%,rgba(52,7,23,0.26)_50%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#240614] via-[#2b0717]/65 to-transparent"
      />

      {/* Semantic Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
        <div className="max-w-2xl drop-shadow-[0_3px_18px_rgba(12,2,7,0.95)]">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-sky-300 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
              UTKARSH EVENTS &amp; MANAGEMENT
            </span>
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-rose-100/90">
            <span>Pimpalgaon, Mukhed Phata, Nashik</span>
            <span aria-hidden="true" className="text-rose-400">
              ·
            </span>
            <span>Curated by Hemant Kawale</span>
          </div>

          <h1 className="text-balance font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.35rem]">
            <span className="animate-gradient-flow bg-gradient-to-r from-pink-300 via-rose-400 to-red-500 bg-clip-text text-transparent">
              WE TURN MOMENTS
            </span>{' '}
            <span className="text-white">INTO MAGIC.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-rose-50/90 sm:text-lg">
            Experience Luxury Weddings, Mandap Architecture &amp; Celebrations in Nashik. Seamless
            online booking, live date checks, budget planning, and bespoke floral craftsmanship.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#booking"
              className="blue-glow-cta inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-600 px-6 py-3 text-sm font-bold tracking-wide text-white transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300 whitespace-nowrap shrink-0"
            >
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>BOOK EVENT ONLINE</span>
            </a>

            <a
              href="#gallery"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-sky-300/50 bg-[#091834]/92 px-6 py-3 text-sm font-semibold tracking-wide text-sky-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-[#0f264f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
            >
              <span>EXPLORE 56+ SETUPS</span>
              <ArrowDownRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
