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
    id: 'utkarsh-kelvan-radhika-mayur',
    title: 'Traditional Maharashtrian Kelvan Setup',
    category: 'Haldi & Mehendi',
    serviceTag: 'Haldi & Mehendi',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0131_e7a573cc.jpg',
    imagePositionClass: 'object-[50%_58%]',
    description:
      'Banana-leaf heritage backdrop adorned with marigold garlands, brass samai pillars, fresh banana stalks, and crimson ceremonial seating.',
    palette: ['#16A34A', '#F59E0B', '#DC2626'],
  },
  {
    id: 'utkarsh-royal-shiva-mandap',
    title: 'Crimson & Ivory Draped Heritage Mandap',
    category: 'Weddings & Mandap',
    serviceTag: 'Mandap Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0127_58cec0ab.jpg',
    imagePositionClass: 'object-[50%_58%]',
    description:
      'Maroon and ivory pleated pavilion beneath a gold-patterned canopy with divine Shiva-Parvati artwork, floral pillar bouquets, and geometric flooring.',
    palette: ['#991B1B', '#FBBF24', '#F43F5E'],
  },
  {
    id: 'utkarsh-dohale-entrance-portal',
    title: 'Floral Welcome Arch & Lawn Dining Setup',
    category: 'Stages & Entrances',
    serviceTag: 'Grand Entrance Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0121_0b38481b.jpg',
    imagePositionClass: 'object-[50%_56%]',
    description:
      'Saffron, crimson, and ivory floral entrance portal with custom easel signage opening onto an outdoor dining terrace.',
    palette: ['#F59E0B', '#DC2626', '#EC4899'],
  },
  {
    id: 'utkarsh-crescent-moon-peacock-stage',
    title: 'Twilight Crescent Floral & Peacock Stage',
    category: 'Stages & Entrances',
    serviceTag: 'Wedding Stage Setup',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0119_c58c8bd6.jpg',
    imagePositionClass: 'object-[50%_60%]',
    description:
      'Elevated crimson-carpeted outdoor stage featuring a sculpted crescent floral ring, rose-peacock swing, and illuminated Shiva backdrop.',
    palette: ['#E11D48', '#F97316', '#EC4899'],
  },
  {
    id: 'utkarsh-palna-krishna-naming',
    title: 'Pastel Floral Cradle & Bal Krishna Stage',
    category: 'Celebrations',
    serviceTag: 'Flower Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0125_7208cd7f.jpg',
    imagePositionClass: 'object-[50%_54%]',
    description:
      'Traditional carved palna cradle framed by a lush pastel-rose floral arch, Bal Krishna & Yashoda backdrop, brass samai, and plush white carpet.',
    palette: ['#F472B6', '#FBBF24', '#38BDF8'],
  },
  {
    id: 'utkarsh-dohale-jevan-props-stage',
    title: 'Dohale Jevan Peacock Swing & Props',
    category: 'Celebrations',
    serviceTag: 'Flower Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0129_1a6b0452.jpg',
    imagePositionClass: 'object-[50%_62%]',
    description:
      'Joyful baby shower stage with ivory drapes, floral peacock centerpiece, swing arch, and custom Marathi parent celebration props.',
    palette: ['#0EA5E9', '#F59E0B', '#F43F5E'],
  },
  {
    id: 'utkarsh-namkaran-sohala-welcome',
    title: 'Namkaran Sohala Floral Welcome Stand',
    category: 'Celebrations',
    serviceTag: 'Event Management',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0123_343c48f2.jpg',
    imagePositionClass: 'object-[50%_46%]',
    description:
      'Arched Marathi naming ceremony welcome board embellished with lotus artwork, peacock motifs, and a pastel pink & pearl balloon column.',
    palette: ['#F472B6', '#10B981', '#FBBF24'],
  },
  {
    id: 'utkarsh-vitthal-milestone-stage',
    title: 'Copper & Gold Sequin Milestone Celebration',
    category: 'Celebrations',
    serviceTag: 'Birthday Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0115_527c5fd2.jpg',
    imagePositionClass: 'object-[50%_56%]',
    description:
      'Indoor celebration corner with metallic copper-gold and pearl balloon arch, shimmering sequin wall, custom devotional portrait, and brocade pedestal.',
    palette: ['#D97706', '#EC4899', '#991B1B'],
  },
  {
    id: 'utkarsh-first-birthday-gala-stage',
    title: 'First Birthday Sequin & Pastel Balloon Gala',
    category: 'Celebrations',
    serviceTag: 'Birthday Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0113_d798b608.jpg',
    imagePositionClass: 'object-[50%_62%]',
    description:
      'Custom first-birthday stage pairing pastel rainbow balloon garlands and butterfly accents with a glowing gold-sequin backdrop and milestone portraits.',
    palette: ['#F59E0B', '#38BDF8', '#F472B6'],
  },
  {
    id: 'utkarsh-outdoor-birthday-stage',
    title: 'Twilight Outdoor Kids Birthday Stage',
    category: 'Celebrations',
    serviceTag: 'Birthday Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0117_6aa91a23.jpg',
    imagePositionClass: 'object-[50%_66%]',
    description:
      'Open-air evening birthday stage set on a crimson platform with glowing neon lettering, multicolor balloon arch, and festive character standees.',
    palette: ['#E11D48', '#FBBF24', '#38BDF8'],
  },
  {
    id: 'utkarsh-illuminated-grand-entrance-arch',
    title: 'Illuminated Crimson & Marigold Entrance Arch',
    category: 'Stages & Entrances',
    serviceTag: 'Grand Entrance Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0107_126e0183.jpg',
    imagePositionClass: 'object-[50%_45%]',
    description:
      'Evening grand entrance archway dressed in fresh crimson and yellow blooms, rich velvet drapes, and cascading warm fairy string lights.',
    palette: ['#F59E0B', '#DC2626', '#7F1D1D'],
  },
  {
    id: 'utkarsh-mehendi-umbrella-courtyard',
    title: 'Mehendi Umbrellas & Dreamcatcher Backdrop',
    category: 'Haldi & Mehendi',
    serviceTag: 'Haldi & Mehendi',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0103_ed7d4c32.jpg',
    imagePositionClass: 'object-[50%_58%]',
    description:
      'Custom Marathi Mehendi backdrop combining lush botanical greenery, colorful Rajasthani umbrellas, handcrafted dreamcatchers, and patterned ceremonial seating.',
    palette: ['#16A34A', '#EC4899', '#F59E0B'],
  },
  {
    id: 'utkarsh-daytime-shiva-mandap',
    title: 'Daytime Lawn Shiva-Parvati Mandap Pavilion',
    category: 'Weddings & Mandap',
    serviceTag: 'Mandap Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0095_c8c6654c.jpg',
    imagePositionClass: 'object-[50%_72%]',
    description:
      'Open-lawn ivory silk mandap framed with red and white floral borders, four brass-trimmed ceremonial chairs, and a sacred Shiva-Parvati altar backdrop.',
    palette: ['#F8FAFC', '#DC2626', '#F59E0B'],
  },
  {
    id: 'utkarsh-evening-glow-mandap',
    title: 'Twilight Golden-Lit Lawn Mandap Stage',
    category: 'Weddings & Mandap',
    serviceTag: 'Mandap Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0097_cced91ab.jpg',
    imagePositionClass: 'object-[50%_58%]',
    description:
      'Illuminated evening wedding mandap bathed in warm amber canopy light with rose-and-jasmine wrapped pillars and a crimson carpeted vedi.',
    palette: ['#FBBF24', '#B91C1C', '#FFFBEB'],
  },
  {
    id: 'utkarsh-marigold-peacock-rangoli-mandap',
    title: 'Fresh Marigold Peacock Rangoli & Mandap',
    category: 'Weddings & Mandap',
    serviceTag: 'Flower Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0099_8605ca20.jpg',
    imagePositionClass: 'object-[50%_62%]',
    description:
      'Handcrafted grand peacock rangoli laid from fresh orange, yellow, and maroon flower petals leading into an ivory-and-gold draped wedding mandap.',
    palette: ['#F97316', '#FACC15', '#881337'],
  },
  {
    id: 'utkarsh-krishna-radha-peacock-stage',
    title: 'Ivory & Magenta Krishna-Radha Mandap Hall',
    category: 'Weddings & Mandap',
    serviceTag: 'Flower Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0093_846d71f9.jpg',
    imagePositionClass: 'object-[50%_58%]',
    description:
      'Grand indoor auditorium mandap draped in ivory and magenta silk with a radiant Krishna-Radha centerpiece and vibrant floral peacock floor art.',
    palette: ['#DB2777', '#F97316', '#7E22CE'],
  },
  {
    id: 'utkarsh-one-piano-birthday-closeup',
    title: 'First Birthday Piano & Sequin Throne Stage',
    category: 'Celebrations',
    serviceTag: 'Birthday Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0111_0e355eff.jpg',
    imagePositionClass: 'object-[50%_56%]',
    description:
      'Close-up milestone first birthday stage featuring a white baby grand piano prop, gold sequin shimmer wall, pastel rainbow balloons, and royal throne seating.',
    palette: ['#F59E0B', '#60A5FA', '#F472B6'],
  },
  {
    id: 'utkarsh-pastel-butterfly-birthday-wall',
    title: 'Black-Gold Sequin & Pastel Butterfly Birthday',
    category: 'Celebrations',
    serviceTag: 'Birthday Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0109_ef7a3699.jpg',
    imagePositionClass: 'object-[50%_54%]',
    description:
      'Playful indoor baby birthday backdrop blending custom portrait cutouts, glowing gold Happy Birthday signage, and pastel butterfly balloon garlands.',
    palette: ['#FBBF24', '#A78BFA', '#34D399'],
  },
  {
    id: 'utkarsh-floral-triangle-haldi-lawn',
    title: 'Marigold Triangle Portals & Golden Lotus Haldi',
    category: 'Haldi & Mehendi',
    serviceTag: 'Haldi & Mehendi',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0101_5e621ec5.jpg',
    imagePositionClass: 'object-[50%_62%]',
    description:
      'Outdoor Marathi Haldi setup with geometric marigold floral triangle arches, golden sculpted lotus urli seating, crimson carpet platform, and custom welcome easel.',
    palette: ['#FACC15', '#F97316', '#DC2626'],
  },
  {
    id: 'utkarsh-dohale-jevan-cradle-stage',
    title: 'Traditional Dohale Jevan Cradle & Floral Swing',
    category: 'Celebrations',
    serviceTag: 'Flower Decoration',
    location: 'Nashik, Maharashtra',
    year: 'Real Event · Utkarsh Events',
    imageUrl: '/assets/aistudio/IMG-20261211-WA0105_7606b6bf.jpg',
    imagePositionClass: 'object-[50%_52%]',
    description:
      'Grand indoor Marathi baby shower stage featuring carved jaali arches, a floral crescent moon swing, flower-decked baby cradle, and traditional brass samai.',
    palette: ['#EC4899', '#F59E0B', '#FAF5FF'],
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
