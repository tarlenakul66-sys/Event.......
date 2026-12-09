export interface BusinessContactConfig {
  brandName: string;
  ownerName: string;
  location: string;
  instagramUrl: string;
  instagramHandle: string;
  /**
   * Editable business contact fields.
   * Leave blank until the owner configures their verified phone, WhatsApp number, and full address,
   * or update them directly here or in the in-page Contact Settings editor.
   */
  phoneNumber: string;
  whatsappNumber: string;
  fullAddress: string;
}

export const DEFAULT_BUSINESS_CONFIG: BusinessContactConfig = {
  brandName: 'UTKARSH EVENTS & MANAGEMENT',
  ownerName: 'Hemant Kawale',
  location: 'Nashik, Maharashtra, India',
  instagramUrl: 'https://www.instagram.com/utkarsh_events2207/',
  instagramHandle: '@utkarsh_events2207',
  phoneNumber: '',
  whatsappNumber: '',
  fullAddress: '',
};

const STORAGE_KEY = 'utkarsh_events_contact_config_v1';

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
  }
): string {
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
      phoneNumber: typeof parsed.phoneNumber === 'string' ? parsed.phoneNumber : DEFAULT_BUSINESS_CONFIG.phoneNumber,
      whatsappNumber:
        typeof parsed.whatsappNumber === 'string' ? parsed.whatsappNumber : DEFAULT_BUSINESS_CONFIG.whatsappNumber,
      fullAddress: typeof parsed.fullAddress === 'string' ? parsed.fullAddress : DEFAULT_BUSINESS_CONFIG.fullAddress,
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
