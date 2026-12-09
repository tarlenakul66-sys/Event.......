import { useEffect, useRef, useState } from 'react';
import { HeroLightingMood, MandapSceneController, mountMandapHeroScene } from '../three/MandapHeroScene';
import { resolveAssetUrl } from '../utils/assets';

interface HeroCanvas3DProps {
  mood: HeroLightingMood;
}

const STAGE_PHOTO_SRC = resolveAssetUrl(
  '/assets/aistudio/360_F_1197645570_Zzb5o1mI6XKuBN4EekCV0bwgC2ryzgcE_070f9e10.jpg'
);

export function HeroCanvas3D({ mood }: HeroCanvas3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<MandapSceneController | null>(null);
  const [contextFailed, setContextFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
      const controller = mountMandapHeroScene(container, {
        initialMood: mood,
        reducedMotion: prefersReducedMotion,
        onContextLost: () => setContextFailed(true),
        onContextRestored: () => setContextFailed(false),
      });
      controllerRef.current = controller;

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        controller.setPointer(nx, ny);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        controller.dispose();
        controllerRef.current = null;
      };
    } catch {
      setContextFailed(true);
    }
  }, []);

  useEffect(() => {
    controllerRef.current?.setMood(mood);
  }, [mood]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#16050b]">
      {/* Underlying CSS zoom-out poster so first paint and non-WebGL browsers show smooth zoom-out motion */}
      <img
        src={STAGE_PHOTO_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="animate-hero-zoom-out pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-90"
      />
      <div
        ref={mountRef}
        data-testid="hero-3d-canvas-container"
        aria-hidden="true"
        className={`relative h-full w-full transition-opacity duration-500 ${
          contextFailed ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
