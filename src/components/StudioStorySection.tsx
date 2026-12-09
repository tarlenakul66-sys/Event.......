import { Instagram, MapPin, Sparkles, UserCheck } from 'lucide-react';
import { BusinessContactConfig } from '../config/business';
import { resolveAssetUrl } from '../utils/assets';

interface StudioStorySectionProps {
  config: BusinessContactConfig;
}

export function StudioStorySection({ config }: StudioStorySectionProps) {
  return (
    <section id="studio" className="relative overflow-hidden py-20 lg:py-28">
      {/* Subtle Local Indian Wedding Traditional Drapes Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={resolveAssetUrl('/assets/aistudio/IMG_20261208_185102_b3cda86c.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.15] saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#12040a] via-[#12040a]/82 to-[#12040a]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-amber-200/15 bg-gradient-to-br from-[#230813]/92 via-[#17050c]/95 to-[#280b16]/92 p-8 sm:p-12 lg:p-16">
          {/* Subtle Warm Lighting Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none -top-24 -left-24 absolute h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none -right-24 -bottom-24 absolute h-72 w-72 rounded-full bg-rose-600/20 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
                Leadership &amp; Craft
              </p>
              <h2 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-amber-50 sm:text-4xl lg:text-5xl">
                Architectural Wedding Design Rooted in Nashik
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-amber-100/80">
                Led by <strong className="font-semibold text-white">{config.ownerName}</strong>,{' '}
                <strong className="font-semibold text-white">{config.brandName}</strong> blends
                authentic Indian ceremonial artistry with next-generation spatial engineering,
                vibrant architectural lighting, and disciplined on-ground execution.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-amber-200/12 pt-8 sm:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase">
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Founder &amp; Director</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-amber-50">
                    {config.ownerName}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-300 uppercase">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Home Studio</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-amber-50">
                    Nashik, Maharashtra
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-orange-300 uppercase">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Design Philosophy</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-amber-50">
                    Bespoke &amp; Immersive
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-amber-200/15 bg-amber-50/[0.04] p-7 lg:col-span-5">
              <div>
                <p className="font-editorial text-2xl italic leading-snug text-amber-50">
                  &ldquo;Every mandap, entrance, and stage is sculpted as a living memory—where
                  sacred Indian tradition meets luminous contemporary craft.&rdquo;
                </p>
                <p className="mt-4 text-xs font-medium tracking-wide text-amber-200/70">
                  {config.ownerName} · {config.brandName}
                </p>
              </div>

              <div className="mt-8 border-t border-amber-200/12 pt-6">
                <p className="mb-3 text-xs font-medium text-amber-200/70">
                  Follow our latest Nashik installations &amp; reels
                </p>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 px-5 py-3 text-sm font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram {config.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
