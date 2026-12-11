import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import {
  BusinessContactConfig,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  filterGalleryItems,
} from '../data/eventsData';
import { resolveAssetUrl } from '../utils/assets';

interface GallerySectionProps {
  config: BusinessContactConfig;
  onRequestContactSetup: () => void;
}

function BlueprintArtwork({ item }: { item: GalleryItem }) {
  const [c1, c2, c3] = item.palette;
  return (
    <div
      style={{
        background: `radial-gradient(circle at 22% 25%, ${c1}35, transparent 55%), radial-gradient(circle at 80% 75%, ${c2}35, transparent 55%), linear-gradient(145deg, #1b0610 0%, #2a0a18 100%)`,
      }}
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-8"
    >
      <svg viewBox="0 0 360 240" className="h-full w-full max-w-[320px]" fill="none" aria-hidden="true">
        <circle cx="180" cy="120" r="88" stroke={c1} strokeWidth="1.5" strokeOpacity="0.65" strokeDasharray="6 6" />
        <circle cx="180" cy="120" r="64" stroke={c2} strokeWidth="2" strokeOpacity="0.85" />
        <polygon points="180,38 250,120 180,202 110,120" stroke={c3} strokeWidth="1.8" strokeOpacity="0.8" />
        <path d="M90 175C130 138 230 138 270 175" stroke={c1} strokeWidth="2" />
        <circle cx="180" cy="120" r="14" fill={c2} fillOpacity="0.35" stroke="#FFFFFF" strokeOpacity="0.8" />
      </svg>
    </div>
  );
}

export function GallerySection({ config, onRequestContactSetup }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleItems = filterGalleryItems(GALLERY_ITEMS, activeCategory);
  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleItems.length]);

  const telUrl = buildTelUrl(config.phoneNumber);

  return (
    <section id="gallery" className="relative overflow-hidden py-20 lg:py-28">
      {/* Subtle Local Indian Wedding Background Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={resolveAssetUrl('/assets/aistudio/IMG_20261208_185133_4dc7ceaf.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.14] saturate-115"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#12040a] via-[#12040a]/82 to-[#12040a]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
              Real Events &amp; Showcase
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-amber-50 sm:text-5xl">
              Utkarsh Wedding &amp; Celebration Gallery
            </h2>
          </div>

          {/* Interactive Category Filter Controls (single row on desktop) */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-1 rounded-2xl border border-amber-200/15 bg-[#200811]/85 p-1.5 xl:flex-nowrap shrink-0"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-md'
                      : 'text-amber-100/80 hover:bg-amber-50/10 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento-Style 3D Hover Gallery Grid */}
        <div
          data-testid="gallery-grid"
          data-category={activeCategory}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item, idx) => {
            const isFeaturedSpan = activeCategory === 'All' && idx === 0;
            const isRowOneCompanion = activeCategory === 'All' && idx === 1;
            const showPhoto = Boolean(item.imageUrl) && !brokenImages[item.id];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Inspect ${item.title} (${item.serviceTag})`}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-amber-200/15 bg-[#1b060f] text-left transition-transform duration-300 hover:-translate-y-1.5 hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                  isFeaturedSpan
                    ? 'md:col-span-2 lg:col-span-2 aspect-[16/10] lg:aspect-auto lg:h-[420px]'
                    : isRowOneCompanion
                    ? 'aspect-[4/3] lg:aspect-auto lg:h-[420px]'
                    : 'aspect-[4/3]'
                }`}
              >
                {showPhoto ? (
                  <img
                    src={resolveAssetUrl(item.imageUrl!)}
                    alt={`${item.title} — ${item.serviceTag} in ${item.location}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`h-full w-full object-cover ${item.imagePositionClass ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                ) : (
                  <BlueprintArtwork item={item} />
                )}

                {/* Measured Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12040a]/95 via-[#12040a]/40 to-transparent"
                />

                {/* Top-Right Expand Affordance */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-200/25 bg-[#12040a]/75 text-amber-50 opacity-85 transition-all duration-200 group-hover:scale-110 group-hover:border-amber-400 group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>

                {/* Clean Unboxed Metadata + Title */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
                    <span>{item.serviceTag}</span>
                    <span aria-hidden="true" className="text-amber-100/40">
                      ·
                    </span>
                    <span className="text-amber-100/80">{item.year}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-amber-50 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-amber-100/80">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-amber-200/20 bg-[#1a060e] shadow-2xl lg:flex-row">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/25 bg-[#12040a]/85 text-amber-50 transition-colors hover:bg-amber-50/15 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Media Viewport */}
            <div className="relative flex-1 bg-[#12040a] min-h-[260px] lg:min-h-[460px]">
              {activeItem.imageUrl && !brokenImages[activeItem.id] ? (
                <img
                  src={resolveAssetUrl(activeItem.imageUrl)}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full max-h-[60vh] lg:max-h-[88vh] object-contain"
                />
              ) : (
                <BlueprintArtwork item={activeItem} />
              )}

              {/* Prev / Next Controls */}
              {visibleItems.length > 1 && (
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Previous gallery photo"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/25 bg-[#12040a]/80 text-amber-50 hover:bg-amber-50/15 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery photo"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visibleItems.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/25 bg-[#12040a]/80 text-amber-50 hover:bg-amber-50/15 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Details & Direct Two-Method Booking */}
            <div className="flex w-full flex-col justify-between p-6 lg:w-[360px] lg:p-8">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 pr-12 text-xs font-medium text-amber-300">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>{activeItem.serviceTag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-100/70">{activeItem.year}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-amber-50">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs text-amber-200/65">{activeItem.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-amber-100/85">
                  {activeItem.description}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={buildWhatsAppEnquiryUrl(config.whatsappNumber, {
                    serviceName: `${activeItem.serviceTag} (${activeItem.title})`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-3 text-sm font-bold text-slate-950 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>BOOK ON WHATSAPP</span>
                </a>

                {telUrl ? (
                  <a
                    href={telUrl}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-200/25 bg-amber-50/5 px-5 py-3 text-sm font-semibold text-amber-50 hover:bg-amber-50/10 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    <span>CALL NOW</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(null);
                      onRequestContactSetup();
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-200/25 bg-amber-50/5 px-5 py-3 text-sm font-semibold text-amber-50 hover:bg-amber-50/10 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    <span>CALL NOW</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
