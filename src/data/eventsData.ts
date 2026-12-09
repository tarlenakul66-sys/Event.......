export interface ServiceItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  accentGradient: string;
  glowColor: string;
  motif: 'wedding' | 'stage' | 'mandap' | 'haldi' | 'ring' | 'birthday' | 'entrance' | 'flower' | 'management';
}

export type GalleryCategory =
  | 'All'
  | 'Weddings & Mandap'
  | 'Stages & Entrances'
  | 'Haldi & Mehendi'
  | 'Celebrations';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  serviceTag: string;
  location: string;
  year: string;
  imageUrl?: string;
  imagePositionClass?: string;
  description: string;
  palette: [string, string, string];
  featured?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Weddings & Mandap',
  'Stages & Entrances',
  'Haldi & Mehendi',
  'Celebrations',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding-decoration',
    indexLabel: '01',
    title: 'Wedding Decoration',
    subtitle: 'Full-Venue Spatial Styling',
    description:
      'Bespoke architectural drapes, synchronized ambient lighting, and curated floral scenography tailored for grand Nashik weddings.',
    accentGradient: 'from-amber-400 via-orange-500 to-rose-500',
    glowColor: 'rgba(245, 158, 11, 0.28)',
    motif: 'wedding',
  },
  {
    id: 'wedding-stage-setup',
    indexLabel: '02',
    title: 'Wedding Stage Setup',
    subtitle: 'Reception & Couple Thrones',
    description:
      'Multi-layered reception stages featuring curved floral crowns, crystalline chandeliers, and warm-to-royal architectural illumination.',
    accentGradient: 'from-rose-500 via-amber-400 to-orange-500',
    glowColor: 'rgba(244, 63, 94, 0.28)',
    motif: 'stage',
  },
  {
    id: 'mandap-decoration',
    indexLabel: '03',
    title: 'Mandap Decoration',
    subtitle: 'Sacred Heritage Pavilions',
    description:
      'Sculpted heritage pillars, fresh marigold and mogra canopies, and sacred fire seating designed with timeless Indian elegance.',
    accentGradient: 'from-orange-500 via-amber-400 to-pink-500',
    glowColor: 'rgba(249, 115, 22, 0.3)',
    motif: 'mandap',
  },
  {
    id: 'haldi-mehendi',
    indexLabel: '04',
    title: 'Haldi & Mehendi',
    subtitle: 'Sunlit Festive Courtyards',
    description:
      'Vibrant saffron marigold cascades, jewel-toned silk canopies, brass urli installations, and joyful lounge seating for daytime rituals.',
    accentGradient: 'from-yellow-400 via-orange-500 to-rose-500',
    glowColor: 'rgba(234, 179, 8, 0.28)',
    motif: 'haldi',
  },
  {
    id: 'ring-ceremony',
    indexLabel: '05',
    title: 'Ring Ceremony',
    subtitle: 'Contemporary Halo Stages',
    description:
      'Illuminated concentric halo rings, mirrored aisle reflections, and crisp floral framing built for unforgettable engagement moments.',
    accentGradient: 'from-pink-500 via-purple-500 to-amber-400',
    glowColor: 'rgba(236, 72, 153, 0.28)',
    motif: 'ring',
  },
  {
    id: 'birthday-decoration',
    indexLabel: '06',
    title: 'Birthday Decoration',
    subtitle: 'Milestone Galas & Parties',
    description:
      'Custom sculpted backdrops, neon signature typography, designer balloon-and-floral art, and warm atmospheric lounge zones for all ages.',
    accentGradient: 'from-fuchsia-500 via-orange-400 to-amber-400',
    glowColor: 'rgba(217, 70, 239, 0.28)',
    motif: 'birthday',
  },
  {
    id: 'grand-entrance',
    indexLabel: '07',
    title: 'Grand Entrance Decoration',
    subtitle: 'Illuminated Arrival Tunnels',
    description:
      'Showstopping arrival archways woven with fresh jasmine curtains, suspended lanterns, and glowing geometric portals for baraat & couple entries.',
    accentGradient: 'from-amber-400 via-rose-500 to-purple-500',
    glowColor: 'rgba(251, 191, 36, 0.28)',
    motif: 'entrance',
  },
  {
    id: 'flower-decoration',
    indexLabel: '08',
    title: 'Flower Decoration',
    subtitle: 'Fresh Botanical Couture',
    description:
      'Hand-strung mogra, orchid, rose, and marigold arrangements crafted into sculptural chandeliers, table runners, and living photo walls.',
    accentGradient: 'from-rose-500 via-orange-400 to-amber-300',
    glowColor: 'rgba(244, 63, 94, 0.28)',
    motif: 'flower',
  },
  {
    id: 'event-management',
    indexLabel: '09',
    title: 'Event Management',
    subtitle: 'End-to-End Execution',
    description:
      'Seamless vendor orchestration, timeline direction, sound & lighting coordination, and on-ground hospitality led directly by Hemant Kawale.',
    accentGradient: 'from-amber-500 via-fuchsia-500 to-cyan-400',
    glowColor: 'rgba(245, 158, 11, 0.28)',
    motif: 'management',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'utkarsh-lawn-grand-aisle',
    title: 'Grand Lawn Floral Walkway & Red Velvet Stage',
    category: 'Weddings & Mandap',
    serviceTag: 'Wedding Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG_20261208_185115_dd482bd3.jpg',
    imagePositionClass: 'object-[50%_86%]',
    description:
      'Full outdoor wedding lawn setup featuring a sculpted white floral aisle leading to the crimson-draped ceremony stage with coordinated guest seating.',
    palette: ['#F97316', '#E11D48', '#FBBF24'],
    featured: true,
  },
  {
    id: 'utkarsh-golden-ring-tunnel',
    title: 'Illuminated Golden Floral Arch Entrance',
    category: 'Stages & Entrances',
    serviceTag: 'Grand Entrance Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG_20261208_185133_4dc7ceaf.jpg',
    imagePositionClass: 'object-[50%_70%]',
    description:
      'Glowing concentric floral archways lining a reflective mirror-finish entry walkway for grand twilight baraat and couple arrivals.',
    palette: ['#FBBF24', '#EC4899', '#06B6D4'],
  },
  {
    id: 'utkarsh-traditional-drape-mandap',
    title: 'Crimson & Saffron Traditional Ceremony Pavilion',
    category: 'Haldi & Mehendi',
    serviceTag: 'Mandap Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG_20261208_185102_b3cda86c.jpg',
    imagePositionClass: 'object-[50%_38%]',
    description:
      'Vibrant red and saffron-gold ceiling drapes paired with a fresh multicolor floral arch garland and lotus-patterned magenta ceremonial carpet.',
    palette: ['#DC2626', '#F59E0B', '#DB2777'],
  },
  {
    id: 'royal-twilight-mandap',
    title: 'Twilight Golden Mandap Pavilion',
    category: 'Weddings & Mandap',
    serviceTag: 'Mandap Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Signature Showcase',
    imageUrl: '/src/assets/images/portfolio_royal_mandap_1796735236194.jpg',
    description:
      'Carved golden pillars draped in marigold and jasmine garlands over a reflective dark marble stage with warm twilight uplighting.',
    palette: ['#F97316', '#B91C1C', '#FBBF24'],
  },
  {
    id: 'crimson-orchid-stage',
    title: 'Crimson & Orchid Reception Stage',
    category: 'Stages & Entrances',
    serviceTag: 'Wedding Stage Setup',
    location: 'Nashik, Maharashtra',
    year: 'Signature Showcase',
    imageUrl: '/src/assets/images/portfolio_wedding_stage_1796735234847.jpg',
    description:
      'Towering double-arch floral canopy with cascading crystal chandeliers, warm lantern paths, and crimson-magenta perimeter lighting.',
    palette: ['#EC4899', '#F59E0B', '#991B1B'],
  },
  {
    id: 'saffron-silk-haldi',
    title: 'Saffron & Jewel-Tone Haldi Courtyard',
    category: 'Haldi & Mehendi',
    serviceTag: 'Haldi & Mehendi',
    location: 'Nashik, Maharashtra',
    year: 'Signature Showcase',
    imageUrl: '/src/assets/images/portfolio_haldi_mehendi_1796735236807.jpg',
    description:
      'Vibrant magenta, turquoise, and saffron silk canopies layered beneath fresh marigold cascades and hammered brass floral urlis.',
    palette: ['#F97316', '#EC4899', '#06B6D4'],
  },
  {
    id: 'jasmine-portal-entrance',
    title: 'Mogra & Gold Arch Grand Entrance',
    category: 'Stages & Entrances',
    serviceTag: 'Grand Entrance Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Signature Showcase',
    imageUrl: '/src/assets/images/portfolio_grand_entrance_1796735235878.jpg',
    description:
      'Concentric illuminated golden archways veiled in fragrant white jasmine curtains and warm fairy lights for unforgettable couple arrivals.',
    palette: ['#F59E0B', '#DC2626', '#A855F7'],
  },
  {
    id: 'neon-halo-engagement',
    title: 'Concentric Neon Halo Ring Ceremony',
    category: 'Celebrations',
    serviceTag: 'Ring Ceremony',
    location: 'Nashik, Maharashtra',
    year: 'Signature Showcase',
    imageUrl: '/src/assets/images/portfolio_ring_ceremony_1796735236446.jpg',
    description:
      'Synchronized cyan and warm gold LED rings framing a sculpted white botanical sofa above a mirror-finish reflective catwalk.',
    palette: ['#06B6D4', '#9333EA', '#EC4899'],
  },
  {
    id: 'milestone-gala-lounge',
    title: 'Neon Sculptural Birthday Gala',
    category: 'Celebrations',
    serviceTag: 'Birthday Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Signature Showcase',
    imageUrl: '/src/assets/images/portfolio_birthday_floral_1796735237495.jpg',
    description:
      'Architectural neon framing paired with white orchid columns, glass lounge tables, and warm candlelight for milestone evening parties.',
    palette: ['#F97316', '#EC4899', '#7C3AED'],
  },
];

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}
