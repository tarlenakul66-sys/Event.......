import React, { useEffect, useRef, useState } from 'react';
import { addDoc, collection, doc, getDoc, serverTimestamp } from 'firebase/firestore';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { ADMIN_WHATSAPP_DISPLAY, BusinessContactConfig, buildWhatsAppEnquiryUrl } from '../config/business';
import { SERVICES } from '../data/eventsData';
import { db, handleFirestoreError } from '../firebase';
import {
  useInteractiveTilt,
  useSectionReveal,
  useSectionScrollProgress,
} from '../hooks/useSectionMotion';
import { formatINR } from '../utils/pricing';
import {
  FIELD_LIMITS,
  type AvailabilityStatus,
  type PackageTier,
  validateBookingPayload,
} from '../utils/validation';

interface BookingFormSectionProps {
  config: BusinessContactConfig;
  prefill?: {
    packageTier?: PackageTier;
    guestCount?: number;
    estimatedBudget?: number;
    eventDate?: string;
  };
}

interface BookingReceipt {
  bookingId: string;
  clientName: string;
  eventType: string;
  eventDate: string;
  venue: string;
  guestCount: number;
  estimatedBudget: number;
  whatsappDelivered: boolean;
  whatsappDetail: string;
}

export function BookingFormSection({ config, prefill }: BookingFormSectionProps) {
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState(SERVICES[0].title);
  const [eventDate, setEventDate] = useState('');
  const [venue, setVenue] = useState('');
  const [guestCount, setGuestCount] = useState(250);
  const [packageTier, setPackageTier] = useState<PackageTier>('royal');
  const [estimatedBudget, setEstimatedBudget] = useState(125000);
  const [notes, setNotes] = useState('');

  const [dateHint, setDateHint] = useState<{ status: AvailabilityStatus; label: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgress = useSectionScrollProgress(sectionRef);
  const revealed = useSectionReveal(sectionRef);
  const { tiltState, onMouseMove, onMouseLeave } = useInteractiveTilt(1.4);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.packageTier) setPackageTier(prefill.packageTier);
    if (typeof prefill.guestCount === 'number' && prefill.guestCount >= 10) {
      setGuestCount(prefill.guestCount);
    }
    if (typeof prefill.estimatedBudget === 'number' && prefill.estimatedBudget >= 0) {
      setEstimatedBudget(prefill.estimatedBudget);
    }
    if (prefill.eventDate) setEventDate(prefill.eventDate);
  }, [prefill]);

  // Live check selected event date against Firestore availability (non-blocking)
  useEffect(() => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      setDateHint(null);
      return;
    }
    let cancelled = false;
    getDoc(doc(db, 'event_dates', eventDate))
      .then((snap) => {
        if (cancelled) return;
        if (snap.exists()) {
          const data = snap.data() as { status?: AvailabilityStatus; label?: string };
          if (data.status) {
            setDateHint({ status: data.status, label: data.label || '' });
            return;
          }
        }
        setDateHint(null);
      })
      .catch(() => {
        if (!cancelled) setDateHint(null);
      });
    return () => {
      cancelled = true;
    };
  }, [eventDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const validated = validateBookingPayload({
      clientName,
      phone,
      email,
      eventType,
      eventDate,
      venue,
      guestCount,
      packageTier,
      estimatedBudget,
      notes,
    });

    if (!validated.ok) {
      setErrorMsg(validated.error);
      return;
    }

    setSubmitting(true);
    try {
      const d = validated.data;
      let bookingId = `UE-${Date.now().toString(36).toUpperCase()}`;

      try {
        const docRef = await addDoc(collection(db, 'bookings'), {
          ...d,
          status: 'pending',
          createdAt: serverTimestamp(),
        });
        bookingId = docRef.id;
      } catch (err) {
        if (err instanceof Error && /permission|insufficient/i.test(err.message)) {
          handleFirestoreError(err, 'create' as never, 'bookings');
        }
        throw err;
      }

      // Automatically trigger server-side Meta WhatsApp Cloud API notification to Admin (+91 7796319647)
      let whatsappDelivered = false;
      let whatsappDetail = `Booking saved securely. Alert configured for ${ADMIN_WHATSAPP_DISPLAY}.`;

      try {
        const apiRes = await fetch('/api/bookings/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bookingId, ...d }),
        });
        if (apiRes.ok) {
          const payload = (await apiRes.json()) as { delivered?: boolean; detail?: string };
          whatsappDelivered = Boolean(payload.delivered);
          if (payload.detail) whatsappDetail = payload.detail;
        }
      } catch {
        // Static / offline fallback keeps user safely on website with saved Firestore receipt
      }

      setReceipt({
        bookingId,
        clientName: d.clientName,
        eventType: d.eventType,
        eventDate: d.eventDate,
        venue: d.venue,
        guestCount: d.guestCount,
        estimatedBudget: d.estimatedBudget,
        whatsappDelivered,
        whatsappDetail,
      });

      setClientName('');
      setPhone('');
      setEmail('');
      setVenue('');
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit booking right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'min-h-[46px] w-full rounded-xl border border-rose-400/30 bg-[#1e0612]/90 px-4 py-2.5 text-sm text-white placeholder:text-rose-200/45 shadow-inner shadow-rose-950/50 transition-all duration-200 focus:border-pink-300 focus:bg-[#31091c] focus:shadow-[0_0_20px_rgba(244,63,94,0.3)] focus:outline-none';

  const mandalaRotateDeg = Number(((scrollProgress - 0.5) * 38).toFixed(2));
  const mandalaScale = Number((0.92 + Math.sin(scrollProgress * Math.PI) * 0.14).toFixed(3));
  const haloShiftY = Number(((scrollProgress - 0.5) * -44).toFixed(1));

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative overflow-hidden bg-gradient-to-b from-[#04181c] via-[#07292e] to-[#160d24] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(-50%, ${haloShiftY}px, 0)` }}
        className="pointer-events-none absolute top-10 left-1/2 h-[440px] w-[740px] rounded-full bg-teal-500/18 blur-3xl transition-transform duration-150 ease-out"
      />

      {/* Scroll-choreographed Sacred Geometric Mandala Halo */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(-50%, ${haloShiftY * 0.55}px, 0) rotate(${mandalaRotateDeg}deg) scale(${mandalaScale})`,
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 -mt-[340px] h-[680px] w-[680px] opacity-[0.14] transition-transform duration-150 ease-out"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full text-rose-300">
          <defs>
            <linearGradient id="booking-mandala-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#f472b6" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#fb7185" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#booking-mandala-grad)" strokeWidth="0.9">
            <circle cx="200" cy="200" r="188" strokeDasharray="6 6" />
            <circle cx="200" cy="200" r="154" />
            <circle cx="200" cy="200" r="118" strokeDasharray="3 5" />
            <polygon points="200,18 357,109 357,291 200,382 43,291 43,109" />
            <polygon points="200,46 334,277 66,277" />
            <polygon points="200,354 334,123 66,123" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        <div
          className="mb-10 text-center transition-all duration-700 ease-out"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed
              ? 'perspective(900px) translate3d(0, 0, 0) rotateX(0deg)'
              : 'perspective(900px) translate3d(0, 24px, 0) rotateX(6deg)',
          }}
        >
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-rose-300 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
            <span>Online Booking System</span>
          </p>
          <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Reserve Your Celebration Online
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-rose-100/85">
            Submit your celebration requirements directly on the website. Your request stays safely
            recorded and triggers an automatic Event Manager notification to{' '}
            <strong className="text-rose-300">{ADMIN_WHATSAPP_DISPLAY}</strong>.
          </p>
        </div>

        <div
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed
              ? `perspective(1200px) rotateX(${tiltState.rx}deg) rotateY(${tiltState.ry}deg) translate3d(0, 0, 0)`
              : 'perspective(1200px) translate3d(0, 32px, 0) scale(0.975)',
            transition: tiltState.active
              ? 'transform 140ms ease-out, opacity 650ms ease-out'
              : 'transform 650ms cubic-bezier(0.22,1,0.36,1), opacity 650ms ease-out',
          }}
          className="blue-glass-card relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tiltState.active ? 0.55 : 0.16,
              background: `radial-gradient(520px circle at ${tiltState.px}% ${tiltState.py}%, rgba(45, 212, 191, 0.16), rgba(244, 63, 94, 0.12) 45%, transparent 72%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-pink-400 via-rose-500 to-red-600"
          />

          {receipt ? (
            <div data-testid="booking-confirmation-receipt" className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-rose-300/40 bg-gradient-to-br from-pink-400/20 to-red-600/30 text-rose-300 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold tracking-widest text-rose-300 uppercase">
                Booking Request Received
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Thank you, {receipt.clientName}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm text-rose-100/85">
                {receipt.whatsappDetail}
              </p>

              <dl className="mx-auto mt-7 grid max-w-2xl grid-cols-1 gap-4 rounded-2xl border border-rose-400/25 bg-[#1a0510]/85 p-5 text-left sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-rose-200/70">Booking Reference</dt>
                  <dd className="mt-0.5 font-mono text-sm font-bold text-rose-300">{receipt.bookingId}</dd>
                </div>
                <div>
                  <dt className="text-xs text-rose-200/70">Celebration &amp; Date</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">
                    {receipt.eventType} · {receipt.eventDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-rose-200/70">Venue / Locality</dt>
                  <dd className="mt-0.5 text-sm font-medium text-rose-50">{receipt.venue}</dd>
                </div>
                <div>
                  <dt className="text-xs text-rose-200/70">Guests &amp; Est. Budget</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">
                    {receipt.guestCount} Guests · {formatINR(receipt.estimatedBudget)}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppEnquiryUrl(config.whatsappNumber || ADMIN_WHATSAPP_DISPLAY, {
                    serviceName: receipt.eventType,
                    eventNote: `Booking Ref ${receipt.bookingId} | Date: ${receipt.eventDate} | Venue: ${receipt.venue} | Guests: ${receipt.guestCount} | Est: ${formatINR(receipt.estimatedBudget)}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(16,185,129,0.4)] hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Copy on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/15 px-5 py-3 text-sm font-semibold text-rose-100 hover:bg-rose-500/25"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/45 bg-rose-950/50 px-4 py-3 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-client-name" className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase">
                    Full Name *
                  </label>
                  <input
                    id="booking-client-name"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.clientNameMax}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g., Rohan Deshmukh"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    maxLength={FIELD_LIMITS.phoneMax}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase">
                    Email Address (Optional)
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    maxLength={FIELD_LIMITS.emailMax}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="booking-event-type" className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase">
                    Event / Service Type *
                  </label>
                  <select
                    id="booking-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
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
                  <label htmlFor="booking-date" className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-rose-100 uppercase">
                    <Calendar className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                    <span>Preferred Event Date *</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className={inputClass}
                  />
                  {dateHint && (
                    <p
                      className={`mt-1.5 text-xs font-medium ${
                        dateHint.status === 'booked' || dateHint.status === 'blocked'
                          ? 'text-amber-300'
                          : 'text-rose-300'
                      }`}
                    >
                      Calendar note: {dateHint.status.toUpperCase()}
                      {dateHint.label ? ` — ${dateHint.label}` : ''}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="booking-venue" className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-rose-100 uppercase">
                    <MapPin className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                    <span>Venue / Location in Nashik *</span>
                  </label>
                  <input
                    id="booking-venue"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.venueMax}
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g., Pimpalgaon / Mukhed Phata Lawn"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="booking-guests" className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-rose-100 uppercase">
                    <Users className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                    <span>Estimated Guests</span>
                  </label>
                  <input
                    id="booking-guests"
                    type="number"
                    min={FIELD_LIMITS.guestCountMin}
                    max={FIELD_LIMITS.guestCountMax}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="booking-package" className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase">
                      Package Tier
                    </label>
                    <select
                      id="booking-package"
                      value={packageTier}
                      onChange={(e) => setPackageTier(e.target.value as PackageTier)}
                      className={inputClass}
                    >
                      <option value="essential">Silver Glow</option>
                      <option value="royal">Royal Crimson</option>
                      <option value="imperial">Imperial Estate</option>
                      <option value="custom">Custom Quote</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-budget" className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase">
                      Est. Budget (₹)
                    </label>
                    <input
                      id="booking-budget"
                      type="number"
                      min={0}
                      max={FIELD_LIMITS.budgetMax}
                      step={5000}
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(Number(e.target.value) || 0)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="booking-notes" className="mb-1.5 block text-xs font-bold tracking-wide text-rose-100 uppercase">
                  Theme Colors, Flowers &amp; Ceremony Notes
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  maxLength={FIELD_LIMITS.notesMax}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred floral themes, mandap style, Haldi setup, or timing details..."
                  className={`${inputClass} min-h-[96px] resize-y`}
                />
              </div>

              <div className="flex flex-col items-stretch justify-between gap-4 border-t border-rose-400/20 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs text-rose-200/80">
                  Admin alert recipient: <strong className="text-rose-300">{ADMIN_WHATSAPP_DISPLAY}</strong> (You remain on this page after submitting)
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  data-testid="submit-online-booking"
                  className="blue-glow-cta inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-600 px-7 py-3 text-sm font-extrabold tracking-wide text-white transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300 whitespace-nowrap shrink-0"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>SUBMITTING BOOKING...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>CONFIRM BOOKING REQUEST</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
