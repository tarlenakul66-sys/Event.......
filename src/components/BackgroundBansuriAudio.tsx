import { useEffect } from 'react';
import { WeddingMusicEngine } from '../audio/weddingMusicEngine';

/**
 * Plays the romantic "Ve Kamleya (Flute)" bamboo flute melody softly in the
 * background with zero visible UI controls. Starts immediately on load when
 * browser autoplay permits, or on the very first user gesture otherwise.
 */
export function BackgroundBansuriAudio() {
  useEffect(() => {
    const engine = new WeddingMusicEngine();
    engine.setPreset('ve-kamleya-flute');

    let started = false;
    let disposed = false;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', tryStart);
      window.removeEventListener('touchstart', tryStart);
      window.removeEventListener('mousedown', tryStart);
      window.removeEventListener('click', tryStart);
      window.removeEventListener('keydown', tryStart);
    };

    const tryStart = async () => {
      if (started || disposed) return;
      const ok = await engine.start();
      if (ok && !disposed) {
        started = true;
        removeUnlockListeners();
      }
    };

    // Attempt immediate autoplay as soon as the website opens
    void tryStart();

    // Fallback instant unlock on first interaction if browser autoplay policy holds AudioContext suspended
    window.addEventListener('pointerdown', tryStart, { passive: true });
    window.addEventListener('touchstart', tryStart, { passive: true });
    window.addEventListener('mousedown', tryStart, { passive: true });
    window.addEventListener('click', tryStart, { passive: true });
    window.addEventListener('keydown', tryStart, { passive: true });

    const handleVisibility = () => {
      if (document.hidden) {
        engine.pause();
      } else if (started) {
        void engine.start();
      } else {
        void tryStart();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      disposed = true;
      removeUnlockListeners();
      document.removeEventListener('visibilitychange', handleVisibility);
      engine.dispose();
    };
  }, []);

  return null;
}
