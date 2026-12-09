export type WeddingTrackId = 'shaadi-dusk' | 'mandap-phera' | 'custom';

export interface WeddingTrackPreset {
  id: Exclude<WeddingTrackId, 'custom'>;
  title: string;
  subtitle: string;
  bpm: number;
  chordsMidi: number[][];
  melodyPattern: { midi: number; durationBeats: number; velocity: number }[];
}

export const DEFAULT_WEDDING_VOLUME = 0.18;

export const ROMANTIC_TRACK_PRESETS: WeddingTrackPreset[] = [
  {
    id: 'shaadi-dusk',
    title: 'Shaadi Dusk (Bansuri & Acoustic)',
    subtitle: 'Soft romantic Bollywood-style wedding ballad',
    bpm: 70,
    // Dmaj9 -> Bm7 -> Gmaj7 -> A6 warm Bollywood acoustic progression
    chordsMidi: [
      [50, 57, 61, 64, 66],
      [47, 54, 57, 62, 66],
      [43, 50, 54, 59, 66],
      [45, 52, 57, 61, 64],
    ],
    melodyPattern: [
      { midi: 74, durationBeats: 1.5, velocity: 0.72 },
      { midi: 73, durationBeats: 0.5, velocity: 0.65 },
      { midi: 71, durationBeats: 2.0, velocity: 0.78 },
      { midi: 69, durationBeats: 1.5, velocity: 0.7 },
      { midi: 71, durationBeats: 0.5, velocity: 0.62 },
      { midi: 74, durationBeats: 2.0, velocity: 0.8 },
      { midi: 76, durationBeats: 1.5, velocity: 0.76 },
      { midi: 74, durationBeats: 0.5, velocity: 0.66 },
      { midi: 73, durationBeats: 2.0, velocity: 0.74 },
      { midi: 69, durationBeats: 1.5, velocity: 0.68 },
      { midi: 66, durationBeats: 2.5, velocity: 0.64 },
    ],
  },
  {
    id: 'mandap-phera',
    title: 'Mandap Phera (Santoor & Strings)',
    subtitle: 'Warm Indian ceremonial evening instrumental',
    bpm: 64,
    // Fmaj7 -> Dm9 -> Bbmaj7 -> C6 gentle ceremonial harmony
    chordsMidi: [
      [53, 60, 64, 69, 72],
      [50, 57, 60, 64, 69],
      [46, 53, 57, 62, 65],
      [48, 55, 60, 64, 69],
    ],
    melodyPattern: [
      { midi: 72, durationBeats: 1.5, velocity: 0.72 },
      { midi: 74, durationBeats: 0.5, velocity: 0.68 },
      { midi: 76, durationBeats: 2.0, velocity: 0.78 },
      { midi: 74, durationBeats: 1.0, velocity: 0.7 },
      { midi: 72, durationBeats: 1.0, velocity: 0.68 },
      { midi: 69, durationBeats: 2.0, velocity: 0.74 },
      { midi: 70, durationBeats: 1.5, velocity: 0.72 },
      { midi: 69, durationBeats: 0.5, velocity: 0.64 },
      { midi: 67, durationBeats: 2.0, velocity: 0.75 },
      { midi: 65, durationBeats: 4.0, velocity: 0.65 },
    ],
  },
];

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_WEDDING_VOLUME;
  return Math.min(1, Math.max(0, Number(value.toFixed(2))));
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function createHallImpulseResponse(ctx: AudioContext, durationSec = 2.6, decay = 2.4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * env;
    }
  }
  return impulse;
}

export class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private wetGain: GainNode | null = null;

  private schedulerTimer: number | null = null;
  private isPlaying = false;
  private volume = DEFAULT_WEDDING_VOLUME;
  private presetId: Exclude<WeddingTrackId, 'custom'> = 'shaadi-dusk';
  private customMode = false;

  private customAudioEl: HTMLAudioElement | null = null;
  private customObjectUrl: string | null = null;

  private chordStep = 0;
  private melodyStep = 0;
  private nextChordTime = 0;
  private nextMelodyTime = 0;
  private lastFluteFreq: number | null = null;

  private ensureAudioGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.setValueAtTime(0.62, this.ctx.currentTime);
      this.dryGain.connect(this.masterGain);

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = createHallImpulseResponse(this.ctx);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.setValueAtTime(0.45, this.ctx.currentTime);
      this.reverbNode.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
    }

    return this.ctx;
  }

  private getCurrentPreset(): WeddingTrackPreset {
    return (
      ROMANTIC_TRACK_PRESETS.find((p) => p.id === this.presetId) ?? ROMANTIC_TRACK_PRESETS[0]
    );
  }

  private scheduleSoftStringPad(startTime: number, chordMidi: number[], durationSec: number) {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, startTime);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.11, startTime + durationSec * 0.28);
    env.gain.linearRampToValueAtTime(0.08, startTime + durationSec * 0.75);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.35);

    filter.connect(env);
    env.connect(this.dryGain);
    env.connect(this.reverbNode);

    // Warm root + upper harmony voices
    const chosenNotes = [chordMidi[0], chordMidi[1], chordMidi[2], chordMidi[3]];
    chosenNotes.forEach((midi, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(midi), startTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4.5, startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + durationSec + 0.4);
    });
  }

  private scheduleSantoorArpeggio(startTime: number, chordMidi: number[], barSec: number) {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;

    const harpOrder = [0, 1, 2, 3, 4, 2, 3, 1];
    const stepSec = barSec / harpOrder.length;

    harpOrder.forEach((idx, i) => {
      if (!this.ctx || !this.dryGain || !this.reverbNode) return;
      const noteTime = startTime + i * stepSec;
      const midi = chordMidi[idx % chordMidi.length] + (i % 4 === 3 ? 12 : 0);

      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      osc.type = 'triangle';
      overtone.type = 'sine';
      const freq = midiToFreq(midi);
      osc.frequency.setValueAtTime(freq, noteTime);
      overtone.frequency.setValueAtTime(freq * 2, noteTime);

      const overGain = this.ctx.createGain();
      overGain.gain.setValueAtTime(0.22, noteTime);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1650, noteTime);
      filter.frequency.exponentialRampToValueAtTime(480, noteTime + 1.4);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, noteTime);
      env.gain.linearRampToValueAtTime(0.14, noteTime + 0.018);
      env.gain.exponentialRampToValueAtTime(0.0001, noteTime + 1.75);

      osc.connect(filter);
      overtone.connect(overGain);
      overGain.connect(filter);
      filter.connect(env);
      env.connect(this.dryGain);
      env.connect(this.reverbNode);

      osc.start(noteTime);
      overtone.start(noteTime);
      osc.stop(noteTime + 1.85);
      overtone.stop(noteTime + 1.85);
    });
  }

  private scheduleBansuriPhrase(startTime: number, midi: number, durationSec: number, velocity: number) {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;

    const targetFreq = midiToFreq(midi);
    const startFreq =
      this.lastFluteFreq && Math.abs(this.lastFluteFreq - targetFreq) < targetFreq * 0.45
        ? this.lastFluteFreq
        : targetFreq * 0.96;
    this.lastFluteFreq = targetFreq;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, startTime);
    // Gentle Indian meend slide into pitch
    osc.frequency.exponentialRampToValueAtTime(targetFreq, startTime + Math.min(0.14, durationSec * 0.25));

    // Soft breath harmonic & vibrato
    const vibrato = this.ctx.createOscillator();
    const vibratoDepth = this.ctx.createGain();
    vibrato.frequency.setValueAtTime(5.1, startTime);
    vibratoDepth.gain.setValueAtTime(0.0001, startTime);
    vibratoDepth.gain.linearRampToValueAtTime(5.5, startTime + durationSec * 0.45);
    vibrato.connect(vibratoDepth);
    vibratoDepth.connect(osc.detune);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, startTime);

    const env = this.ctx.createGain();
    const peak = 0.16 * velocity;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + Math.min(0.18, durationSec * 0.22));
    env.gain.linearRampToValueAtTime(peak * 0.8, startTime + durationSec * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.12);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.dryGain);
    env.connect(this.reverbNode);

    osc.start(startTime);
    vibrato.start(startTime);
    osc.stop(startTime + durationSec + 0.16);
    vibrato.stop(startTime + durationSec + 0.16);
  }

  private pumpScheduler = () => {
    if (!this.isPlaying || this.customMode || !this.ctx) return;

    const preset = this.getCurrentPreset();
    const beatSec = 60 / preset.bpm;
    const barSec = beatSec * 4;
    const lookahead = 0.6;
    const now = this.ctx.currentTime;

    while (this.nextChordTime < now + lookahead) {
      const chord = preset.chordsMidi[this.chordStep % preset.chordsMidi.length];
      this.scheduleSoftStringPad(this.nextChordTime, chord, barSec);
      this.scheduleSantoorArpeggio(this.nextChordTime, chord, barSec);
      this.chordStep += 1;
      this.nextChordTime += barSec;
    }

    while (this.nextMelodyTime < now + lookahead) {
      const note = preset.melodyPattern[this.melodyStep % preset.melodyPattern.length];
      const durSec = note.durationBeats * beatSec;
      this.scheduleBansuriPhrase(this.nextMelodyTime, note.midi, durSec, note.velocity);
      this.melodyStep += 1;
      this.nextMelodyTime += durSec;
    }
  };

  async start(): Promise<boolean> {
    if (this.customMode && this.customAudioEl) {
      this.customAudioEl.volume = this.volume;
      try {
        await this.customAudioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        return false;
      }
    }

    const ctx = this.ensureAudioGraph();
    if (!ctx || !this.masterGain) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.6);

    this.nextChordTime = now + 0.06;
    this.nextMelodyTime = now + 0.45;
    this.pumpScheduler();

    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
    }
    this.schedulerTimer = window.setInterval(this.pumpScheduler, 180);
    return true;
  }

  pause() {
    this.isPlaying = false;
    if (this.customAudioEl && !this.customAudioEl.paused) {
      this.customAudioEl.pause();
    }
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  setVolume(nextVolume: number) {
    this.volume = clampVolume(nextVolume);
    if (this.customAudioEl) {
      this.customAudioEl.volume = this.volume;
    }
    if (this.ctx && this.masterGain && this.isPlaying && !this.customMode) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(Math.max(this.volume, 0.0001), now + 0.15);
    }
  }

  setPreset(presetId: Exclude<WeddingTrackId, 'custom'>) {
    this.presetId = presetId;
    this.customMode = false;
    if (this.customAudioEl && !this.customAudioEl.paused) {
      this.customAudioEl.pause();
    }
    this.chordStep = 0;
    this.melodyStep = 0;
    this.lastFluteFreq = null;
    if (this.isPlaying && this.ctx) {
      this.nextChordTime = this.ctx.currentTime + 0.08;
      this.nextMelodyTime = this.ctx.currentTime + 0.4;
      if (this.schedulerTimer === null) {
        this.schedulerTimer = window.setInterval(this.pumpScheduler, 180);
      }
      this.pumpScheduler();
    }
  }

  async loadCustomFile(file: File): Promise<boolean> {
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }

    const url = URL.createObjectURL(file);
    this.customObjectUrl = url;

    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = this.volume;
    this.customAudioEl = audio;
    this.customMode = true;

    // Stop synth loop quietly
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    }

    try {
      await audio.play();
      this.isPlaying = true;
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  dispose() {
    this.pause();
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }
    this.customAudioEl = null;
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.reverbNode = null;
  }
}
