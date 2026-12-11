import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  validateBookingPayload,
  validateCallbackPayload,
  validateReviewPayload,
  type BookingInput,
  type CallbackInput,
  type ReviewInput,
} from './src/utils/validation';

const rulesSource = fs.readFileSync('DRAFT_firestore.rules', 'utf8');

const VALID_BOOKING: BookingInput = {
  clientName: 'Aarav Deshmukh',
  phone: '+91 9823011223',
  email: 'aarav@example.com',
  eventType: 'Mandap Decoration',
  eventDate: '2026-12-20',
  venue: 'Grape County Resort, Nashik',
  guestCount: 350,
  packageTier: 'royal',
  estimatedBudget: 185000,
  notes: 'Marigold and electric blue evening illumination',
};

const VALID_CALLBACK: CallbackInput = {
  callerName: 'Sneha Patil',
  phone: '9876543210',
  preferredTopic: 'Haldi & Mehendi',
};

const VALID_REVIEW: ReviewInput = {
  reviewerName: 'Rohan Joshi',
  eventType: 'Wedding Decoration',
  eventCity: 'Nashik',
  rating: 5,
  comment: 'Incredible mandap detailing and smooth execution by Hemant Kawale.',
};

test('Dirty Dozen security assertions against firestore rules & validation layer', () => {
  // 1 & 2: Shadow field & Status shortcutting blocked in rules via keys().hasOnly and status == 'pending'
  assert.match(rulesSource, /data\.keys\(\)\.hasOnly\(/);
  assert.match(rulesSource, /incoming\(\)\.status == 'pending'/);

  // 3: Oversized notes truncated/bounded at 800 in client validator and rules
  assert.match(rulesSource, /data\.notes\.size\(\) <= 800/);
  const longNotes = validateBookingPayload({ ...VALID_BOOKING, notes: 'A'.repeat(1000) });
  assert.ok(longNotes.ok && longNotes.data.notes.length === 800);

  // 4: Malformed event date rejected
  const badDate = validateBookingPayload({ ...VALID_BOOKING, eventDate: '12/31/2026' });
  assert.equal(badDate.ok, false);
  assert.match(rulesSource, /isValidIsoDate\(data\.eventDate\)/);

  // 5: Script/XSS phone injection rejected
  const badPhone = validateBookingPayload({ ...VALID_BOOKING, phone: '<script>alert(1)</script>' });
  assert.equal(badPhone.ok, false);

  // 6 & 7: PII isolation on bookings and callbacks (admin-only reads)
  assert.match(rulesSource, /match \/bookings\/\{bookingId\}[\s\S]*allow get: if isValidId\(bookingId\) && isAdmin\(\);[\s\S]*allow list: if isAdmin\(\);/);
  assert.match(rulesSource, /match \/callbacks\/\{callbackId\}[\s\S]*allow get: if isValidId\(callbackId\) && isAdmin\(\);[\s\S]*allow list: if isAdmin\(\);/);

  // 8: Callback initial status must be 'requested'
  assert.match(rulesSource, /incoming\(\)\.status == 'requested'/);
  const badCb = validateCallbackPayload({ ...VALID_CALLBACK, phone: 'abc' });
  assert.equal(badCb.ok, false);

  // 9: Admin email spoofing prevented by email_verified == true
  assert.match(rulesSource, /request\.auth\.token\.email == 'tarlenakul66@gmail\.com'[\s\S]*request\.auth\.token\.email_verified == true/);

  // 10 & 11: Event date availability writes strictly require admin + dateId equality
  assert.match(rulesSource, /match \/event_dates\/\{dateId\}[\s\S]*allow create: if isValidIsoDate\(dateId\)\s*&& isAdmin\(\)\s*&& isValidEventDate\(incoming\(\), dateId\)/);
  assert.match(rulesSource, /data\.date == dateId/);

  // 12: Review rating clamped/rejected outside 1..5
  const badRating = validateReviewPayload({ ...VALID_REVIEW, rating: 99 });
  assert.equal(badRating.ok, false);
  assert.match(rulesSource, /data\.rating is int && data\.rating >= 1 && data\.rating <= 5/);
});
