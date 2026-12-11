import React, { useEffect, useRef, useState } from 'react';
import { addDoc, collection, getDocs, limit, query, serverTimestamp, where } from 'firebase/firestore';
import { Loader2, MessageSquareQuote, Send, Star } from 'lucide-react';
import { SERVICES } from '../data/eventsData';
import { db, handleFirestoreError } from '../firebase';
import {
  useInteractiveTilt,
  useSectionReveal,
  useSectionScrollProgress,
} from '../hooks/useSectionMotion';
import { FIELD_LIMITS, validateReviewPayload } from '../utils/validation';

interface ReviewRecord {
  id: string;
  reviewerName: string;
  eventType: string;
  eventCity: string;
  rating: number;
  comment: string;
  createdAtMs: number;
}

function ReviewTiltCard({ rev }: { rev: ReviewRecord }) {
  const { tiltState, onMouseMove, onMouseLeave } = useInteractiveTilt(4);

  return (
    <article
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tiltState.rx}deg) rotateY(${tiltState.ry}deg) translateZ(${tiltState.active ? '8px' : '0px'})`,
        transition: tiltState.active ? 'transform 110ms ease-out' : 'transform 450ms ease-out',
      }}
      className="blue-glass-card relative overflow-hidden rounded-2xl p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tiltState.active ? 0.65 : 0,
          background: `radial-gradient(240px circle at ${tiltState.px}% ${tiltState.py}%, rgba(251, 191, 36, 0.16), transparent 70%)`,
        }}
      />
      <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-rose-900'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="text-xs font-medium text-rose-300">{rev.eventCity}</span>
      </div>
      <p className="relative z-10 text-sm leading-relaxed text-rose-50/90">&ldquo;{rev.comment}&rdquo;</p>
      <div className="relative z-10 mt-4 border-t border-rose-400/15 pt-3">
        <p className="font-display text-base font-bold text-white">{rev.reviewerName}</p>
        <p className="text-xs text-rose-200/75">{rev.eventType}</p>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [reviewerName, setReviewerName] = useState('');
  const [eventType, setEventType] = useState(SERVICES[0].title);
  const [eventCity, setEventCity] = useState('Nashik');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgress = useSectionScrollProgress(sectionRef);
  const revealed = useSectionReveal(sectionRef);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'reviews'),
        where('rating', '>=', 1),
        limit(30)
      );
      const snap = await getDocs(q);
      const list: ReviewRecord[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data() as {
          reviewerName?: string;
          eventType?: string;
          eventCity?: string;
          rating?: number;
          comment?: string;
          createdAt?: { toMillis?: () => number };
        };
        if (d.reviewerName && d.comment && typeof d.rating === 'number') {
          list.push({
            id: docSnap.id,
            reviewerName: d.reviewerName,
            eventType: d.eventType ?? 'Celebration',
            eventCity: d.eventCity ?? 'Nashik',
            rating: d.rating,
            comment: d.comment,
            createdAtMs: d.createdAt?.toMillis ? d.createdAt.toMillis() : 0,
          });
        }
      });
      list.sort((a, b) => b.createdAtMs - a.createdAtMs);
      setReviews(list);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedNotice(false);

    const validated = validateReviewPayload({
      reviewerName,
      eventType,
      eventCity,
      rating,
      comment,
    });
    if (!validated.ok) {
      setErrorMsg(validated.error);
      return;
    }

    setSubmitting(true);
    try {
      const d = validated.data;
      try {
        await addDoc(collection(db, 'reviews'), {
          ...d,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        if (err instanceof Error && /permission|insufficient/i.test(err.message)) {
          handleFirestoreError(err, 'create' as never, 'reviews');
        }
        throw err;
      }

      setReviewerName('');
      setComment('');
      setRating(5);
      setSubmittedNotice(true);
      await fetchReviews();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit review right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  const inputClass =
    'min-h-[44px] w-full rounded-xl border border-rose-400/30 bg-[#1e0612]/90 px-4 py-2 text-sm text-white placeholder:text-rose-200/45 focus:border-pink-300 focus:outline-none';

  const orbFloatX = Number(((scrollProgress - 0.5) * 60).toFixed(1));
  const orbFloatY = Number(((scrollProgress - 0.5) * -55).toFixed(1));

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative overflow-hidden bg-gradient-to-b from-[#160d24] via-[#231236] to-[#1d1007] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(${-orbFloatX}px, ${orbFloatY}px, 0)` }}
        className="pointer-events-none absolute -top-12 left-10 h-72 w-72 rounded-full bg-amber-500/14 blur-3xl transition-transform duration-150 ease-out"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(${orbFloatX}px, ${-orbFloatY}px, 0)` }}
        className="pointer-events-none absolute right-10 bottom-10 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl transition-transform duration-150 ease-out"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className="mb-12 flex flex-col gap-4 transition-all duration-700 ease-out md:flex-row md:items-end md:justify-between"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
          }}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-amber-300 uppercase">
              Authentic Client Voices
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Customer Reviews
            </h2>
          </div>

          {avgRating && (
            <div className="blue-glass-card inline-flex items-center gap-3 self-start rounded-2xl px-5 py-3 md:self-end">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="h-5 w-5 fill-amber-400" aria-hidden="true" />
                <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                  {avgRating}
                </span>
              </div>
              <span className="text-xs text-rose-200/80">
                Across {reviews.length} verified client {reviews.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Real Firestore Reviews Grid (zero fake reviews) */}
          <div
            className="lg:col-span-7 transition-all duration-500 ease-out"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed
                ? 'translate3d(0, 0, 0)'
                : 'perspective(1100px) translate3d(-24px, 16px, 0) rotateY(3.5deg)',
              transitionDelay: '40ms',
            }}
          >
            {loading ? (
              <div className="blue-glass-card rounded-3xl p-8 text-sm text-rose-200/80">
                Loading verified client reviews...
              </div>
            ) : reviews.length === 0 ? (
              <div
                data-testid="reviews-empty-state"
                className="blue-glass-card flex flex-col items-center justify-center rounded-3xl p-10 text-center"
              >
                <MessageSquareQuote className="h-10 w-10 text-rose-300" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  No Verified Reviews Submitted Yet
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-rose-100/80">
                  We only publish genuine reviews submitted by real couples and families—never
                  invented testimonials. Celebrated an event with Hemant Kawale? Share your
                  feedback using the form.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {reviews.map((rev) => (
                  <ReviewTiltCard key={rev.id} rev={rev} />
                ))}
              </div>
            )}
          </div>

          {/* Right: Share Your Real Experience Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed
                ? 'translate3d(0, 0, 0)'
                : 'perspective(1100px) translate3d(24px, 16px, 0) rotateY(-3.5deg)',
              transitionDelay: '80ms',
            }}
            className="blue-glass-card rounded-3xl p-6 sm:p-8 lg:col-span-5 transition-all duration-500 ease-out"
          >
            <h3 className="font-display text-xl font-bold text-white">
              Share Your Celebration Review
            </h3>
            <p className="mt-1 text-xs text-rose-200/80">
              Your review is saved directly and helps future Nashik families choose with confidence.
            </p>

            {errorMsg && (
              <p role="alert" className="mt-4 rounded-xl border border-rose-400/40 bg-rose-950/50 px-3 py-2 text-xs text-rose-100">
                {errorMsg}
              </p>
            )}
            {submittedNotice && (
              <p className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-200">
                Thank you! Your review has been published.
              </p>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="review-name" className="mb-1 block text-xs font-bold text-rose-100 uppercase">
                  Your Name *
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  maxLength={FIELD_LIMITS.reviewerNameMax}
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g., Sneha & Pranav"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="review-event-type" className="mb-1 block text-xs font-bold text-rose-100 uppercase">
                    Event Type
                  </label>
                  <select
                    id="review-event-type"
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
                  <label htmlFor="review-city" className="mb-1 block text-xs font-bold text-rose-100 uppercase">
                    City *
                  </label>
                  <input
                    id="review-city"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.eventCityMax}
                    value={eventCity}
                    onChange={(e) => setEventCity(e.target.value)}
                    placeholder="Nashik"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold text-rose-100 uppercase">
                  Star Rating *
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-label={`Rate ${num} stars`}
                      className="rounded-lg border border-rose-400/25 bg-[#1e0612] p-2 transition-colors hover:border-amber-300"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          num <= rating ? 'fill-amber-400 text-amber-400' : 'text-rose-900'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="mb-1 block text-xs font-bold text-rose-100 uppercase">
                  Your Review *
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  required
                  maxLength={FIELD_LIMITS.reviewCommentMax}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share how the decoration, mandap lighting, or team execution felt..."
                  className={`${inputClass} min-h-[88px] resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(244,63,94,0.38)] hover:brightness-110 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Publishing...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Publish Verified Review</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
