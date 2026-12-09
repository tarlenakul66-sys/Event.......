import test from 'node:test';
import assert from 'node:assert/strict';
import {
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

test('gallery items include the 3 uploaded Utkarsh Events photographs', () => {
  const imageUrls = GALLERY_ITEMS.map((item) => item.imageUrl).filter(Boolean);
  assert.ok(imageUrls.includes('/assets/aistudio/IMG_20261208_185115_dd482bd3.jpg'));
  assert.ok(imageUrls.includes('/assets/aistudio/IMG_20261208_185133_4dc7ceaf.jpg'));
  assert.ok(imageUrls.includes('/assets/aistudio/IMG_20261208_185102_b3cda86c.jpg'));
});

test('sanitizePhoneForWhatsApp formats 10-digit Indian mobile numbers with country code 91', () => {
  assert.equal(sanitizePhoneForWhatsApp('98765 43210'), '919876543210');
  assert.equal(sanitizePhoneForWhatsApp('+91 98765-43210'), '919876543210');
  assert.equal(sanitizePhoneForWhatsApp('   '), '');
});

test('sanitizePhoneForTel preserves international plus prefix', () => {
  assert.equal(sanitizePhoneForTel('+91 98765 43210'), '+919876543210');
  assert.equal(sanitizePhoneForTel('0253-2345678'), '02532345678');
  assert.equal(sanitizePhoneForTel(''), '');
});

test('buildWhatsAppEnquiryUrl builds valid enquiry URLs with or without a number', () => {
  const withoutNumber = buildWhatsAppEnquiryUrl('', {
    serviceName: 'Mandap Decoration',
    eventNote: 'Nov 2026 Nashik',
  });
  assert.ok(withoutNumber.startsWith('https://wa.me/?text='));
  assert.ok(decodeURIComponent(withoutNumber).includes('Mandap Decoration'));
  assert.ok(decodeURIComponent(withoutNumber).includes('Nov 2026 Nashik'));

  const withNumber = buildWhatsAppEnquiryUrl('9876543210', {
    serviceName: 'Ring Ceremony',
  });
  assert.ok(withNumber.startsWith('https://wa.me/919876543210?text='));
  assert.ok(decodeURIComponent(withNumber).includes('Ring Ceremony'));
});

test('buildTelUrl returns null when phone is unconfigured and tel link when configured', () => {
  assert.equal(buildTelUrl(''), null);
  assert.equal(buildTelUrl('+91 98765 43210'), 'tel:+919876543210');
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
  for (const preset of ROMANTIC_TRACK_PRESETS) {
    assert.ok(preset.chordsMidi.length >= 4);
    assert.ok(preset.melodyPattern.length >= 6);
  }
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
