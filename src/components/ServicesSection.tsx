import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BusinessContactConfig, buildWhatsAppEnquiryUrl } from '../config/business';
import { SERVICES, ServiceItem } from '../data/eventsData';
import { ServiceEmblem } from './ServiceEmblem';
import { resolveAssetUrl } from '../utils/assets';

interface ServicesSectionProps {
  config: BusinessContactConfig;
}

function ServiceCard3D({
  service,
  whatsappNumber,
}: {
  service: ServiceItem;
  whatsappNumber: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 11,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const enquiryUrl = buildWhatsAppEnquiryUrl(whatsappNumber, {
    serviceName: service.title,
  });

  return (
    <div className="perspective-1200">
      <article
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="preserve-3d group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-amber-200/15 bg-[#200811]/80 p-6 backdrop-blur-md transition-colors duration-200 hover:border-amber-300/35 hover:bg-[#2a0b17]/90"
      >
        {/* Dynamic pointer-tracked warm glow */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, ${service.glowColor}, transparent 70%)`,
            opacity: tilt.active ? 1 : 0,
            transition: 'opacity 200ms ease',
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Top Accent Line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${service.accentGradient} opacity-80 transition-opacity group-hover:opacity-100`}
        />

        <div className="relative z-10">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="rounded-xl border border-amber-200/15 bg-[#16050b]/90 p-2.5">
              <ServiceEmblem motif={service.motif} />
            </div>
            <span className="font-sans text-xs font-semibold tracking-widest text-amber-300/70 tabular-nums">
              {service.indexLabel}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold tracking-tight text-amber-50">
            {service.title}
          </h3>
          <p className="mt-1 text-xs font-medium tracking-wide text-amber-300">
            {service.subtitle}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-amber-100/75">
            {service.description}
          </p>
        </div>

        <div className="relative z-10 mt-6 border-t border-amber-200/12 pt-4">
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-amber-200/20 bg-amber-50/[0.06] px-4 py-2 text-xs font-semibold tracking-wide text-amber-50 transition-all duration-150 hover:border-emerald-400/60 hover:bg-emerald-500/15 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Book {service.title} on WhatsApp</span>
          </a>
        </div>
      </article>
    </div>
  );
}

export function ServicesSection({ config }: ServicesSectionProps) {
  return (
    <section id="services" className="relative overflow-hidden py-20 lg:py-28">
      {/* Subtle Local Indian Wedding Background Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={resolveAssetUrl('/src/assets/images/portfolio_royal_mandap_1796735236194.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.16] saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#12040a] via-[#12040a]/78 to-[#12040a]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
              Signature Capabilities
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-amber-50 sm:text-5xl">
              Nine Bespoke Disciplines of Spatial Celebration
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-amber-100/80">
            From sacred Nashik mandaps and traditional Haldi courtyards to grand floral entrances,
            every setup is handcrafted with authentic Indian warmth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard3D
              key={service.id}
              service={service}
              whatsappNumber={config.whatsappNumber}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
