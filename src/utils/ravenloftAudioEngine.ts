export interface SoundscapeMix {
  master: number; // 0..1
  fire: number; // 0..1
  wind: number; // 0..1
  vistani: number; // 0..1
}

export type SoundscapePresetId = 'tser-pool' | 'vardo-hearth' | 'balinok-wind';

export interface SoundscapePreset {
  id: SoundscapePresetId;
  label: string;
  description: string;
  mix: Omit<SoundscapeMix, 'master'>;
}

export const SOUNDSCAPE_PRESETS: SoundscapePreset[] = [
  {
    id: 'tser-pool',
    label: 'Tser Pool',
    description: 'Campfire embers, misty wind, and distant Vistani strings',
    mix: { fire: 0.65, wind: 0.55, vistani: 0.45 },
  },
  {
    id: 'vardo-hearth',
    label: 'Vardo Hearth',
    description: 'Warm crackling hearth, muffled draft, and haunting minor strings',
    mix: { fire: 0.82, wind: 0.24, vistani: 0.62 },
  },
  {
    id: 'balinok-wind',
    label: 'Balinok Wind',
    description: 'Howling mountain gusts over dying coals and faint strings',
    mix: { fire: 0.28, wind: 0.85, vistani: 0.22 },
  },
];

// D Hungarian / Romani Minor scale frequencies (D, E, F, G#, A, Bb, C#, D)
const VISTANI_SCALE_HZ = [
  293.66, // D4
  329.63, // E4
  349.23, // F4
  415.30, // G#4
  440.00, // A4
  466.16, // Bb4
  554.37, // C#5
  587.33, // D5
];

const VISTANI_PHRASES: number[][] = [
  [0, 2, 3, 4, 3, 2, 0],
  [4, 5, 3, 4, 2, 0],
  [7, 6, 4, 5, 4, 3, 2],
  [0, 4, 3, 2, 1, 0],
  [4, 3, 5, 6, 7, 4],
];

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 5): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.153852;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
    b6 = white * 0.115926;
  }
  return buffer;
}

function createBrownNoiseBuffer(ctx: AudioContext, seconds = 5): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.02 * white) / 1.02;
    data[i] = lastOut * 2.6;
  }
  return buffer;
}

function createWhiteNoiseBuffer(ctx: AudioContext, seconds = 1): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Procedural Web Audio API soundscape engine for Ravenloft ambience.
 * Generates organic crackling fire, distant howling mountain wind, and
 * faint Vistani Hungarian-minor strings without external audio files.
 */
export class RavenloftAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private fireGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private vistaniGain: GainNode | null = null;
  private windShelterFilter: BiquadFilterNode | null = null;
  private vistaniDelayInput: GainNode | null = null;
  private whiteBuffer: AudioBuffer | null = null;

  private isPlaying = false;
  private isInsideVardo = false;
  private mix: SoundscapeMix = {
    master: 0.55,
    fire: 0.65,
    wind: 0.55,
    vistani: 0.45,
  };

  private crackleTimer: number | null = null;
  private musicTimer: number | null = null;
  private phraseIndex = 0;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Master chain with gentle warmth limiter
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    const pinkBuffer = createPinkNoiseBuffer(ctx, 6);
    const brownBuffer = createBrownNoiseBuffer(ctx, 6);
    this.whiteBuffer = createWhiteNoiseBuffer(ctx, 1);

    // =========================================================
    // LAYER 1: CRACKLING FIRE (ember bed + flame hiss + sparks)
    // =========================================================
    const fireGain = ctx.createGain();
    fireGain.gain.setValueAtTime(this.mix.fire * 0.55, ctx.currentTime);
    fireGain.connect(masterGain);
    this.fireGain = fireGain;

    const emberSource = ctx.createBufferSource();
    emberSource.buffer = brownBuffer;
    emberSource.loop = true;

    const emberFilter = ctx.createBiquadFilter();
    emberFilter.type = 'lowpass';
    emberFilter.frequency.setValueAtTime(145, ctx.currentTime);

    const emberModGain = ctx.createGain();
    emberModGain.gain.setValueAtTime(0.45, ctx.currentTime);

    const emberLfo = ctx.createOscillator();
    emberLfo.type = 'sine';
    emberLfo.frequency.setValueAtTime(0.28, ctx.currentTime);
    const emberLfoDepth = ctx.createGain();
    emberLfoDepth.gain.setValueAtTime(0.12, ctx.currentTime);
    emberLfo.connect(emberLfoDepth).connect(emberModGain.gain);
    emberLfo.start();

    emberSource.connect(emberFilter).connect(emberModGain).connect(fireGain);
    emberSource.start();

    const flameSource = ctx.createBufferSource();
    flameSource.buffer = pinkBuffer;
    flameSource.loop = true;

    const flameFilter = ctx.createBiquadFilter();
    flameFilter.type = 'bandpass';
    flameFilter.frequency.setValueAtTime(680, ctx.currentTime);
    flameFilter.Q.setValueAtTime(1.1, ctx.currentTime);

    const flameGain = ctx.createGain();
    flameGain.gain.setValueAtTime(0.14, ctx.currentTime);

    flameSource.connect(flameFilter).connect(flameGain).connect(fireGain);
    flameSource.start();

    // =========================================================
    // LAYER 2: DISTANT HOWLING WIND (dual sweeping gusts + shelter filter)
    // =========================================================
    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(this.mix.wind * 0.45, ctx.currentTime);

    const windShelterFilter = ctx.createBiquadFilter();
    windShelterFilter.type = 'lowpass';
    windShelterFilter.frequency.setValueAtTime(
      this.isInsideVardo ? 680 : 1950,
      ctx.currentTime
    );
    windGain.connect(windShelterFilter).connect(masterGain);
    this.windGain = windGain;
    this.windShelterFilter = windShelterFilter;

    // Gust 1: low moaning wind
    const windSourceA = ctx.createBufferSource();
    windSourceA.buffer = pinkBuffer;
    windSourceA.loop = true;

    const windFilterA = ctx.createBiquadFilter();
    windFilterA.type = 'bandpass';
    windFilterA.frequency.setValueAtTime(340, ctx.currentTime);
    windFilterA.Q.setValueAtTime(5.2, ctx.currentTime);

    const windLfoA = ctx.createOscillator();
    windLfoA.type = 'sine';
    windLfoA.frequency.setValueAtTime(0.075, ctx.currentTime);
    const windLfoDepthA = ctx.createGain();
    windLfoDepthA.gain.setValueAtTime(145, ctx.currentTime);
    windLfoA.connect(windLfoDepthA).connect(windFilterA.frequency);
    windLfoA.start();

    const windAmpA = ctx.createGain();
    windAmpA.gain.setValueAtTime(0.62, ctx.currentTime);

    windSourceA.connect(windFilterA).connect(windAmpA).connect(windGain);
    windSourceA.start();

    // Gust 2: distant higher mountain whistle
    const windSourceB = ctx.createBufferSource();
    windSourceB.buffer = pinkBuffer;
    windSourceB.loop = true;

    const windFilterB = ctx.createBiquadFilter();
    windFilterB.type = 'bandpass';
    windFilterB.frequency.setValueAtTime(640, ctx.currentTime);
    windFilterB.Q.setValueAtTime(7.5, ctx.currentTime);

    const windLfoB = ctx.createOscillator();
    windLfoB.type = 'sine';
    windLfoB.frequency.setValueAtTime(0.052, ctx.currentTime);
    const windLfoDepthB = ctx.createGain();
    windLfoDepthB.gain.setValueAtTime(210, ctx.currentTime);
    windLfoB.connect(windLfoDepthB).connect(windFilterB.frequency);
    windLfoB.start();

    const windAmpB = ctx.createGain();
    windAmpB.gain.setValueAtTime(0.24, ctx.currentTime);

    windSourceB.connect(windFilterB).connect(windAmpB).connect(windGain);
    windSourceB.start();

    // =========================================================
    // LAYER 3: FAINT VISTANI MUSIC (D Hungarian Minor drone + distant strings)
    // =========================================================
    const vistaniGain = ctx.createGain();
    vistaniGain.gain.setValueAtTime(this.mix.vistani * 0.34, ctx.currentTime);
    vistaniGain.connect(masterGain);
    this.vistaniGain = vistaniGain;

    // Atmospheric misty echo bus for distant music
    const delayInput = ctx.createGain();
    delayInput.gain.setValueAtTime(1, ctx.currentTime);
    const delayNode = ctx.createDelay(1.2);
    delayNode.delayTime.setValueAtTime(0.42, ctx.currentTime);
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.36, ctx.currentTime);
    const delayTone = ctx.createBiquadFilter();
    delayTone.type = 'lowpass';
    delayTone.frequency.setValueAtTime(1250, ctx.currentTime);

    delayInput.connect(vistaniGain);
    delayInput.connect(delayNode);
    delayNode.connect(delayTone).connect(delayFeedback).connect(delayNode);
    delayTone.connect(vistaniGain);
    this.vistaniDelayInput = delayInput;

    // Warm soft D2 + A2 bowed drone
    const droneNotes = [73.42, 110.0];
    droneNotes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.setValueAtTime(280, ctx.currentTime);

      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(idx === 0 ? 0.14 : 0.08, ctx.currentTime);

      const breathLfo = ctx.createOscillator();
      breathLfo.type = 'sine';
      breathLfo.frequency.setValueAtTime(idx === 0 ? 0.09 : 0.13, ctx.currentTime);
      const breathDepth = ctx.createGain();
      breathDepth.gain.setValueAtTime(0.03, ctx.currentTime);
      breathLfo.connect(breathDepth).connect(droneGain.gain);
      breathLfo.start();

      osc.connect(droneFilter).connect(droneGain).connect(vistaniGain);
      osc.start();
    });

    return ctx;
  }

  private scheduleCracklePop = () => {
    if (!this.isPlaying || !this.ctx || !this.fireGain || !this.whiteBuffer) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    if (this.mix.fire > 0.02) {
      const burstCount = Math.random() < 0.28 ? 2 : 1;
      for (let i = 0; i < burstCount; i++) {
        const offset = i * (0.025 + Math.random() * 0.045);
        const src = ctx.createBufferSource();
        src.buffer = this.whiteBuffer;

        const isDeepSnap = Math.random() < 0.24;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(
          isDeepSnap ? 480 + Math.random() * 340 : 2100 + Math.random() * 2600,
          now + offset
        );
        filter.Q.setValueAtTime(isDeepSnap ? 2.8 : 4.2, now + offset);

        const popGain = ctx.createGain();
        const peak = isDeepSnap
          ? 0.16 + Math.random() * 0.14
          : 0.08 + Math.random() * 0.14;
        const duration = isDeepSnap
          ? 0.035 + Math.random() * 0.025
          : 0.012 + Math.random() * 0.018;

        popGain.gain.setValueAtTime(0.0001, now + offset);
        popGain.gain.exponentialRampToValueAtTime(peak, now + offset + 0.002);
        popGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + duration);

        src.connect(filter).connect(popGain).connect(this.fireGain);
        src.start(now + offset, Math.random() * 0.7, duration + 0.01);
      }
    }

    const nextDelay = 130 + Math.random() * 680;
    this.crackleTimer = window.setTimeout(this.scheduleCracklePop, nextDelay);
  };

  private scheduleVistaniNote = () => {
    if (!this.isPlaying || !this.ctx || !this.vistaniDelayInput) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const phrase = VISTANI_PHRASES[this.phraseIndex % VISTANI_PHRASES.length];
    const scaleStep = phrase[this.noteIndex % phrase.length];
    const freq = VISTANI_SCALE_HZ[scaleStep] ?? 293.66;

    if (this.mix.vistani > 0.02) {
      const isBowedFiddle = this.noteIndex === 0 || this.noteIndex === phrase.length - 1;

      const osc = ctx.createOscillator();
      osc.type = isBowedFiddle ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Gentle expressive violin vibrato on sustained tones
      if (isBowedFiddle) {
        const vib = ctx.createOscillator();
        vib.type = 'sine';
        vib.frequency.setValueAtTime(5.2, now);
        const vibDepth = ctx.createGain();
        vibDepth.gain.setValueAtTime(3.2, now);
        vib.connect(vibDepth).connect(osc.frequency);
        vib.start(now);
        vib.stop(now + 2.4);
      }

      const toneFilter = ctx.createBiquadFilter();
      toneFilter.type = 'lowpass';
      toneFilter.frequency.setValueAtTime(isBowedFiddle ? 1150 : 1650, now);
      toneFilter.frequency.exponentialRampToValueAtTime(480, now + (isBowedFiddle ? 2.1 : 1.1));

      const noteGain = ctx.createGain();
      const attack = isBowedFiddle ? 0.32 : 0.025;
      const release = isBowedFiddle ? 2.2 : 1.25;
      const peak = isBowedFiddle ? 0.075 : 0.09;

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + attack);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + release);

      osc.connect(toneFilter).connect(noteGain).connect(this.vistaniDelayInput);
      osc.start(now);
      osc.stop(now + release + 0.05);
    }

    this.noteIndex += 1;
    let nextDelay = 620 + Math.random() * 520;
    if (this.noteIndex >= phrase.length) {
      this.noteIndex = 0;
      this.phraseIndex = (this.phraseIndex + 1 + Math.floor(Math.random() * 2)) % VISTANI_PHRASES.length;
      // Generous breath between phrases so music stays faint and atmospheric
      nextDelay = 2400 + Math.random() * 2600;
    }

    this.musicTimer = window.setTimeout(this.scheduleVistaniNote, nextDelay);
  };

  private stopSchedulers() {
    if (this.crackleTimer !== null) {
      window.clearTimeout(this.crackleTimer);
      this.crackleTimer = null;
    }
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public async play(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(this.mix.master, now + 0.55);

    this.stopSchedulers();
    this.scheduleCracklePop();
    this.musicTimer = window.setTimeout(this.scheduleVistaniNote, 650);
    return true;
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopSchedulers();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
  }

  public updateMix(nextMix: SoundscapeMix): void {
    this.mix = nextMix;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    if (this.masterGain && this.isPlaying) {
      this.masterGain.gain.setTargetAtTime(nextMix.master, now, 0.08);
    }
    if (this.fireGain) {
      const interiorWarmth = this.isInsideVardo ? 1.1 : 1.0;
      this.fireGain.gain.setTargetAtTime(nextMix.fire * 0.55 * interiorWarmth, now, 0.12);
    }
    if (this.windGain) {
      this.windGain.gain.setTargetAtTime(nextMix.wind * 0.45, now, 0.12);
    }
    if (this.vistaniGain) {
      this.vistaniGain.gain.setTargetAtTime(nextMix.vistani * 0.34, now, 0.12);
    }
  }

  public setInteriorAcoustics(insideVardo: boolean): void {
    this.isInsideVardo = insideVardo;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.windShelterFilter) {
      // Muffle howling wind slightly behind painted caravan walls when inside
      this.windShelterFilter.frequency.setTargetAtTime(
        insideVardo ? 680 : 1950,
        now,
        0.45
      );
    }
    if (this.fireGain) {
      const interiorWarmth = insideVardo ? 1.1 : 1.0;
      this.fireGain.gain.setTargetAtTime(this.mix.fire * 0.55 * interiorWarmth, now, 0.35);
    }
  }

  public dispose(): void {
    this.stopSchedulers();
    this.isPlaying = false;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.fireGain = null;
    this.windGain = null;
    this.vistaniGain = null;
    this.windShelterFilter = null;
    this.vistaniDelayInput = null;
  }
}
