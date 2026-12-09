import { ServiceItem } from '../data/eventsData';

export function ServiceEmblem({ motif }: { motif: ServiceItem['motif'] }) {
  switch (motif) {
    case 'mandap':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M8 38H40" stroke="url(#g1)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M13 38V20M35 38V20" stroke="url(#g1)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 20C14 11 34 11 39 20" stroke="url(#g1)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 7V12M20 12H28" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="g1" x1="8" y1="10" x2="40" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F97316" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'stage':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <rect x="7" y="30" width="34" height="8" rx="2" stroke="#22D3EE" strokeWidth="2" />
          <path d="M12 30C12 18 36 18 36 30" stroke="#A855F7" strokeWidth="2.2" />
          <circle cx="24" cy="18" r="4" stroke="#FBBF24" strokeWidth="2" />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <circle cx="20" cy="26" r="10" stroke="#38BDF8" strokeWidth="2.2" />
          <circle cx="28" cy="26" r="10" stroke="#EC4899" strokeWidth="2.2" />
          <path d="M24 9L27 14H21L24 9Z" stroke="#FBBF24" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M10 14C16 24 32 24 38 14" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14 28H34L31 37H17L14 28Z" stroke="#EC4899" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="24" cy="21" r="3" fill="#F97316" />
        </svg>
      );
    case 'entrance':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M10 40V22C10 13 38 13 38 22V40" stroke="#A855F7" strokeWidth="2.2" />
          <path d="M16 40V24C16 18 32 18 32 24V40" stroke="#22D3EE" strokeWidth="2" />
          <path d="M22 40V32H26V40" stroke="#FBBF24" strokeWidth="2" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="4" stroke="#FBBF24" strokeWidth="2" />
          <circle cx="24" cy="13" r="5" stroke="#FB7185" strokeWidth="2" />
          <circle cx="34" cy="21" r="5" stroke="#EC4899" strokeWidth="2" />
          <circle cx="30" cy="33" r="5" stroke="#F97316" strokeWidth="2" />
          <circle cx="18" cy="33" r="5" stroke="#A855F7" strokeWidth="2" />
          <circle cx="14" cy="21" r="5" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );
    case 'birthday':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <rect x="10" y="23" width="28" height="14" rx="3" stroke="#EC4899" strokeWidth="2.2" />
          <path d="M10 29C15 26 19 32 24 29C29 26 33 32 38 29" stroke="#F97316" strokeWidth="2" />
          <path d="M24 12V23M18 15V23M30 15V23" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'management':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <polygon points="24,8 39,17 39,31 24,40 9,31 9,17" stroke="#22D3EE" strokeWidth="2.2" />
          <polygon points="24,16 32,21 32,27 24,32 16,27 16,21" stroke="#A855F7" strokeWidth="2" />
        </svg>
      );
    case 'wedding':
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M24 9L38 24L24 39L10 24L24 9Z" stroke="#EC4899" strokeWidth="2.2" />
          <circle cx="24" cy="24" r="6" stroke="#22D3EE" strokeWidth="2" />
        </svg>
      );
  }
}
