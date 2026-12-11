import { HeroLightingMood } from '../three/MandapHeroScene';
import { resolveAssetUrl } from '../utils/assets';

interface HeroCanvas3DProps {
  mood: HeroLightingMood;
}

const STAGE_PHOTO_SRC = resolveAssetUrl(
  '/assets/aistudio/file_00000000ec6c8211a624d54e2bd9e52e_0f364264.png'
);

export function HeroCanvas3D({ mood: _mood }: HeroCanvas3DProps) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#1b040e]">
      <img
        src={STAGE_PHOTO_SRC}
        alt="Krishna-Radha traditional floral stage backdrop designed by Utkarsh Events & Management"
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center blur-0 opacity-100 contrast-[1.03] saturate-[1.04]"
      />
    </div>
  );
}
