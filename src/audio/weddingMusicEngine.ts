export type WeddingTrackId =
  | 've-kamleya-flute'
  | 'krish-bansuri-silent'
  | 'shaadi-dusk'
  | 'mandap-phera';

export interface MelodyNote {
  midi: number | null;
  durationBeats: number;
  velocity: number;
}

export interface WeddingTrackPreset {
  id: WeddingTrackId;
  title: string;
  subtitle: string;
  bpm: number;
  ambientOnly?: boolean;
  chordsMidi: number[][];
  melodyPattern: MelodyNote[];
}

export const DEFAULT_WEDDING_VOLUME = 0.16;

export const ROMANTIC_TRACK_PRESETS: WeddingTrackPreset[] = [
  {
    id: 've-kamleya-flute',
    title: 'Ve Kamleya (Flute)',
    subtitle: 'Soft romantic bansuri flute rendition in F Major',
    bpm: 78,
    ambientOnly: true,
    // Warm romantic Fmaj7 -> Dm9 -> Bbmaj7 -> C6 progression
    chordsMidi: [
      [53, 60, 64, 69],
      [50, 57, 60, 64],
      [46, 53, 57, 62],
      [48, 55, 60, 64],
    ],
    // Tender bansuri phrase inspired by Ve Kamleya flute cover with gentle pauses
    melodyPattern: [
      { midi: 72, durationBeats: 0.75, velocity: 0.72 },
      { midi: 69, durationBeats: 0.75, velocity: 0.76 },
      { midi: 70, durationBeats: 0.5, velocity: 0.72 },
      { midi: 69, durationBeats: 0.75, velocity: 0.74 },
      { midi: 67, durationBeats: 1.25, velocity: 0.7 },
      { midi: null, durationBeats: 0.5, velocity: 0 },

      { midi: 72, durationBeats: 0.75, velocity: 0.74 },
      { midi: 69, durationBeats: 0.75, velocity: 0.78 },
      { midi: 70, durationBeats: 0.5, velocity: 0.72 },
      { midi: 69, durationBeats: 0.75, velocity: 0.74 },
      { midi: 67, durationBeats: 1.25, velocity: 0.7 },
      { midi: null, durationBeats: 0.5, velocity: 0 },

      { midi: 69, durationBeats: 0.75, velocity: 0.74 },
      { midi: 67, durationBeats: 0.5, velocity: 0.68 },
      { midi: 65, durationBeats: 0.75, velocity: 0.72 },
      { midi: 67, durationBeats: 0.5, velocity: 0.7 },
      { midi: 69, durationBeats: 0.75, velocity: 0.76 },
      { midi: 70, durationBeats: 0.75, velocity: 0.78 },
      { midi: 69, durationBeats: 0.5, velocity: 0.72 },
      { midi: 67, durationBeats: 0.75, velocity: 0.68 },
      { midi: 65, durationBeats: 2.25, velocity: 0.74 },
      { midi: null, durationBeats: 0.75, velocity: 0 },

      { midi: 72, durationBeats: 0.75, velocity: 0.72 },
      { midi: 74, durationBeats: 0.75, velocity: 0.78 },
      { midi: 76, durationBeats: 0.75, velocity: 0.8 },
      { midi: 77, durationBeats: 1.75, velocity: 0.84 },
      { midi: 76, durationBeats: 0.75, velocity: 0.76 },
      { midi: 74, durationBeats: 0.75, velocity: 0.74 },
      { midi: 72, durationBeats: 1.75, velocity: 0.76 },
      { midi: null, durationBeats: 0.5, velocity: 0 },

      { midi: 69, durationBeats: 0.75, velocity: 0.72 },
      { midi: 70, durationBeats: 0.75, velocity: 0.76 },
      { midi: 72, durationBeats: 1.0, velocity: 0.8 },
      { midi: 74, durationBeats: 1.0, velocity: 0.82 },
      { midi: 72, durationBeats: 0.75, velocity: 0.76 },
      { midi: 70, durationBeats: 0.75, velocity: 0.72 },
      { midi: 69, durationBeats: 1.0, velocity: 0.72 },
      { midi: 67, durationBeats: 1.0, velocity: 0.68 },
      { midi: 65, durationBeats: 2.5, velocity: 0.7 },
      { midi: null, durationBeats: 1.0, velocity: 0 },
    ],
  },
  {
    id: 'krish-bansuri-silent',
    title: 'Krish Bansuri (Silent)',
    subtitle: 'Serene devotional Krishna bamboo flute in Raga Bhupali',
    bpm: 56,
    ambientOnly: true,
    // Gentle D-A-D tanpura/pad drone chords (Bhupali: Sa Re Ga Pa Dha)
    chordsMidi: [
      [50, 57, 62, 66],
      [50, 57, 62, 69],
      [47, 54, 59, 62],
      [45, 52, 57, 62],
    ],
    // Expressive soulful Krish Bansuri (Silent) melody with breathing pauses
    melodyPattern: [
      { midi: 69, durationBeats: 1.0, velocity: 0.62 },
      { midi: 71, durationBeats: 1.0, velocity: 0.68 },
      { midi: 74, durationBeats: 2.5, velocity: 0.82 },
      { midi: null, durationBeats: 0.5, velocity: 0 },
      { midi: 76, durationBeats: 1.0, velocity: 0.72 },
      { midi: 78, durationBeats: 1.5, velocity: 0.8 },
      { midi: 76, durationBeats: 0.75, velocity: 0.7 },
      { midi: 74, durationBeats: 2.25, velocity: 0.76 },
      { midi: null, durationBeats: 1.0, velocity: 0 },

      { midi: 74, durationBeats: 0.75, velocity: 0.68 },
      { midi: 76, durationBeats: 0.75, velocity: 0.74 },
      { midi: 78, durationBeats: 1.5, velocity: 0.8 },
      { midi: 81, durationBeats: 2.75, velocity: 0.84 },
      { midi: 78, durationBeats: 0.75, velocity: 0.72 },
      { midi: 76, durationBeats: 1.0, velocity: 0.68 },
      { midi: 74, durationBeats: 2.5, velocity: 0.74 },
      { midi: null, durationBeats: 1.0, velocity: 0 },

      { midi: 71, durationBeats: 1.0, velocity: 0.68 },
      { midi: 74, durationBeats: 1.25, velocity: 0.75 },
      { midi: 76, durationBeats: 1.25, velocity: 0.76 },
      { midi: 74, durationBeats: 1.5, velocity: 0.7 },
      { midi: 71, durationBeats: 1.0, velocity: 0.65 },
      { midi: 69, durationBeats: 3.0, velocity: 0.62 },
      { midi: null, durationBeats: 1.5, velocity: 0 },
    ],
  },
  {
    id: 'shaadi-dusk',
    title: 'Shaadi Dusk (Bansuri & Acoustic)',
    subtitle: 'Soft romantic Bollywood-style wedding ballad',
    bpm: 70,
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

function createHallImpulseResponse(ctx: AudioContext, durationSec = 2.8, decay = 2.5): AudioBuffer {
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

function createBreathNoiseBuffer(ctx: AudioContext, durationSec = 2.0): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buf = ctx.createBuffer(1, length, sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

export class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private wetGain: GainNode | null = null;
  private breathBuffer: AudioBuffer | null = null;

  private schedulerTimer: number | null = null;
  private isPlaying = false;
  private volume = DEFAULT_WEDDING_VOLUME;
  private presetId: WeddingTrackId = 've-kamleya-flute';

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
      this.dryGain.gain.setValueAtTime(0.58, this.ctx.currentTime);
      this.dryGain.connect(this.masterGain);

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = createHallImpulseResponse(this.ctx);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.setValueAtTime(0.48, this.ctx.currentTime);
      this.reverbNode.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);

      this.breathBuffer = createBreathNoiseBuffer(this.ctx);
    }

    return this.ctx;
  }

  private getCurrentPreset(): WeddingTrackPreset {
    return (
      ROMANTIC_TRACK_PRESETS.find((p) => p.id === this.presetId) ?? ROMANTIC_TRACK_PRESETS[0]
    );
  }

  private scheduleSoftStringPad(
    startTime: number,
    chordMidi: number[],
    durationSec: number,
    ambientOnly = false
  ) {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(ambientOnly ? 440 : 620, startTime);

    const peakGain = ambientOnly ? 0.065 : 0.11;
    const sustainGain = ambientOnly ? 0.05 : 0.08;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + durationSec * 0.3);
    env.gain.linearRampToValueAtTime(sustainGain, startTime + durationSec * 0.78);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.45);

    filter.connect(env);
    env.connect(this.dryGain);
    env.connect(this.reverbNode);

    const chosenNotes = [chordMidi[0], chordMidi[1], chordMidi[2], chordMidi[3]];
    chosenNotes.forEach((midi, idx) => {
      if (!this.ctx || midi === undefined) return;
      const osc = this.ctx.createOscillator();
      osc.type = ambientOnly || idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(midi), startTime);
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + durationSec + 0.5);
    });
  }

  private scheduleBansuriPhrase(
    startTime: number,
    midi: number | null,
    durationSec: number,
    velocity: number
  ) {
    if (midi === null) {
      this.lastFluteFreq = null;
      return;
    }
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;

    const targetFreq = midiToFreq(midi);
    const startFreq =
      this.lastFluteFreq && Math.abs(this.lastFluteFreq - targetFreq) < targetFreq * 0.45
        ? this.lastFluteFreq
        : targetFreq * 0.965;
    this.lastFluteFreq = targetFreq;

    // Primary warm bamboo flute sine + delicate 2nd harmonic
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(
      targetFreq,
      startTime + Math.min(0.16, durationSec * 0.24)
    );

    const harmonic = this.ctx.createOscillator();
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(startFreq * 2, startTime);
    harmonic.frequency.exponentialRampToValueAtTime(
      targetFreq * 2,
      startTime + Math.min(0.16, durationSec * 0.24)
    );
    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.055, startTime);

    // Gentle breath vibrato entering organically on sustained notes
    const vibrato = this.ctx.createOscillator();
    const vibratoDepth = this.ctx.createGain();
    vibrato.frequency.setValueAtTime(5.1, startTime);
    vibratoDepth.gain.setValueAtTime(0.0001, startTime);
    vibratoDepth.gain.linearRampToValueAtTime(7.2, startTime + durationSec * 0.48);
    vibrato.connect(vibratoDepth);
    vibratoDepth.connect(osc.detune);
    vibratoDepth.connect(harmonic.detune);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1420, startTime);

    const env = this.ctx.createGain();
    const peak = 0.17 * velocity;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + Math.min(0.22, durationSec * 0.25));
    env.gain.linearRampToValueAtTime(peak * 0.78, startTime + durationSec * 0.74);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.18);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(this.dryGain);
    env.connect(this.reverbNode);

    // Subtle airy bamboo flute breath layer
    if (this.breathBuffer) {
      const breathSrc = this.ctx.createBufferSource();
      breathSrc.buffer = this.breathBuffer;
      breathSrc.loop = true;

      const breathFilter = this.ctx.createBiquadFilter();
      breathFilter.type = 'bandpass';
      breathFilter.frequency.setValueAtTime(targetFreq * 1.5, startTime);
      breathFilter.Q.setValueAtTime(4.2, startTime);

      const breathGain = this.ctx.createGain();
      breathGain.gain.setValueAtTime(0.0001, startTime);
      breathGain.gain.linearRampToValueAtTime(0.022 * velocity, startTime + 0.12);
      breathGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.08);

      breathSrc.connect(breathFilter);
      breathFilter.connect(breathGain);
      breathGain.connect(this.reverbNode);

      breathSrc.start(startTime);
      breathSrc.stop(startTime + durationSec + 0.14);
    }

    osc.start(startTime);
    harmonic.start(startTime);
    vibrato.start(startTime);
    osc.stop(startTime + durationSec + 0.22);
    harmonic.stop(startTime + durationSec + 0.22);
    vibrato.stop(startTime + durationSec + 0.22);
  }

  private pumpScheduler = () => {
    if (!this.isPlaying || !this.ctx) return;

    const preset = this.getCurrentPreset();
    const beatSec = 60 / preset.bpm;
    const barSec = beatSec * 4;
    const lookahead = 0.75;
    const now = this.ctx.currentTime;

    while (this.nextChordTime < now + lookahead) {
      const chord = preset.chordsMidi[this.chordStep % preset.chordsMidi.length];
      this.scheduleSoftStringPad(this.nextChordTime, chord, barSec, Boolean(preset.ambientOnly));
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
    const ctx = this.ensureAudioGraph();
    if (!ctx || !this.masterGain) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    if (ctx.state !== 'running') {
      return false;
    }

    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.8);

    this.nextChordTime = now + 0.05;
    this.nextMelodyTime = now + 0.35;
    this.pumpScheduler();

    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
    }
    this.schedulerTimer = window.setInterval(this.pumpScheduler, 180);
    return true;
  }

  pause() {
    this.isPlaying = false;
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
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(Math.max(this.volume, 0.0001), now + 0.15);
    }
  }

  setPreset(presetId: WeddingTrackId) {
    this.presetId = presetId;
    this.chordStep = 0;
    this.melodyStep = 0;
    this.lastFluteFreq = null;
  }

  dispose() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.reverbNode = null;
    this.breathBuffer = null;
  }
}
