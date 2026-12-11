import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, CalendarCheck2, Sparkles } from 'lucide-react';
import { HeroCanvas3D } from './HeroCanvas3D';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const traveled = Math.min(Math.max(-rect.top, 0), scrollable);
      setScrollProgress(traveled / scrollable);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      setTilt({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const textFade = Math.max(0, 1 - scrollProgress * 1.85);
  const textShiftX = -scrollProgress * 32;
  const textShiftY = -scrollProgress * 16;

  return (
    <section
      ref={sectionRef}
      id="top"
      data-mood="wedding"
      className="relative h-[160svh] min-h-[1080px] w-full"
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden pt-20 pb-20 lg:justify-center lg:pb-10">
        {/* Crisp Unblurred 3D Scroll-Zoom Stage Centered on Mother Yashoda & Bal Krishna */}
        <HeroCanvas3D mood="wedding" scrollProgress={scrollProgress} tilt={tilt} />

        {/* Only a crisp bottom seam into Slide 2 — zero black/dark overlay across Mother Yashoda & Bal Krishna */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#240614] via-[#240614]/35 to-transparent"
        />

        {/* Desktop Left Card & Mobile Top/Bottom Split so Yashoda & Bal Krishna stay completely unobstructed */}
        <div
          className="relative z-10 flex h-full w-full flex-col justify-between px-4 sm:px-8 lg:h-auto lg:justify-center lg:pl-8 lg:pr-6 will-change-transform"
          style={{
            opacity: textFade,
            transform: `translate3d(${textShiftX.toFixed(1)}px, ${textShiftY.toFixed(1)}px, 0)`,
            pointerEvents: textFade < 0.12 ? 'none' : 'auto',
          }}
        >
          <div className="text-center lg:max-w-[475px] lg:rounded-2xl lg:border lg:border-rose-200/20 lg:bg-[#2a0617]/58 lg:p-6 lg:shadow-[0_14px_40px_rgba(32,4,16,0.38)]">
            {/* Top / Left Headline Block */}
            <div className="font-hero-sans rounded-2xl border border-rose-200/20 bg-[#2a0617]/62 px-4 py-3.5 text-center lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
              <p className="mb-1.5 inline-flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.2em] text-sky-300 uppercase sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300 shrink-0" aria-hidden="true" />
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
                  UTKARSH EVENTS &amp; MANAGEMENT
                </span>
              </p>

              <div className="mb-2.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-medium text-rose-50 sm:mb-3 sm:text-xs">
                <span>Pimpalgaon, Mukhed Phata, Nashik</span>
                <span aria-hidden="true" className="text-rose-300">
                  ·
                </span>
                <span>Hemant Kawale</span>
              </div>

              <h1 className="font-hero text-center text-[1.28rem] font-bold leading-[1.18] tracking-[0.025em] text-white sm:text-[1.72rem] lg:text-[1.85rem] xl:text-[2.05rem]">
                <span className="block animate-gradient-flow bg-gradient-to-r from-pink-300 via-rose-400 to-red-500 bg-clip-text text-transparent">
                  YOUR DREAM EVENT,
                </span>
                <span className="mt-1 block text-white">OUR RESPONSIBILITY.</span>
              </h1>

              <p className="mt-2.5 text-center font-sans text-xs font-semibold leading-snug tracking-wide text-amber-200 sm:text-sm lg:text-[0.95rem]">
                तुमच्या स्वप्नातील सोहळा, आमची खास जबाबदारी!
              </p>

              <p className="mx-auto mt-3 hidden max-w-[390px] text-center text-sm leading-relaxed text-rose-50/95 lg:block">
                Luxury Weddings, Mandap Architecture &amp; Celebrations in Nashik with seamless
                online booking and bespoke floral craftsmanship.
              </p>
            </div>

            {/* Desktop Action Buttons */}
            <div className="font-hero-sans mt-5 hidden flex-wrap items-center justify-center gap-3 lg:flex">
              <a
                href="#booking"
                className="blue-glow-cta inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-600 px-5 py-2.5 text-xs font-bold tracking-wider text-white transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300 whitespace-nowrap shrink-0"
              >
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                <span>BOOK EVENT ONLINE</span>
              </a>

              <a
                href="#gallery"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-sky-300/60 bg-[#091834]/92 px-5 py-2.5 text-xs font-semibold tracking-wider text-sky-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-[#0f264f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
              >
                <span>EXPLORE 56+ SETUPS</span>
                <ArrowDownRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile Floor Action Buttons (sits cleanly at floor bottom leaving Yashoda & Bal Krishna clear) */}
          <div className="font-hero-sans flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
            <a
              href="#booking"
              className="blue-glow-cta inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-600 px-4 py-2 text-xs font-bold tracking-wider text-white transition-transform duration-200 hover:brightness-110 whitespace-nowrap shrink-0"
            >
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>BOOK EVENT ONLINE</span>
            </a>

            <a
              href="#gallery"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-sky-300/60 bg-[#091834]/92 px-4 py-2 text-xs font-semibold tracking-wider text-sky-50 transition-all duration-200 hover:border-cyan-300 whitespace-nowrap shrink-0"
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
