import { HeroLightingMood } from '../three/MandapHeroScene';
import { resolveAssetUrl } from '../utils/assets';

interface HeroCanvas3DProps {
  mood: HeroLightingMood;
  scrollProgress?: number;
  tilt?: { x: number; y: number };
}

const STAGE_PHOTO_SRC = resolveAssetUrl(
  '/assets/aistudio/file_00000000ec6c8211a624d54e2bd9e52e_0f364264.png'
);

const DEPTH_MOTES = [
  { left: '7%', top: '24%', size: 6, speed: 1.5, color: 'bg-amber-300/75' },
  { left: '12%', top: '72%', size: 8, speed: 1.8, color: 'bg-rose-300/70' },
  { left: '18%', top: '42%', size: 5, speed: 1.35, color: 'bg-yellow-200/75' },
  { left: '84%', top: '22%', size: 7, speed: 1.65, color: 'bg-amber-300/75' },
  { left: '91%', top: '54%', size: 9, speed: 1.9, color: 'bg-pink-300/70' },
  { left: '87%', top: '78%', size: 6, speed: 1.45, color: 'bg-yellow-200/75' },
];

export function HeroCanvas3D({
  mood: _mood,
  scrollProgress = 0,
  tilt = { x: 0, y: 0 },
}: HeroCanvas3DProps) {
  // Smooth 3D dolly zoom centered directly on Mother Yashoda & Bal Krishna
  const stageScale = 1 + scrollProgress * 0.68;
  const rotateX = tilt.y * 2.4 - scrollProgress * 2.2;
  const rotateY = tilt.x * 2.8;

  return (
    <div
      data-testid="hero-3d-canvas-container"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#1e0612] perspective-1200"
    >
      {/* Crisp, unblurred 3D spatial stage focused on Mother & Bal Krishna */}
      <div
        className="preserve-3d absolute inset-0 will-change-transform"
        style={{
          transformOrigin: '50% 39%',
          transform: `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${stageScale.toFixed(4)})`,
        }}
      >
        <img
          src={STAGE_PHOTO_SRC}
          alt="Krishna-Radha traditional floral stage backdrop designed by Utkarsh Events & Management"
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_46%] blur-0 opacity-100 brightness-[1.04] contrast-[1.03] saturate-[1.05]"
        />
      </div>

      {/* Subtle warm golden aura centered behind Mother & Child as you scroll closer (never darkens) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-150"
        style={{
          opacity: Math.min(0.42, scrollProgress * 0.45),
          background:
            'radial-gradient(circle at 50% 44%, rgba(253, 224, 71, 0.16) 0%, rgba(251, 113, 133, 0.08) 38%, transparent 72%)',
        }}
      />

      {/* Peripheral 3D depth parallax light motes (strictly on left/right outer edges, never over center) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {DEPTH_MOTES.map((mote, idx) => {
          const offsetX = tilt.x * 18 * mote.speed + (idx < 3 ? -1 : 1) * scrollProgress * 44;
          const offsetY = tilt.y * 14 * mote.speed - scrollProgress * 26 * mote.speed;
          const moteScale = 1 + scrollProgress * 0.75 * mote.speed;
          return (
            <span
              key={idx}
              className={`absolute rounded-full ${mote.color} shadow-[0_0_12px_rgba(253,224,71,0.65)]`}
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                transform: `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0) scale(${moteScale.toFixed(2)})`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
