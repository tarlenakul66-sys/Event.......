import React, { useEffect, useState } from 'react';
import {
  Check,
  Edit3,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  User,
} from 'lucide-react';
import {
  BusinessContactConfig,
  DEFAULT_BUSINESS_CONFIG,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';
import { SERVICES } from '../data/eventsData';
import { resolveAssetUrl } from '../utils/assets';

interface ContactBookingSectionProps {
  config: BusinessContactConfig;
  editorOpen: boolean;
  onToggleEditor: (open: boolean) => void;
  onSaveConfig: (
    updates: Pick<BusinessContactConfig, 'phoneNumber' | 'whatsappNumber' | 'fullAddress'>
  ) => void;
  highlightPrompt?: boolean;
}

export function ContactBookingSection({
  config,
  editorOpen,
  onToggleEditor,
  onSaveConfig,
  highlightPrompt,
}: ContactBookingSectionProps) {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [eventNote, setEventNote] = useState<string>('');

  const [draftPhone, setDraftPhone] = useState(config.phoneNumber);
  const [draftWhatsapp, setDraftWhatsapp] = useState(config.whatsappNumber);
  const [draftAddress, setDraftAddress] = useState(config.fullAddress);
  const [savedNotice, setSavedNotice] = useState(false);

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

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-28">
      {/* Subtle Local Indian Wedding Stage Background Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={resolveAssetUrl('/src/assets/images/portfolio_wedding_stage_1796735234847.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.15] saturate-115"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#12040a] via-[#12040a]/82 to-[#0e0308]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
            Direct Reservation &amp; Enquiry
          </p>
          <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-amber-50 sm:text-5xl">
            Connect Directly with {config.ownerName}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-amber-100/80">
            No complicated forms or accounts. Book your wedding or event date directly via WhatsApp
            chat or immediate phone call.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Two-Method Booking Hub */}
          <div className="flex flex-col justify-between rounded-3xl border border-amber-200/15 bg-[#200811]/85 p-7 backdrop-blur-md sm:p-9 lg:col-span-7">
            <div>
              <h3 className="font-display text-xl font-bold text-amber-50 sm:text-2xl">
                Instant WhatsApp &amp; Phone Booking
              </h3>
              <p className="mt-2 text-sm text-amber-100/75">
                Select the celebration service you are planning to customize your pre-filled
                WhatsApp enquiry message, or call us immediately.
              </p>

              {/* Lightweight Quick WhatsApp Service Selector */}
              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="whatsapp-service-select"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-amber-100/85"
                  >
                    Celebration / Service Focus
                  </label>
                  <select
                    id="whatsapp-service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-amber-200/20 bg-[#14050b] px-4 py-2.5 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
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
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-amber-100/85"
                  >
                    Optional Event Date or Venue Note
                  </label>
                  <input
                    id="whatsapp-event-note"
                    type="text"
                    value={eventNote}
                    onChange={(e) => setEventNote(e.target.value)}
                    placeholder="e.g., December 2026 · Wedding Venue in Nashik"
                    className="min-h-[44px] w-full rounded-xl border border-amber-200/20 bg-[#14050b] px-4 py-2.5 text-sm text-amber-50 placeholder:text-amber-200/35 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* ONLY TWO BOOKING METHODS: WHATSAPP BOOKING & DIRECT PHONE CALL */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="primary-whatsapp-cta"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 px-6 py-3.5 text-sm font-extrabold tracking-wide text-slate-950 shadow-lg shadow-emerald-950/50 transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>BOOK ON WHATSAPP</span>
              </a>

              {telUrl ? (
                <a
                  href={telUrl}
                  data-testid="primary-call-cta"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-rose-950/40 transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>CALL NOW</span>
                </a>
              ) : (
                <button
                  type="button"
                  data-testid="primary-call-cta"
                  onClick={() => onToggleEditor(true)}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-rose-950/40 transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>CALL NOW</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Business Identity + Editable Contact Settings */}
          <div className="flex flex-col justify-between rounded-3xl border border-amber-200/15 bg-[#200811]/85 p-7 backdrop-blur-md sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">
                    Official Contact Profile
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-amber-50">
                    {config.brandName}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleEditor(!editorOpen)}
                  aria-expanded={editorOpen}
                  aria-controls="editable-contact-panel"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-amber-200/20 bg-amber-50/5 px-3 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:border-amber-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{editorOpen ? 'Close Editor' : 'Edit Contact'}</span>
                </button>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-amber-200/60">Owner</dt>
                    <dd className="font-medium text-amber-50">{config.ownerName}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-amber-200/60">Location &amp; Address</dt>
                    <dd className="font-medium text-amber-50">
                      {config.fullAddress
                        ? `${config.fullAddress} · ${config.location}`
                        : config.location}
                    </dd>
                    {!config.fullAddress && (
                      <p className="mt-0.5 text-xs text-amber-200/55">
                        Full street address editable via Edit Contact
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-amber-200/60">Direct Phone Number</dt>
                    <dd className="font-medium text-amber-50 tabular-nums">
                      {config.phoneNumber || 'Not configured yet (click Edit Contact)'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-amber-200/60">WhatsApp Number</dt>
                    <dd className="font-medium text-amber-50 tabular-nums">
                      {config.whatsappNumber || 'Not configured yet (click Edit Contact)'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-amber-200/60">Instagram</dt>
                    <dd>
                      <a
                        href={config.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-amber-300 underline decoration-amber-400/40 underline-offset-4 hover:text-white"
                      >
                        {config.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Inline Editable Contact Details Panel */}
            {editorOpen && (
              <form
                id="editable-contact-panel"
                onSubmit={handleSave}
                className={`mt-6 rounded-2xl border p-4 transition-colors ${
                  highlightPrompt
                    ? 'border-amber-400/80 bg-amber-950/30'
                    : 'border-amber-200/20 bg-[#14050b]/95'
                }`}
              >
                <p className="mb-3 text-xs font-semibold text-amber-300">
                  Edit Business Phone, WhatsApp &amp; Full Address
                </p>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="edit-phone-number"
                      className="mb-1 block text-xs text-amber-100/85"
                    >
                      Phone Number
                    </label>
                    <input
                      id="edit-phone-number"
                      type="tel"
                      value={draftPhone}
                      onChange={(e) => setDraftPhone(e.target.value)}
                      placeholder="Enter business phone number"
                      className="min-h-[40px] w-full rounded-lg border border-amber-200/20 bg-[#0d0307] px-3 py-1.5 text-sm text-amber-50 placeholder:text-amber-200/35 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="edit-whatsapp-number"
                      className="mb-1 block text-xs text-amber-100/85"
                    >
                      WhatsApp Number
                    </label>
                    <input
                      id="edit-whatsapp-number"
                      type="tel"
                      value={draftWhatsapp}
                      onChange={(e) => setDraftWhatsapp(e.target.value)}
                      placeholder="Enter WhatsApp number with country code"
                      className="min-h-[40px] w-full rounded-lg border border-amber-200/20 bg-[#0d0307] px-3 py-1.5 text-sm text-amber-50 placeholder:text-amber-200/35 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="edit-full-address"
                      className="mb-1 block text-xs text-amber-100/85"
                    >
                      Full Studio Address
                    </label>
                    <input
                      id="edit-full-address"
                      type="text"
                      value={draftAddress}
                      onChange={(e) => setDraftAddress(e.target.value)}
                      placeholder="Enter full office / studio address in Nashik"
                      className="min-h-[40px] w-full rounded-lg border border-amber-200/20 bg-[#0d0307] px-3 py-1.5 text-sm text-amber-50 placeholder:text-amber-200/35 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-1.5 text-xs font-bold text-rose-950 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-amber-300"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{savedNotice ? 'Saved' : 'Save Contact Details'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-amber-200/20 bg-amber-50/5 px-3 py-1.5 text-xs font-medium text-amber-100 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
