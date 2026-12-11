import type { PackageTier } from './validation';

export interface PackageDefinition {
  id: Exclude<PackageTier, 'custom'>;
  name: string;
  tagline: string;
  basePrice: number;
  includedGuests: number;
  popular?: boolean;
  highlights: string[];
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
  description: string;
}

export const EVENT_PACKAGES: PackageDefinition[] = [
  {
    id: 'essential',
    name: 'Silver Electric Glow',
    tagline: 'Ideal for Ring Ceremonies, Birthdays & Intimate Haldi',
    basePrice: 45000,
    includedGuests: 150,
    highlights: [
      'Designer floral & drape stage backdrop',
      'Ambient architectural blue & warm LED uplighting',
      'Welcome board with fresh botanical styling',
      'Dedicated setup crew before ceremony',
    ],
  },
  {
    id: 'royal',
    name: 'Royal Sapphire Celebration',
    tagline: 'Signature Nashik Wedding Stage, Mandap & Grand Entrance',
    basePrice: 125000,
    includedGuests: 350,
    popular: true,
    highlights: [
      'Sculpted wedding mandap or custom reception throne stage',
      'Illuminated floral entrance tunnel & mirror walkway',
      'Fresh marigold, mogra & rose installations',
      'Synchronized venue wash & chandelier lighting',
    ],
  },
  {
    id: 'imperial',
    name: 'Imperial Estate Production',
    tagline: 'Multi-Function Destination & Lawn Production',
    basePrice: 245000,
    includedGuests: 600,
    highlights: [
      'Complete Haldi + Sangeet + Wedding multi-day decor',
      '3D architectural trussing & luxury couple pavilion',
      'Custom lounge zones, brass urli & ceiling floral canopies',
      'Direct on-site management led by Hemant Kawale',
    ],
  },
];

export const CALCULATOR_ADDONS: AddonOption[] = [
  {
    id: 'floral-tunnel',
    label: 'Illuminated Floral Entry Tunnel',
    price: 22000,
    description: 'Walkway arches with hanging blooms & warm-to-blue uplights',
  },
  {
    id: 'led-stage',
    label: '3D Pixel & Royal Trussing Rig',
    price: 28000,
    description: 'Dynamic architectural lighting & concert-grade trussing',
  },
  {
    id: 'haldi-courtyard',
    label: 'Daytime Haldi Marigold Courtyard',
    price: 32000,
    description: 'Marigold cascades, brass urlis & vibrant festive seating',
  },
  {
    id: 'cold-pyro',
    label: 'Bride & Groom Cold Pyro + Fog Entry',
    price: 12000,
    description: 'Synchronized sparklers & low-fog effects for grand reveal',
  },
  {
    id: 'live-coordination',
    label: 'Full Vendor & Timeline Management',
    price: 25000,
    description: 'End-to-end hospitality, sound & ritual pacing crew',
  },
];

export function formatINR(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export interface BudgetEstimateInput {
  packageId: Exclude<PackageTier, 'custom'>;
  guestCount: number;
  addonIds: string[];
}

export interface BudgetEstimateResult {
  basePrice: number;
  guestScaling: number;
  addonsTotal: number;
  totalEstimate: number;
  formattedTotal: string;
}

export function calculateEventEstimate(input: BudgetEstimateInput): BudgetEstimateResult {
  const pkg = EVENT_PACKAGES.find((p) => p.id === input.packageId) ?? EVENT_PACKAGES[1];
  const clampedGuests = Math.min(10000, Math.max(10, Math.round(input.guestCount || pkg.includedGuests)));
  const extraGuests = Math.max(0, clampedGuests - pkg.includedGuests);
  // ₹180 per additional guest seating & spatial expansion beyond package threshold
  const guestScaling = extraGuests * 180;

  const uniqueAddons = Array.from(new Set(input.addonIds));
  const addonsTotal = uniqueAddons.reduce((sum, id) => {
    const found = CALCULATOR_ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const totalEstimate = pkg.basePrice + guestScaling + addonsTotal;

  return {
    basePrice: pkg.basePrice,
    guestScaling,
    addonsTotal,
    totalEstimate,
    formattedTotal: formatINR(totalEstimate),
  };
}
