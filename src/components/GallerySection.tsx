import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import {
  BusinessContactConfig,
  buildBeforeAfterWhatsAppUrl,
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
import {
  useInteractiveTilt,
  useSectionReveal,
  useSectionScrollProgress,
} from '../hooks/useSectionMotion';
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
        background: `radial-gradient(circle at 22% 25%, ${c1}35, transparent 55%), radial-gradient(circle at 80% 75%, ${c2}35, transparent 55%), linear-gradient(145deg, #040d26 0%, #0a1b47 100%)`,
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

function GalleryTiltCard({
  item,
  idx,
  isFeaturedSpan,
  isRowOneCompanion,
  showPhoto,
  onSelect,
  onImageError,
}: {
  item: GalleryItem;
  idx: number;
  isFeaturedSpan: boolean;
  isRowOneCompanion: boolean;
  showPhoto: boolean;
  onSelect: () => void;
  onImageError: () => void;
}) {
  const { tiltState, onMouseMove, onMouseLeave } = useInteractiveTilt(4.5);

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      aria-label={`Inspect ${item.title} (${item.serviceTag})`}
      style={
        tiltState.active
          ? {
              transform: `perspective(1050px) rotateX(${tiltState.rx}deg) rotateY(${tiltState.ry}deg) translate3d(0, -6px, 0)`,
              willChange: 'transform',
            }
          : undefined
      }
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-rose-400/20 bg-[#240614] text-left shadow-lg transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-pink-300/65 hover:shadow-[0_22px_48px_rgba(244,63,94,0.3)] focus-visible:outline-2 focus-visible:outline-rose-400 ${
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
          onError={onImageError}
          className={`h-full w-full object-cover ${item.imagePositionClass ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
        />
      ) : (
        <BlueprintArtwork item={item} />
      )}

      {/* Interactive 3D Luminous Glaze Following Cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tiltState.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${tiltState.px}% ${tiltState.py}%, rgba(251, 113, 133, 0.24), transparent 68%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18050f]/95 via-[#240614]/45 to-transparent"
      />

      <span
        aria-hidden="true"
        className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-rose-300/35 bg-[#18050f]/75 text-rose-50 opacity-85 transition-all duration-200 group-hover:scale-110 group-hover:border-pink-300 group-hover:opacity-100"
      >
        <Maximize2 className="h-4 w-4" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-medium text-rose-300">
          <span>{item.serviceTag}</span>
          <span aria-hidden="true" className="text-rose-200/40">
            ·
          </span>
          <span className="text-rose-100/85">{item.year}</span>
        </div>
        <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-rose-100/85">
          {item.description}
        </p>
      </div>
    </button>
  );
}

export function GallerySection({ config, onRequestContactSetup }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgress = useSectionScrollProgress(sectionRef);
  const revealed = useSectionReveal(sectionRef);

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
  const bgParallaxX = (scrollProgress - 0.5) * 32;
  const bgParallaxY = (scrollProgress - 0.5) * -48;
  const orbShift = scrollProgress * 75;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#1a081d] via-[#260b24] to-[#04181c] py-20 lg:py-28"
    >
      {/* Subtle Velvet Plum Wedding Counter-Parallax Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={resolveAssetUrl('/assets/aistudio/IMG_20261208_185133_4dc7ceaf.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          style={{
            transform: `translate3d(${bgParallaxX.toFixed(1)}px, ${bgParallaxY.toFixed(1)}px, 0) scale(1.09)`,
          }}
          className="h-full w-full object-cover object-center opacity-[0.11] saturate-115 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a081d]/92 via-[#240a22]/86 to-[#04181c]" />
      </div>
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(${(-orbShift).toFixed(1)}px, ${(orbShift * 0.45).toFixed(1)}px, 0)` }}
        className="pointer-events-none absolute top-24 right-0 h-96 w-96 rounded-full bg-rose-600/18 blur-3xl will-change-transform"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
          }}
          className="mb-10 flex flex-col gap-6 transition-all duration-700 ease-out xl:flex-row xl:items-end xl:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.22em] text-rose-300 uppercase">
              Real Events &amp; Showcase
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Utkarsh Wedding &amp; Celebration Gallery
            </h2>
            <p className="mt-2.5 text-sm text-rose-200/80">
              Want transformation comparisons? Request Before &amp; After setup photos directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col gap-3 xl:items-end">
            {/* Before & After WhatsApp Gallery Request */}
            <a
              href={buildBeforeAfterWhatsAppUrl(config.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-2 self-start rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/25 xl:self-end"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              <span>Get Before &amp; After Photos on WhatsApp</span>
            </a>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap items-center gap-1 rounded-2xl border border-rose-400/25 bg-[#240614]/85 p-1.5 backdrop-blur-xl xl:flex-nowrap shrink-0"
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
                    className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-400 ${
                      isActive
                        ? 'bg-gradient-to-r from-pink-500 via-rose-500 to-red-600 text-white shadow-[0_0_20px_rgba(244,63,94,0.45)]'
                        : 'text-rose-100/80 hover:bg-rose-500/15 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pink + Red 3D Hover Gallery Grid */}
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
              <GalleryTiltCard
                key={item.id}
                item={item}
                idx={idx}
                isFeaturedSpan={isFeaturedSpan}
                isRowOneCompanion={isRowOneCompanion}
                showPhoto={showPhoto}
                onSelect={() => setSelectedIndex(idx)}
                onImageError={() =>
                  setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                }
              />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10030a]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="blue-glass-card relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl shadow-2xl lg:flex-row">
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-rose-300/30 bg-[#18050f]/85 text-white transition-colors hover:bg-rose-500/20 focus-visible:outline-2 focus-visible:outline-rose-400"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex-1 bg-[#18050f] min-h-[260px] lg:min-h-[460px]">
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-rose-300/30 bg-[#18050f]/85 text-white hover:bg-rose-500/20 focus-visible:outline-2 focus-visible:outline-rose-400"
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-rose-300/30 bg-[#18050f]/85 text-white hover:bg-rose-500/20 focus-visible:outline-2 focus-visible:outline-rose-400"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex w-full flex-col justify-between p-6 lg:w-[360px] lg:p-8">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 pr-12 text-xs font-medium text-rose-300">
                  <Sparkles className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                  <span>{activeItem.serviceTag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-rose-100/75">{activeItem.year}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs text-rose-200/70">{activeItem.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-rose-100/85">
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
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-5 py-3 text-sm font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>BOOK ON WHATSAPP</span>
                </a>

                <a
                  href={buildBeforeAfterWhatsAppUrl(config.whatsappNumber, activeItem.serviceTag)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-5 py-3 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Before &amp; After Photos</span>
                </a>

                {telUrl ? (
                  <a
                    href={telUrl}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-gradient-to-r from-amber-500/20 to-orange-600/25 px-5 py-3 text-sm font-bold text-amber-100 hover:bg-amber-500/30 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <Phone className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>CALL NOW</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(null);
                      onRequestContactSetup();
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-gradient-to-r from-amber-500/20 to-orange-600/25 px-5 py-3 text-sm font-bold text-amber-100 hover:bg-amber-500/30 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <Phone className="h-4 w-4 text-amber-300" aria-hidden="true" />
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
