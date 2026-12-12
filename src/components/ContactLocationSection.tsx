import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  Check,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Instagram,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  RotateCcw,
  Sparkles,
  User,
} from 'lucide-react';
import {
  ADMIN_WHATSAPP_DISPLAY,
  BRAND_LOGO_URL,
  BusinessContactConfig,
  DEFAULT_BUSINESS_CONFIG,
  buildBeforeAfterWhatsAppUrl,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';
import { SERVICES } from '../data/eventsData';
import { db, handleFirestoreError } from '../firebase';
import {
  useInteractiveTilt,
  useSectionReveal,
  useSectionScrollProgress,
} from '../hooks/useSectionMotion';
import { resolveAssetUrl } from '../utils/assets';
import { FIELD_LIMITS, validateCallbackPayload } from '../utils/validation';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

interface ContactLocationSectionProps {
  config: BusinessContactConfig;
  editorOpen: boolean;
  onToggleEditor: (open: boolean) => void;
  onSaveConfig: (
    updates: Pick<BusinessContactConfig, 'phoneNumber' | 'whatsappNumber' | 'fullAddress'>
  ) => void;
  highlightPrompt?: boolean;
}

function ContactGlassCard({
  children,
  className = '',
  id,
  delayMs = 0,
  revealed,
  glowColor = 'rgba(56, 189, 248, 0.16)',
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delayMs?: number;
  revealed: boolean;
  glowColor?: string;
}) {
  const { tiltState, onMouseMove, onMouseLeave } = useInteractiveTilt(1.5);

  return (
    <div
      id={id}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed
          ? `perspective(1100px) rotateX(${tiltState.rx}deg) rotateY(${tiltState.ry}deg) translate3d(0, 0, 0)`
          : 'perspective(1100px) translate3d(0, 26px, 0) scale(0.98)',
        transition: tiltState.active
          ? 'transform 130ms ease-out, opacity 600ms ease-out'
          : `transform 650ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms, opacity 600ms ease-out ${delayMs}ms`,
      }}
      className={`blue-glass-card relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tiltState.active ? 0.65 : 0,
          background: `radial-gradient(360px circle at ${tiltState.px}% ${tiltState.py}%, ${glowColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}

function StudioMapMarker({ config }: { config: BusinessContactConfig }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={config.studioCoordinates}
        onClick={() => setInfoOpen(true)}
        title={`${config.brandName} — ${config.location}`}
      >
        <Pin background="#E11D48" borderColor="#FFE4E6" glyphColor="#FFFFFF" scale={1.25} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-slate-900">
            <p className="text-xs font-extrabold tracking-wide text-rose-700 uppercase">
              {config.brandName}
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-800">{config.ownerName}</p>
            <p className="mt-0.5 text-[11px] text-slate-600">
              {config.fullAddress || config.location}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ContactLocationSection({
  config,
  editorOpen,
  onToggleEditor,
  onSaveConfig,
  highlightPrompt,
}: ContactLocationSectionProps) {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [eventNote, setEventNote] = useState<string>('');

  // Editable Contact Config state
  const [draftPhone, setDraftPhone] = useState(config.phoneNumber);
  const [draftWhatsapp, setDraftWhatsapp] = useState(config.whatsappNumber);
  const [draftAddress, setDraftAddress] = useState(config.fullAddress);
  const [savedNotice, setSavedNotice] = useState(false);

  // Instant Callback Request state
  const [callerName, setCallerName] = useState('');
  const [callerPhone, setCallerPhone] = useState('');
  const [callbackTopic, setCallbackTopic] = useState(SERVICES[0].title);
  const [callbackBusy, setCallbackBusy] = useState(false);
  const [callbackError, setCallbackError] = useState('');
  const [callbackReceipt, setCallbackReceipt] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgress = useSectionScrollProgress(sectionRef);
  const revealed = useSectionReveal(sectionRef);

  useEffect(() => {
    setDraftPhone(config.phoneNumber);
    setDraftWhatsapp(config.whatsappNumber);
    setDraftAddress(config.fullAddress);
  }, [config.phoneNumber, config.whatsappNumber, config.fullAddress]);

  const whatsappUrl = buildWhatsAppEnquiryUrl(config.whatsappNumber, {
    serviceName: selectedService,
    eventNote,
  });
  const telUrl = buildTelUrl(config.phoneNumber);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig({
      phoneNumber: draftPhone,
      whatsappNumber: draftWhatsapp,
      fullAddress: draftAddress,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleReset = () => {
    setDraftPhone(DEFAULT_BUSINESS_CONFIG.phoneNumber);
    setDraftWhatsapp(DEFAULT_BUSINESS_CONFIG.whatsappNumber);
    setDraftAddress(DEFAULT_BUSINESS_CONFIG.fullAddress);
    onSaveConfig({
      phoneNumber: DEFAULT_BUSINESS_CONFIG.phoneNumber,
      whatsappNumber: DEFAULT_BUSINESS_CONFIG.whatsappNumber,
      fullAddress: DEFAULT_BUSINESS_CONFIG.fullAddress,
    });
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackError('');
    setCallbackReceipt(null);

    const validated = validateCallbackPayload({
      callerName,
      phone: callerPhone,
      preferredTopic: callbackTopic,
    });
    if (!validated.ok) {
      setCallbackError(validated.error);
      return;
    }

    setCallbackBusy(true);
    try {
      const d = validated.data;
      let callbackId = `CB-${Date.now().toString(36).toUpperCase()}`;
      try {
        const ref = await addDoc(collection(db, 'callbacks'), {
          ...d,
          status: 'requested',
          createdAt: serverTimestamp(),
        });
        callbackId = ref.id;
      } catch (err) {
        if (err instanceof Error && /permission|insufficient/i.test(err.message)) {
          handleFirestoreError(err, 'create' as never, 'callbacks');
        }
        throw err;
      }

      try {
        await fetch('/api/callbacks/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ callbackId, ...d }),
        });
      } catch {
        // Offline / static graceful keep-on-page
      }

      setCallbackReceipt(
        `Callback logged (${callbackId}) for ${d.callerName}. Hemant Kawale (${ADMIN_WHATSAPP_DISPLAY}) will reach out shortly.`
      );
      setCallerName('');
      setCallerPhone('');
    } catch (err) {
      setCallbackError(err instanceof Error ? err.message : 'Unable to save callback request.');
    } finally {
      setCallbackBusy(false);
    }
  };

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${config.studioCoordinates.lat},${config.studioCoordinates.lng}`;

  const inputClass =
    'min-h-[44px] w-full rounded-xl border border-rose-400/30 bg-[#1e0612]/90 px-4 py-2 text-sm text-white placeholder:text-rose-200/45 focus:border-pink-300 focus:outline-none';

  // Counter-zoom settling backdrop effect (graceful bookend to Slide 1 forward zoom)
  const finaleBgScale = Number((1.14 - scrollProgress * 0.14).toFixed(4));
  const finaleBgY = Number(((scrollProgress - 0.5) * -28).toFixed(1));

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#04121f] via-[#071f36] to-[#10030a] py-20 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={resolveAssetUrl('/src/assets/images/portfolio_wedding_stage_1796735234847.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          style={{
            transform: `translate3d(0, ${finaleBgY}px, 0) scale(${finaleBgScale})`,
          }}
          className="h-full w-full object-cover object-center opacity-[0.11] saturate-110 transition-transform duration-150 ease-out will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04121f]/90 via-[#071f36]/88 to-[#10030a]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className="mb-12 flex flex-col gap-4 transition-all duration-700 ease-out md:flex-row md:items-end md:justify-between"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
          }}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-rose-300 uppercase">
              Contact &amp; Studio Location
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Connect Directly with {config.ownerName}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-rose-100/80">
            Instant WhatsApp consultation, priority callback request, and our Nashik office &amp;
            studio directions on Google Maps.
          </p>
        </div>

        {/* Row 1: Direct WhatsApp/Call Booking + Official Contact Profile */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct WhatsApp & Call Booking + Before/After Gallery */}
          <ContactGlassCard
            revealed={revealed}
            delayMs={60}
            glowColor="rgba(16, 185, 129, 0.16)"
            className="rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Direct WhatsApp &amp; Phone Enquiry
              </h3>
              <p className="mt-2 text-sm text-rose-100/80">
                Customize a quick message for {config.ownerName} or request Before &amp; After
                decoration photos straight on WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="whatsapp-service-select"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase"
                  >
                    Celebration / Service Focus
                  </label>
                  <select
                    id="whatsapp-service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className={inputClass}
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="whatsapp-event-note"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase"
                  >
                    Optional Event Date or Venue Note
                  </label>
                  <input
                    id="whatsapp-event-note"
                    type="text"
                    value={eventNote}
                    onChange={(e) => setEventNote(e.target.value)}
                    placeholder="e.g., December 2026 · Wedding Venue in Nashik"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="primary-whatsapp-cta"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-4 py-3 text-xs sm:text-sm font-extrabold tracking-wide text-white shadow-[0_0_24px_rgba(16,185,129,0.4)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WHATSAPP</span>
                </a>

                {telUrl ? (
                  <a
                    href={telUrl}
                    data-testid="primary-call-cta"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-4 py-3 text-xs sm:text-sm font-extrabold tracking-wide text-slate-950 shadow-[0_0_22px_rgba(245,158,11,0.35)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <Phone className="h-4 w-4 text-slate-950 shrink-0" aria-hidden="true" />
                    <span>CALL NOW</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    data-testid="primary-call-cta"
                    onClick={() => onToggleEditor(true)}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-4 py-3 text-xs sm:text-sm font-extrabold tracking-wide text-slate-950 shadow-[0_0_22px_rgba(245,158,11,0.35)]"
                  >
                    <Phone className="h-4 w-4 text-slate-950 shrink-0" aria-hidden="true" />
                    <span>CALL NOW</span>
                  </button>
                )}

                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="primary-instagram-cta"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 px-4 py-3 text-xs sm:text-sm font-extrabold tracking-wide text-white shadow-[0_0_22px_rgba(236,72,153,0.4)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>INSTAGRAM</span>
                </a>
              </div>

              <a
                href={buildBeforeAfterWhatsAppUrl(config.whatsappNumber, selectedService)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:border-emerald-300 hover:bg-emerald-500/25"
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span>Request Before &amp; After Photos on WhatsApp ({selectedService})</span>
              </a>
            </div>
          </ContactGlassCard>

          {/* Right: Official Contact Profile & Editable Settings */}
          <ContactGlassCard
            revealed={revealed}
            delayMs={140}
            glowColor="rgba(56, 189, 248, 0.16)"
            className="rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={resolveAssetUrl(BRAND_LOGO_URL)}
                    alt="UTKARSH EVENTS & MANAGEMENT Emblem"
                    className="h-14 w-14 rounded-full bg-white p-0.5 object-cover ring-2 ring-rose-400/50 shadow-[0_0_20px_rgba(244,63,94,0.3)] shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold tracking-widest text-sky-300 uppercase">
                      Official Studio Profile
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
                      {config.brandName}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleEditor(!editorOpen)}
                  aria-expanded={editorOpen}
                  aria-controls="editable-contact-panel"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-100 hover:border-pink-300 hover:text-white whitespace-nowrap shrink-0"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{editorOpen ? 'Close Editor' : 'Edit Contact'}</span>
                </button>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-rose-200/70">Founder &amp; Director</dt>
                    <dd className="font-semibold text-white">{config.ownerName}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-rose-200/70">Location &amp; Studio</dt>
                    <dd className="font-medium text-rose-50">
                      {config.fullAddress
                        ? `${config.fullAddress} · ${config.location}`
                        : config.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-rose-200/70">Direct Phone Number</dt>
                    <dd className="font-semibold text-amber-200 tabular-nums">
                      {config.phoneNumber || ADMIN_WHATSAPP_DISPLAY}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-rose-200/70">Admin WhatsApp</dt>
                    <dd className="font-semibold text-emerald-300 tabular-nums">
                      {config.whatsappNumber || ADMIN_WHATSAPP_DISPLAY}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-rose-200/70">Instagram</dt>
                    <dd>
                      <a
                        href={config.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-rose-300 underline decoration-rose-400/40 underline-offset-4 hover:text-white"
                      >
                        {config.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {editorOpen && (
              <form
                id="editable-contact-panel"
                onSubmit={handleSave}
                className={`mt-6 rounded-2xl border p-4 transition-colors ${
                  highlightPrompt
                    ? 'border-rose-400 bg-rose-950/60'
                    : 'border-rose-400/30 bg-[#1e0612]/95'
                }`}
              >
                <p className="mb-3 text-xs font-bold text-rose-300">
                  Edit Business Phone, WhatsApp &amp; Full Address
                </p>

                <div className="space-y-3">
                  <div>
                    <label htmlFor="edit-phone-number" className="mb-1 block text-xs text-rose-100/85">
                      Phone Number
                    </label>
                    <input
                      id="edit-phone-number"
                      type="tel"
                      value={draftPhone}
                      onChange={(e) => setDraftPhone(e.target.value)}
                      placeholder="+91 7796319647"
                      className="min-h-[40px] w-full rounded-lg border border-rose-400/30 bg-[#18050f] px-3 py-1.5 text-sm text-white focus:border-pink-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="edit-whatsapp-number" className="mb-1 block text-xs text-rose-100/85">
                      WhatsApp Number
                    </label>
                    <input
                      id="edit-whatsapp-number"
                      type="tel"
                      value={draftWhatsapp}
                      onChange={(e) => setDraftWhatsapp(e.target.value)}
                      placeholder="+91 7796319647"
                      className="min-h-[40px] w-full rounded-lg border border-rose-400/30 bg-[#18050f] px-3 py-1.5 text-sm text-white focus:border-pink-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="edit-full-address" className="mb-1 block text-xs text-rose-100/85">
                      Full Studio Address
                    </label>
                    <input
                      id="edit-full-address"
                      type="text"
                      value={draftAddress}
                      onChange={(e) => setDraftAddress(e.target.value)}
                      placeholder="Pimpalgaon, Mukhed Phata, Nashik"
                      className="min-h-[40px] w-full rounded-lg border border-rose-400/30 bg-[#18050f] px-3 py-1.5 text-sm text-white focus:border-pink-300 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-600 px-4 py-1.5 text-xs font-bold text-white"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{savedNotice ? 'Saved' : 'Save Contact Details'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-500/15 px-3 py-1.5 text-xs font-medium text-rose-100 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Default</span>
                  </button>
                </div>
              </form>
            )}
          </ContactGlassCard>
        </div>

        {/* Row 2: Instant Callback Request Form + Live Interactive Google Maps Location */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Instant Call Back Request (#callback-request) */}
          <ContactGlassCard
            id="callback-request"
            revealed={revealed}
            delayMs={200}
            glowColor="rgba(245, 158, 11, 0.16)"
            className="rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Instant Call Back Request
                </h3>
                <p className="text-xs text-amber-300">
                  ग्राहक नाव आणि नंबर देऊन कॉल ची विनंती करू शकतील
                </p>
              </div>
            </div>

            <form onSubmit={handleCallbackSubmit} noValidate className="mt-6 space-y-4">
              {callbackError && (
                <p role="alert" className="rounded-xl border border-rose-400/40 bg-rose-950/50 px-3 py-2 text-xs text-rose-100">
                  {callbackError}
                </p>
              )}
              {callbackReceipt && (
                <div
                  data-testid="callback-confirmation"
                  className="flex items-start gap-2 rounded-xl border border-emerald-400/45 bg-emerald-950/50 px-3.5 py-2.5 text-xs text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>{callbackReceipt}</span>
                </div>
              )}

              <div>
                <label htmlFor="callback-name" className="mb-1 block text-xs font-bold text-rose-100 uppercase">
                  Your Name *
                </label>
                <input
                  id="callback-name"
                  type="text"
                  required
                  maxLength={FIELD_LIMITS.callerNameMax}
                  value={callerName}
                  onChange={(e) => setCallerName(e.target.value)}
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="callback-phone" className="mb-1 block text-xs font-bold text-rose-100 uppercase">
                  Mobile Number *
                </label>
                <input
                  id="callback-phone"
                  type="tel"
                  required
                  maxLength={FIELD_LIMITS.phoneMax}
                  value={callerPhone}
                  onChange={(e) => setCallerPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="callback-topic" className="mb-1 block text-xs font-bold text-rose-100 uppercase">
                  Celebration Focus
                </label>
                <select
                  id="callback-topic"
                  value={callbackTopic}
                  onChange={(e) => setCallbackTopic(e.target.value)}
                  className={inputClass}
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={callbackBusy}
                data-testid="submit-callback-btn"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-[0_0_22px_rgba(245,158,11,0.32)] hover:brightness-110 disabled:opacity-60"
              >
                {callbackBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Request Instant Call Back</span>
                  </>
                )}
              </button>
            </form>
          </ContactGlassCard>

          {/* Live Google Maps Studio Location */}
          <ContactGlassCard
            revealed={revealed}
            delayMs={280}
            glowColor="rgba(56, 189, 248, 0.18)"
            className="rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-300 uppercase">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-300" />
                  </span>
                  <span>Google Maps Location</span>
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Pimpalgaon, Mukhed Phata Studio
                </h3>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="h-[340px] w-full overflow-hidden rounded-2xl border border-rose-400/25 bg-[#1e0612]">
              {GOOGLE_MAPS_API_KEY ? (
                <APIProvider apiKey={GOOGLE_MAPS_API_KEY} libraries={['marker']} language="en" region="IN">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={config.studioCoordinates}
                    defaultZoom={13}
                    gestureHandling="cooperative"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <StudioMapMarker config={config} />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <MapPin className="h-9 w-9 text-rose-300" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-white">
                    {config.fullAddress || config.location}
                  </p>
                  <p className="mt-1 text-xs text-rose-200/75">
                    Configure VITE_GOOGLE_MAPS_API_KEY to display the interactive embedded map.
                  </p>
                </div>
              )}
            </div>
          </ContactGlassCard>
        </div>
      </div>
    </section>
  );
}
