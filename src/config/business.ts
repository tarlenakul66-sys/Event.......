export interface BusinessContactConfig {
  brandName: string;
  ownerName: string;
  location: string;
  instagramUrl: string;
  instagramHandle: string;
  phoneNumber: string;
  whatsappNumber: string;
  fullAddress: string;
  studioCoordinates: {
    lat: number;
    lng: number;
  };
}

export const ADMIN_WHATSAPP_DISPLAY = '+91 7796319647';

export const BRAND_LOGO_URL =
  '/assets/aistudio/file_00000000cb908208a4c70ee4734d9a23_d6195d6a.png';

export const DEFAULT_BUSINESS_CONFIG: BusinessContactConfig = {
  brandName: 'UTKARSH EVENTS & MANAGEMENT',
  ownerName: 'Hemant Kawale',
  location: 'Pimpalgaon, Mukhed Phata, Nashik, Maharashtra',
  instagramUrl: 'https://www.instagram.com/utkarsh_events2207/',
  instagramHandle: '@utkarsh_events2207',
  phoneNumber: '+91 7796319647',
  whatsappNumber: '+91 7796319647',
  fullAddress: 'Pimpalgaon, Mukhed Phata, Tal. Niphad, Dist. Nashik, Maharashtra 422209',
  studioCoordinates: {
    lat: 20.1654,
    lng: 73.9879,
  },
};

const STORAGE_KEY = 'utkarsh_events_contact_config_v3';

export function sanitizePhoneForWhatsApp(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  // If a 10-digit Indian mobile number is entered without country code, prepend 91
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

export function sanitizePhoneForTel(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  return hasPlus ? `+${digits}` : digits;
}

export function buildWhatsAppEnquiryUrl(
  whatsappNumber: string,
  options?: {
    serviceName?: string;
    eventNote?: string;
    customMessage?: string;
  }
): string {
  if (options?.customMessage?.trim()) {
    const cleanNumber = sanitizePhoneForWhatsApp(whatsappNumber);
    const encoded = encodeURIComponent(options.customMessage.trim());
    return cleanNumber
      ? `https://wa.me/${cleanNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  const servicePart = options?.serviceName
    ? ` regarding *${options.serviceName}*`
    : '';
  const notePart = options?.eventNote?.trim()
    ? `\nEvent details: ${options.eventNote.trim()}`
    : '';

  const message = `Hello Hemant Kawale / UTKARSH EVENTS & MANAGEMENT, I would like to enquire${servicePart} for an upcoming celebration in Nashik.${notePart}`;
  const cleanNumber = sanitizePhoneForWhatsApp(whatsappNumber);
  const encoded = encodeURIComponent(message);

  if (cleanNumber) {
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildBeforeAfterWhatsAppUrl(whatsappNumber: string, serviceTitle?: string): string {
  const focus = serviceTitle ? ` for ${serviceTitle}` : '';
  const message = `Namaskar Hemant Kawale / UTKARSH EVENTS & MANAGEMENT, please share Before & After decoration setup photos${focus} on WhatsApp.`;
  return buildWhatsAppEnquiryUrl(whatsappNumber, { customMessage: message });
}

export function buildTelUrl(phoneNumber: string): string | null {
  const clean = sanitizePhoneForTel(phoneNumber);
  if (!clean) return null;
  return `tel:${clean}`;
}

export function loadContactSettings(): BusinessContactConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_BUSINESS_CONFIG;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_BUSINESS_CONFIG;
    const parsed = JSON.parse(raw) as Partial<BusinessContactConfig>;
    return {
      ...DEFAULT_BUSINESS_CONFIG,
      phoneNumber:
        typeof parsed.phoneNumber === 'string' && parsed.phoneNumber.trim()
          ? parsed.phoneNumber
          : DEFAULT_BUSINESS_CONFIG.phoneNumber,
      whatsappNumber:
        typeof parsed.whatsappNumber === 'string' && parsed.whatsappNumber.trim()
          ? parsed.whatsappNumber
          : DEFAULT_BUSINESS_CONFIG.whatsappNumber,
      fullAddress:
        typeof parsed.fullAddress === 'string' && parsed.fullAddress.trim()
          ? parsed.fullAddress
          : DEFAULT_BUSINESS_CONFIG.fullAddress,
    };
  } catch {
    return DEFAULT_BUSINESS_CONFIG;
  }
}

export function saveContactSettings(
  updates: Pick<BusinessContactConfig, 'phoneNumber' | 'whatsappNumber' | 'fullAddress'>
): BusinessContactConfig {
  const next: BusinessContactConfig = {
    ...DEFAULT_BUSINESS_CONFIG,
    phoneNumber: updates.phoneNumber.trim(),
    whatsappNumber: updates.whatsappNumber.trim(),
    fullAddress: updates.fullAddress.trim(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}
