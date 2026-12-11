/**
 * Validation Blueprints & Input Sanitization
 * Verbatim aligned with firebase-blueprint.json and firestore.rules
 */

export const PHONE_REGEX = /^[0-9+\-\s()]{7,20}$/;
export const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const OPTIONAL_EMAIL_REGEX = /^(|[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})$/;
export const ID_REGEX = /^[a-zA-Z0-9_\-]+$/;

export const FIELD_LIMITS = {
  clientNameMin: 2,
  clientNameMax: 80,
  phoneMin: 7,
  phoneMax: 20,
  emailMax: 120,
  eventTypeMin: 2,
  eventTypeMax: 60,
  venueMin: 2,
  venueMax: 140,
  guestCountMin: 10,
  guestCountMax: 10000,
  budgetMin: 0,
  budgetMax: 50000000,
  notesMax: 800,
  callerNameMin: 2,
  callerNameMax: 80,
  preferredTopicMin: 2,
  preferredTopicMax: 80,
  dateLabelMax: 140,
  reviewerNameMin: 2,
  reviewerNameMax: 60,
  eventCityMin: 2,
  eventCityMax: 60,
  reviewCommentMin: 10,
  reviewCommentMax: 600,
} as const;

export type PackageTier = 'essential' | 'royal' | 'imperial' | 'custom';
export type AvailabilityStatus = 'available' | 'limited' | 'booked' | 'blocked';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type CallbackStatus = 'requested' | 'called' | 'closed';

export interface BookingInput {
  clientName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  venue: string;
  guestCount: number;
  packageTier: PackageTier;
  estimatedBudget: number;
  notes: string;
}

export interface CallbackInput {
  callerName: string;
  phone: string;
  preferredTopic: string;
}

export interface ReviewInput {
  reviewerName: string;
  eventType: string;
  eventCity: string;
  rating: number;
  comment: string;
}

export interface EventDateInput {
  date: string;
  status: AvailabilityStatus;
  label: string;
}

export function validateBookingPayload(input: BookingInput): { ok: true; data: BookingInput } | { ok: false; error: string } {
  const clientName = input.clientName.trim().slice(0, FIELD_LIMITS.clientNameMax);
  const phone = input.phone.trim();
  const email = input.email.trim();
  const eventType = input.eventType.trim().slice(0, FIELD_LIMITS.eventTypeMax);
  const eventDate = input.eventDate.trim();
  const venue = input.venue.trim().slice(0, FIELD_LIMITS.venueMax);
  const guestCount = Math.round(Number(input.guestCount));
  const estimatedBudget = Math.round(Number(input.estimatedBudget));
  const notes = input.notes.trim().slice(0, FIELD_LIMITS.notesMax);

  if (clientName.length < FIELD_LIMITS.clientNameMin) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!PHONE_REGEX.test(phone)) {
    return { ok: false, error: 'Please enter a valid 7-to-20 character phone or WhatsApp number.' };
  }
  if (email.length > FIELD_LIMITS.emailMax || !OPTIONAL_EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'Please enter a valid email address or leave email blank.' };
  }
  if (eventType.length < FIELD_LIMITS.eventTypeMin) {
    return { ok: false, error: 'Please select an event or decoration type.' };
  }
  if (!ISO_DATE_REGEX.test(eventDate)) {
    return { ok: false, error: 'Please select a valid event date (YYYY-MM-DD).' };
  }
  if (venue.length < FIELD_LIMITS.venueMin) {
    return { ok: false, error: 'Please enter the venue or Nashik locality.' };
  }
  if (!Number.isInteger(guestCount) || guestCount < FIELD_LIMITS.guestCountMin || guestCount > FIELD_LIMITS.guestCountMax) {
    return { ok: false, error: 'Guest count must be between 10 and 10,000.' };
  }
  if (!Number.isInteger(estimatedBudget) || estimatedBudget < FIELD_LIMITS.budgetMin || estimatedBudget > FIELD_LIMITS.budgetMax) {
    return { ok: false, error: 'Estimated budget must be between ₹0 and ₹5,00,00,000.' };
  }
  if (!['essential', 'royal', 'imperial', 'custom'].includes(input.packageTier)) {
    return { ok: false, error: 'Invalid package tier selected.' };
  }

  return {
    ok: true,
    data: {
      clientName,
      phone,
      email,
      eventType,
      eventDate,
      venue,
      guestCount,
      packageTier: input.packageTier,
      estimatedBudget,
      notes,
    },
  };
}

export function validateCallbackPayload(input: CallbackInput): { ok: true; data: CallbackInput } | { ok: false; error: string } {
  const callerName = input.callerName.trim().slice(0, FIELD_LIMITS.callerNameMax);
  const phone = input.phone.trim();
  const preferredTopic = input.preferredTopic.trim().slice(0, FIELD_LIMITS.preferredTopicMax);

  if (callerName.length < FIELD_LIMITS.callerNameMin) {
    return { ok: false, error: 'Please enter your name (at least 2 characters).' };
  }
  if (!PHONE_REGEX.test(phone)) {
    return { ok: false, error: 'Please enter a valid mobile number for callback.' };
  }
  if (preferredTopic.length < FIELD_LIMITS.preferredTopicMin) {
    return { ok: false, error: 'Please choose a celebration topic.' };
  }

  return {
    ok: true,
    data: { callerName, phone, preferredTopic },
  };
}

export function validateReviewPayload(input: ReviewInput): { ok: true; data: ReviewInput } | { ok: false; error: string } {
  const reviewerName = input.reviewerName.trim().slice(0, FIELD_LIMITS.reviewerNameMax);
  const eventType = input.eventType.trim().slice(0, FIELD_LIMITS.eventTypeMax);
  const eventCity = input.eventCity.trim().slice(0, FIELD_LIMITS.eventCityMax);
  const rating = Math.round(Number(input.rating));
  const comment = input.comment.trim().slice(0, FIELD_LIMITS.reviewCommentMax);

  if (reviewerName.length < FIELD_LIMITS.reviewerNameMin) {
    return { ok: false, error: 'Please enter your name (at least 2 characters).' };
  }
  if (eventType.length < FIELD_LIMITS.eventTypeMin) {
    return { ok: false, error: 'Please specify the event type.' };
  }
  if (eventCity.length < FIELD_LIMITS.eventCityMin) {
    return { ok: false, error: 'Please specify the event city (e.g. Nashik).' };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { ok: false, error: 'Rating must be between 1 and 5 stars.' };
  }
  if (comment.length < FIELD_LIMITS.reviewCommentMin) {
    return { ok: false, error: 'Please write at least 10 characters in your review.' };
  }

  return {
    ok: true,
    data: { reviewerName, eventType, eventCity, rating, comment },
  };
}
