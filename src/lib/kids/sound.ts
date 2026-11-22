import { cancelSpeech } from "@/lib/kids/speech";

/**
 * Procedural Web Audio sound synthesis engine for cosmic warp transitions.
 *
 * Implements:
 * - 0 KB static audio file downloads (uses Web Audio API exclusively).
 * - Dual-oscillator pitch ramp (warp charge/discharge).
 * - Looping Brownian/white noise buffer with resonant bandpass filter sweep (thruster rumble / hypersonic whoosh).
 * - Smooth exponential ramp-down on cancellation to prevent speaker clicks/pops.
 * - AudioContext lazy instantiation and gesture-based resumption.
 * - Speech cancellation via cancelSpeech() per D-04 / WARP-02.
 */

let audioCtx: AudioContext | null = null;

/**
 * Resets the cached AudioContext singleton (for test isolation or re-initialization).
 */
export function resetAudioContext(): void {
  audioCtx = null;
}

/**
 * Sets an explicit AudioContext instance (useful for testing or external injection).
 */
export function setAudioContext(ctx: AudioContext | null): void {
  audioCtx = ctx;
}

/**
 * Returns a lazily instantiated singleton AudioContext.
 * Handles SSR safety and vendor prefixes (webkitAudioContext).
 */
export function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }

  if (!audioCtx) {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    } catch {
      // AudioContext creation blocked or unsupported
      return null;
    }
  }

  return audioCtx;
}

/**
 * Synchronously or asynchronously resumes suspended AudioContext on user interaction gesture.
 */
export async function resumeAudioContext(): Promise<void> {
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      // Ignored if browser blocks resume
    }
  }
}

/**
 * Legacy/convenience alias for resumeAudioContext().
 */
export function unlockAudio(): void {
  void resumeAudioContext();
}

/**
 * Generates an AudioBuffer containing Brownian/integrated white noise for thruster rumble.
 */
export function createNoiseBuffer(
  ctx: AudioContext,
  duration: number = 2
): AudioBuffer {
  const sampleRate = ctx.sampleRate || 44100;
  const bufferSize = Math.max(1, Math.floor(sampleRate * duration));
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Brownian integration for warm low-frequency thrust roar
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5; // Gain compensation
    }
  }

  return buffer;
}

export interface WarpSoundOptions {
  direction?: "departure" | "arrival";
  duration?: number;
  onStop?: () => void;
}

/**
 * Synthesizes procedural warp sound.
 *
 * Direction parameters:
 * - 'departure': Dual osc ramp [55Hz -> 880Hz, 110Hz -> 1760Hz], bandpass filter [120Hz -> 2400Hz]
 * - 'arrival': Dual osc ramp [880Hz -> 55Hz, 1760Hz -> 110Hz], bandpass filter [2400Hz -> 120Hz]
 *
 * Returns a cancellation cleanup function that smoothly ramps gain to near-zero in 50ms.
 */
export function playWarpSound(options: WarpSoundOptions = {}): () => void {
  const { direction = "departure", duration = 1.8, onStop } = options;

  const ctx = getAudioContext();
  if (!ctx) {
    onStop?.();
    return () => {};
  }

  try {
    // Resume context if suspended
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.connect(ctx.destination);

    // Master volume envelope: smooth attack to peak 0.3, sustain, exponential decay
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.3, now + 0.2);
    const sustainEnd = Math.max(now + 0.2, now + duration - 0.3);
    masterGain.gain.setValueAtTime(0.3, sustainEnd);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // 1. Dual-oscillator pitch ramp (warp charge/hyperspace harmonics)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc2.type = "triangle";

    const [startFreq1, endFreq1] =
      direction === "departure" ? [55, 880] : [880, 55];
    const [startFreq2, endFreq2] =
      direction === "departure" ? [110, 1760] : [1760, 110];

    osc1.frequency.setValueAtTime(startFreq1, now);
    osc1.frequency.exponentialRampToValueAtTime(endFreq1, now + duration * 0.85);

    osc2.frequency.setValueAtTime(startFreq2, now);
    osc2.frequency.exponentialRampToValueAtTime(endFreq2, now + duration * 0.85);

    osc1.connect(masterGain);
    osc2.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);

    // 2. Resonant bandpass filtered noise sweep (thruster roar & whoosh)
    const noiseBuffer = createNoiseBuffer(ctx, duration);
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime ? filter.Q.setValueAtTime(3.0, now) : (filter.Q.value = 3.0);

    const [startCutoff, endCutoff] =
      direction === "departure" ? [120, 2400] : [2400, 120];

    filter.frequency.setValueAtTime(startCutoff, now);
    filter.frequency.exponentialRampToValueAtTime(endCutoff, now + duration * 0.9);

    noiseSource.connect(filter);
    filter.connect(masterGain);

    noiseSource.start(now);
    noiseSource.stop(now + duration);

    let stopped = false;

    // Return soft cancellation cleanup function
    return () => {
      if (stopped) return;
      stopped = true;

      try {
        const stopNow = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(stopNow);
        masterGain.gain.setValueAtTime(masterGain.gain.value, stopNow);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, stopNow + 0.05);

        setTimeout(() => {
          try {
            osc1.stop();
            osc2.stop();
            noiseSource.stop();
            osc1.disconnect();
            osc2.disconnect();
            noiseSource.disconnect();
            filter.disconnect();
            masterGain.disconnect();
          } catch {
            // Node might already be stopped
          }
          onStop?.();
        }, 60);
      } catch {
        onStop?.();
      }
    };
  } catch {
    onStop?.();
    return () => {};
  }
}

/**
 * Plays warp audio while automatically canceling any active speech synthesis (per D-04).
 * Returns soft cancellation cleanup function.
 */
export function triggerWarpAudio(options: WarpSoundOptions = {}): () => void {
  try {
    cancelSpeech();
  } catch {
    // Graceful fallback if speech is unavailable
  }

  return playWarpSound(options);
}
