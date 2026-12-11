import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADMIN_WHATSAPP_DISPLAY,
  buildBeforeAfterWhatsAppUrl,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
  sanitizePhoneForTel,
  sanitizePhoneForWhatsApp,
} from '../config/business';
import {
  GALLERY_ITEMS,
  SERVICES,
  filterGalleryItems,
} from '../data/eventsData';
import {
  DEFAULT_WEDDING_VOLUME,
  ROMANTIC_TRACK_PRESETS,
  clampVolume,
  midiToFreq,
} from '../audio/weddingMusicEngine';
import { resolveAssetUrl } from './assets';
import { calculateEventEstimate, EVENT_PACKAGES, formatINR } from './pricing';
import {
  validateBookingPayload,
  validateCallbackPayload,
  validateReviewPayload,
} from './validation';

test('services list includes all 9 requested event services', () => {
  assert.equal(SERVICES.length, 9);
  const titles = SERVICES.map((s) => s.title);
  for (const expected of [
    'Wedding Decoration',
    'Wedding Stage Setup',
    'Mandap Decoration',
    'Haldi & Mehendi',
    'Ring Ceremony',
    'Birthday Decoration',
    'Grand Entrance Decoration',
    'Flower Decoration',
    'Event Management',
  ]) {
    assert.ok(titles.includes(expected), `Missing service: ${expected}`);
  }
});

test('gallery items include all 50 uploaded Utkarsh Events photographs', () => {
  const imageUrls = GALLERY_ITEMS.map((item) => item.imageUrl).filter(Boolean);
  const expectedPhotos = [
    '/assets/aistudio/IMG_20261208_185115_dd482bd3.jpg',
    '/assets/aistudio/IMG_20261208_185133_4dc7ceaf.jpg',
    '/assets/aistudio/IMG_20261208_185102_b3cda86c.jpg',
    '/assets/aistudio/IMG-20261211-WA0131_e7a573cc.jpg',
    '/assets/aistudio/IMG-20261211-WA0129_1a6b0452.jpg',
    '/assets/aistudio/IMG-20261211-WA0121_0b38481b.jpg',
    '/assets/aistudio/IMG-20261211-WA0123_343c48f2.jpg',
    '/assets/aistudio/IMG-20261211-WA0119_c58c8bd6.jpg',
    '/assets/aistudio/IMG-20261211-WA0127_58cec0ab.jpg',
    '/assets/aistudio/IMG-20261211-WA0125_7208cd7f.jpg',
    '/assets/aistudio/IMG-20261211-WA0115_527c5fd2.jpg',
    '/assets/aistudio/IMG-20261211-WA0113_d798b608.jpg',
    '/assets/aistudio/IMG-20261211-WA0117_6aa91a23.jpg',
    '/assets/aistudio/IMG-20261211-WA0107_126e0183.jpg',
    '/assets/aistudio/IMG-20261211-WA0103_ed7d4c32.jpg',
    '/assets/aistudio/IMG-20261211-WA0095_c8c6654c.jpg',
    '/assets/aistudio/IMG-20261211-WA0097_cced91ab.jpg',
    '/assets/aistudio/IMG-20261211-WA0099_8605ca20.jpg',
    '/assets/aistudio/IMG-20261211-WA0093_846d71f9.jpg',
    '/assets/aistudio/IMG-20261211-WA0111_0e355eff.jpg',
    '/assets/aistudio/IMG-20261211-WA0109_ef7a3699.jpg',
    '/assets/aistudio/IMG-20261211-WA0101_5e621ec5.jpg',
    '/assets/aistudio/IMG-20261211-WA0105_7606b6bf.jpg',
    '/assets/aistudio/IMG-20261211-WA0042_f5d7713c.jpg',
    '/assets/aistudio/IMG-20261211-WA0034_834aca73.jpg',
    '/assets/aistudio/IMG-20261211-WA0035_891fbdc9.jpg',
    '/assets/aistudio/IMG-20261211-WA0033_7932f2f8.jpg',
    '/assets/aistudio/IMG-20261211-WA0024_b9d9ce1a.jpg',
    '/assets/aistudio/IMG-20261211-WA0032_5f2663f3.jpg',
    '/assets/aistudio/IMG-20261211-WA0007_935f04af.jpg',
    '/assets/aistudio/IMG-20261211-WA0075_f1bd2c1f.jpg',
    '/assets/aistudio/IMG-20261211-WA0059_0de0465e.jpg',
    '/assets/aistudio/IMG-20261211-WA0079_720ea65a.jpg',
    '/assets/aistudio/IMG-20261211-WA0009_55fd168e.jpg',
    '/assets/aistudio/IMG-20261211-WA0077_9f07d211.jpg',
    '/assets/aistudio/IMG-20261211-WA0071_47a56f7e.jpg',
    '/assets/aistudio/IMG-20261211-WA0065_4907a17d.jpg',
    '/assets/aistudio/IMG-20261211-WA0081_6325578c.jpg',
    '/assets/aistudio/IMG-20261211-WA0011_6d42e424.jpg',
    '/assets/aistudio/IMG-20261211-WA0069_505edcc0.jpg',
    '/assets/aistudio/IMG-20261211-WA0061_a5992535.jpg',
    '/assets/aistudio/IMG-20261211-WA0083_40c2076c.jpg',
    '/assets/aistudio/IMG-20261211-WA0067_66183eee.jpg',
    '/assets/aistudio/IMG-20261211-WA0073_86efd326.jpg',
    '/assets/aistudio/IMG-20261211-WA0089_aa8c65c0.jpg',
    '/assets/aistudio/IMG-20261211-WA0063_85446aa1.jpg',
    '/assets/aistudio/IMG-20261211-WA0057_8a19af2e.jpg',
    '/assets/aistudio/IMG-20261211-WA0091_9a03baef.jpg',
    '/assets/aistudio/IMG-20261211-WA0087_f594d146.jpg',
    '/assets/aistudio/IMG-20261211-WA0085_70b8e349.jpg',
  ];
  assert.equal(expectedPhotos.length, 50);
  for (const photoPath of expectedPhotos) {
    assert.ok(imageUrls.includes(photoPath), `Missing gallery photo: ${photoPath}`);
  }
});

test('sanitizePhoneForWhatsApp formats 10-digit Indian mobile numbers with country code 91', () => {
  assert.equal(sanitizePhoneForWhatsApp('98765 43210'), '919876543210');
  assert.equal(sanitizePhoneForWhatsApp('+91 7796319647'), '917796319647');
  assert.equal(sanitizePhoneForWhatsApp('   '), '');
});

test('sanitizePhoneForTel preserves international plus prefix', () => {
  assert.equal(sanitizePhoneForTel('+91 77963 19647'), '+917796319647');
  assert.equal(sanitizePhoneForTel('0253-2345678'), '02532345678');
  assert.equal(sanitizePhoneForTel(''), '');
});

test('buildWhatsAppEnquiryUrl & buildBeforeAfterWhatsAppUrl generate valid WhatsApp links', () => {
  const ba = buildBeforeAfterWhatsAppUrl(ADMIN_WHATSAPP_DISPLAY, 'Mandap Decoration');
  assert.ok(ba.startsWith('https://wa.me/917796319647?text='));
  assert.ok(decodeURIComponent(ba).includes('Before & After'));

  const withNumber = buildWhatsAppEnquiryUrl('7796319647', {
    serviceName: 'Ring Ceremony',
  });
  assert.ok(withNumber.startsWith('https://wa.me/917796319647?text='));
  assert.ok(decodeURIComponent(withNumber).includes('Ring Ceremony'));
});

test('buildTelUrl returns null when phone is unconfigured and tel link when configured', () => {
  assert.equal(buildTelUrl(''), null);
  assert.equal(buildTelUrl('+91 7796319647'), 'tel:+917796319647');
});

test('filterGalleryItems filters accurately by category', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'All').length, GALLERY_ITEMS.length);
  const haldi = filterGalleryItems(GALLERY_ITEMS, 'Haldi & Mehendi');
  assert.ok(haldi.length >= 1);
  assert.ok(haldi.every((item) => item.category === 'Haldi & Mehendi'));
});

test('wedding music presets default to gentle low volume and valid frequencies', () => {
  assert.ok(DEFAULT_WEDDING_VOLUME > 0 && DEFAULT_WEDDING_VOLUME <= 0.25);
  assert.equal(clampVolume(-0.4), 0);
  assert.equal(clampVolume(1.8), 1);
  assert.equal(clampVolume(Number.NaN), DEFAULT_WEDDING_VOLUME);
  assert.equal(Math.round(midiToFreq(69)), 440);
  assert.ok(ROMANTIC_TRACK_PRESETS.length >= 2);
  assert.equal(ROMANTIC_TRACK_PRESETS[0].id, 've-kamleya-flute');
});

test('resolveAssetUrl handles relative, subpath, root, and external URLs', () => {
  assert.equal(resolveAssetUrl('/assets/aistudio/photo.jpg', './'), './assets/aistudio/photo.jpg');
  assert.equal(resolveAssetUrl('/src/assets/images/img.jpg', './'), './src/assets/images/img.jpg');
  assert.equal(
    resolveAssetUrl('/assets/aistudio/photo.jpg', '/utkarsh-events/'),
    '/utkarsh-events/assets/aistudio/photo.jpg'
  );
  assert.equal(resolveAssetUrl('https://example.com/a.jpg', './'), 'https://example.com/a.jpg');
});

test('budget calculator computes exact package + guest scaling + deduplicated addons', () => {
  assert.equal(EVENT_PACKAGES.length, 3);
  const est = calculateEventEstimate({
    packageId: 'royal',
    guestCount: 450,
    addonIds: ['floral-tunnel', 'floral-tunnel', 'cold-pyro'],
  });
  // Royal base 125000 + (100 extra guests * 180 = 18000) + (22000 + 12000 = 34000) = 177000
  assert.equal(est.basePrice, 125000);
  assert.equal(est.guestScaling, 18000);
  assert.equal(est.addonsTotal, 34000);
  assert.equal(est.totalEstimate, 177000);
  assert.ok(formatINR(177000).includes('1,77,000'));
});

test('booking, callback, and review validators enforce required fields cleanly', () => {
  const validBooking = validateBookingPayload({
    clientName: 'Pranav Joshi',
    phone: '+91 7796319647',
    email: '',
    eventType: 'Mandap Decoration',
    eventDate: '2026-12-18',
    venue: 'Nashik Club',
    guestCount: 300,
    packageTier: 'royal',
    estimatedBudget: 125000,
    notes: 'Marigold and electric blue theme',
  });
  assert.equal(validBooking.ok, true);

  const validCallback = validateCallbackPayload({
    callerName: 'Aditi Kulkarni',
    phone: '9823011223',
    preferredTopic: 'Haldi & Mehendi',
  });
  assert.equal(validCallback.ok, true);

  const invalidReview = validateReviewPayload({
    reviewerName: 'K',
    eventType: 'Wedding',
    eventCity: 'Nashik',
    rating: 5,
    comment: 'Too short',
  });
  assert.equal(invalidReview.ok, false);
});
