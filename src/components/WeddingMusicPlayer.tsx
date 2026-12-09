import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play, SlidersHorizontal, Upload, Volume2, VolumeX, X } from 'lucide-react';
import {
  DEFAULT_WEDDING_VOLUME,
  ROMANTIC_TRACK_PRESETS,
  WeddingMusicEngine,
  WeddingTrackId,
} from '../audio/weddingMusicEngine';

export function WeddingMusicPlayer() {
  const engineRef = useRef<WeddingMusicEngine | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const autoStartedRef = useRef(false);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_WEDDING_VOLUME);
  const [activeTrack, setActiveTrack] = useState<WeddingTrackId>('shaadi-dusk');
  const [customTrackName, setCustomTrackName] = useState<string>('');
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const engine = new WeddingMusicEngine();
    engineRef.current = engine;

    const unlockAndPlay = async () => {
      if (autoStartedRef.current || userPausedRef.current) return;
      autoStartedRef.current = true;
      const started = await engine.start();
      if (started) {
        setIsPlaying(true);
      } else {
        autoStartedRef.current = false;
      }
    };

    // Start smoothly at low volume on visitor's very first tap, click, or keypress
    window.addEventListener('pointerdown', unlockAndPlay, { passive: true });
    window.addEventListener('keydown', unlockAndPlay, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAndPlay);
      window.removeEventListener('keydown', unlockAndPlay);
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleTogglePlay = async () => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      userPausedRef.current = true;
      engine.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      autoStartedRef.current = true;
      const started = await engine.start();
      setIsPlaying(started);
    }
  };

  const handleVolumeChange = (nextVal: number) => {
    setVolume(nextVal);
    engineRef.current?.setVolume(nextVal);
  };

  const handleSelectPreset = async (id: Exclude<WeddingTrackId, 'custom'>) => {
    const engine = engineRef.current;
    if (!engine) return;
    setActiveTrack(id);
    engine.setPreset(id);
    if (!isPlaying) {
      userPausedRef.current = false;
      autoStartedRef.current = true;
      const ok = await engine.start();
      setIsPlaying(ok);
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !engineRef.current) return;
    setCustomTrackName(file.name.replace(/\.[^/.]+$/, ''));
    setActiveTrack('custom');
    userPausedRef.current = false;
    autoStartedRef.current = true;
    const ok = await engineRef.current.loadCustomFile(file);
    setIsPlaying(ok);
  };

  const activeTitle =
    activeTrack === 'custom' && customTrackName
      ? customTrackName
      : ROMANTIC_TRACK_PRESETS.find((p) => p.id === activeTrack)?.title ??
        ROMANTIC_TRACK_PRESETS[0].title;

  return (
    <div
      aria-label="Romantic wedding background music"
      className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5"
    >
      {/* Expanded compact music drawer */}
      {panelOpen && (
        <div
          id="wedding-music-drawer"
          className="w-[min(310px,calc(100vw-2.5rem))] rounded-2xl border border-amber-200/25 bg-[#1a060e]/95 p-4 text-amber-50 shadow-2xl"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                Wedding Soundscape
              </p>
              <p className="truncate text-xs font-medium text-amber-100/90">{activeTitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Close music settings"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-200/15 bg-amber-50/5 text-amber-100 hover:bg-amber-50/15 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Track Preset Options */}
          <div className="mb-3 space-y-1.5">
            {ROMANTIC_TRACK_PRESETS.map((preset) => {
              const selected = activeTrack === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    selected
                      ? 'bg-gradient-to-r from-amber-500/25 to-rose-600/25 border border-amber-400/50 text-amber-50 font-semibold'
                      : 'border border-transparent bg-amber-50/5 text-amber-100/80 hover:bg-amber-50/10'
                  }`}
                >
                  <span className="truncate pr-2">{preset.title}</span>
                  <span className="shrink-0 text-[10px] text-amber-300">
                    {selected ? 'Active' : 'Select'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Low Volume Slider */}
          <div className="mb-3 flex items-center gap-2.5 rounded-xl border border-amber-200/15 bg-[#12040a]/80 px-3 py-2">
            <button
              type="button"
              onClick={() => handleVolumeChange(volume > 0 ? 0 : DEFAULT_WEDDING_VOLUME)}
              aria-label={volume === 0 ? 'Unmute background music' : 'Mute background music'}
              className="text-amber-300 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={0.6}
              step={0.02}
              value={volume}
              aria-label="Wedding music volume"
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-amber-400"
            />
            <span className="w-8 shrink-0 text-right text-[11px] font-medium text-amber-200/80 tabular-nums">
              {Math.round((volume / 0.6) * 100)}%
            </span>
          </div>

          {/* Optional Custom Local Bollywood Song Picker */}
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Choose custom Hindi or Bollywood MP3 track"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200/20 bg-amber-50/5 px-3 py-2 text-xs font-semibold text-amber-100 transition-colors hover:border-amber-400/50 hover:bg-amber-50/10 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <Upload className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>
              {activeTrack === 'custom' && customTrackName
                ? 'Change Local MP3 Song'
                : 'Play Your Bollywood MP3'}
            </span>
          </button>
        </div>
      )}

      {/* Compact Non-Intrusive Bottom-Left Floating Controls */}
      <div className="flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-[#1a060e]/95 p-1 shadow-xl">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause romantic wedding music' : 'Play romantic wedding music'}
          aria-pressed={isPlaying}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-amber-500/20 to-rose-600/25 px-3.5 text-xs font-semibold text-amber-100 transition-colors hover:from-amber-500/35 hover:to-rose-600/35 focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          )}
          <span className="hidden sm:inline whitespace-nowrap">
            {isPlaying ? 'Romantic Music · On' : 'Wedding Music'}
          </span>
          <Music2 className="h-3.5 w-3.5 text-amber-300 sm:hidden" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setPanelOpen((prev) => !prev)}
          aria-expanded={panelOpen}
          aria-controls="wedding-music-drawer"
          aria-label="Open wedding music track and volume controls"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-amber-200/80 transition-colors hover:bg-amber-50/10 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
