import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Mock @/lib/kids/speech before importing sound
vi.mock("@/lib/kids/speech", () => ({
  cancelSpeech: vi.fn(),
}));

import { cancelSpeech } from "@/lib/kids/speech";
import {
  getAudioContext,
  resumeAudioContext,
  unlockAudio,
  createNoiseBuffer,
  playWarpSound,
  triggerWarpAudio,
  resetAudioContext,
  setAudioContext,
} from "@/lib/kids/sound";

describe("Procedural Web Audio Engine (sound.ts)", () => {
  let mockAudioContextInstance: any;
  let mockGainNode: any;
  let mockOscillatorNodes: any[];
  let mockBiquadFilterNode: any;
  let mockBufferSourceNode: any;
  let mockAudioBuffer: any;

  beforeEach(() => {
    vi.clearAllMocks();
    mockOscillatorNodes = [];
    resetAudioContext();

    mockGainNode = {
      connect: vi.fn(),
      disconnect: vi.fn(),
      gain: {
        value: 1,
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
        cancelScheduledValues: vi.fn(),
      },
    };

    mockBiquadFilterNode = {
      connect: vi.fn(),
      disconnect: vi.fn(),
      type: "lowpass",
      Q: {
        value: 1,
        setValueAtTime: vi.fn(),
      },
      frequency: {
        value: 350,
        setValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
    };

    mockBufferSourceNode = {
      connect: vi.fn(),
      disconnect: vi.fn(),
      buffer: null,
      start: vi.fn(),
      stop: vi.fn(),
    };

    mockAudioBuffer = {
      sampleRate: 44100,
      length: 88200,
      duration: 2,
      numberOfChannels: 2,
      getChannelData: vi.fn().mockReturnValue(new Float32Array(88200)),
    };

    mockAudioContextInstance = {
      state: "running",
      sampleRate: 44100,
      currentTime: 10.5,
      destination: {},
      resume: vi.fn().mockResolvedValue(undefined),
      createGain: vi.fn(() => mockGainNode),
      createOscillator: vi.fn(() => {
        const osc = {
          type: "sine",
          connect: vi.fn(),
          disconnect: vi.fn(),
          frequency: {
            value: 440,
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
          },
          start: vi.fn(),
          stop: vi.fn(),
        };
        mockOscillatorNodes.push(osc);
        return osc;
      }),
      createBiquadFilter: vi.fn(() => mockBiquadFilterNode),
      createBufferSource: vi.fn(() => mockBufferSourceNode),
      createBuffer: vi.fn(() => mockAudioBuffer),
    };

    // Attach to global window
    (global as any).window = (global as any).window || {};
    (global as any).window.AudioContext = vi.fn(() => mockAudioContextInstance);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("AudioContext Lifecycle", () => {
    it("returns singleton AudioContext in browser environment", () => {
      const ctx1 = getAudioContext();
      const ctx2 = getAudioContext();
      expect(ctx1).toBeDefined();
      expect(ctx1).toBe(ctx2);
    });

    it("resumes context when suspended via resumeAudioContext() and unlockAudio()", async () => {
      const ctx = getAudioContext();
      expect(ctx).toBeDefined();
      if (ctx) {
        Object.defineProperty(ctx, "state", {
          value: "suspended",
          configurable: true,
          writable: true,
        });
      }

      await resumeAudioContext();
      expect(mockAudioContextInstance.resume).toHaveBeenCalled();

      unlockAudio();
      expect(mockAudioContextInstance.resume).toHaveBeenCalled();
    });

    it("handles createNoiseBuffer with 2 channels of Brownian noise", () => {
      const ctx = getAudioContext()!;
      const buffer = createNoiseBuffer(ctx, 1.5);
      expect(ctx.createBuffer).toHaveBeenCalledWith(2, Math.floor(44100 * 1.5), 44100);
      expect(mockAudioBuffer.getChannelData).toHaveBeenCalledWith(0);
      expect(mockAudioBuffer.getChannelData).toHaveBeenCalledWith(1);
      expect(buffer).toBe(mockAudioBuffer);
    });
  });

  describe("playWarpSound Synthesis Parameters", () => {
    it("synthesizes departure with ascending frequency ramps", () => {
      const stop = playWarpSound({ direction: "departure", duration: 1.8 });

      expect(mockAudioContextInstance.createGain).toHaveBeenCalled();
      expect(mockAudioContextInstance.createOscillator).toHaveBeenCalledTimes(2);
      expect(mockAudioContextInstance.createBiquadFilter).toHaveBeenCalled();
      expect(mockAudioContextInstance.createBufferSource).toHaveBeenCalled();

      // Check Master Gain envelope
      expect(mockGainNode.gain.setValueAtTime).toHaveBeenCalledWith(0.0001, 10.5);
      expect(mockGainNode.gain.linearRampToValueAtTime).toHaveBeenCalledWith(0.3, 10.5 + 0.2);
      expect(mockGainNode.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(0.0001, 10.5 + 1.8);

      // Check dual oscillators: osc1 [55 -> 880], osc2 [110 -> 1760]
      const [osc1, osc2] = mockOscillatorNodes;
      expect(osc1.type).toBe("sawtooth");
      expect(osc2.type).toBe("triangle");
      expect(osc1.frequency.setValueAtTime).toHaveBeenCalledWith(55, 10.5);
      expect(osc1.frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(880, 10.5 + 1.8 * 0.85);
      expect(osc2.frequency.setValueAtTime).toHaveBeenCalledWith(110, 10.5);
      expect(osc2.frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(1760, 10.5 + 1.8 * 0.85);

      // Check Bandpass filter sweep: 120 -> 2400
      expect(mockBiquadFilterNode.type).toBe("bandpass");
      expect(mockBiquadFilterNode.frequency.setValueAtTime).toHaveBeenCalledWith(120, 10.5);
      expect(mockBiquadFilterNode.frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(2400, 10.5 + 1.8 * 0.9);

      // Sources started
      expect(osc1.start).toHaveBeenCalledWith(10.5);
      expect(osc2.start).toHaveBeenCalledWith(10.5);
      expect(mockBufferSourceNode.start).toHaveBeenCalledWith(10.5);

      stop();
    });

    it("synthesizes arrival with descending frequency ramps", () => {
      const stop = playWarpSound({ direction: "arrival", duration: 2.0 });

      const [osc1, osc2] = mockOscillatorNodes;
      // osc1 [880 -> 55], osc2 [1760 -> 110]
      expect(osc1.frequency.setValueAtTime).toHaveBeenCalledWith(880, 10.5);
      expect(osc1.frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(55, 10.5 + 2.0 * 0.85);
      expect(osc2.frequency.setValueAtTime).toHaveBeenCalledWith(1760, 10.5);
      expect(osc2.frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(110, 10.5 + 2.0 * 0.85);

      // Bandpass filter sweep: 2400 -> 120
      expect(mockBiquadFilterNode.frequency.setValueAtTime).toHaveBeenCalledWith(2400, 10.5);
      expect(mockBiquadFilterNode.frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(120, 10.5 + 2.0 * 0.9);

      stop();
    });

    it("stops cleanly with 50ms exponential ramp down on returned cleanup function", () => {
      vi.useFakeTimers();
      const onStop = vi.fn();
      const stop = playWarpSound({ direction: "departure", duration: 1.8, onStop });

      stop();

      expect(mockGainNode.gain.cancelScheduledValues).toHaveBeenCalledWith(10.5);
      expect(mockGainNode.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(0.0001, 10.5 + 0.05);

      // Fast forward past the 60ms disconnect timer
      vi.advanceTimersByTime(70);

      const [osc1, osc2] = mockOscillatorNodes;
      expect(osc1.stop).toHaveBeenCalled();
      expect(osc2.stop).toHaveBeenCalled();
      expect(mockBufferSourceNode.stop).toHaveBeenCalled();
      expect(osc1.disconnect).toHaveBeenCalled();
      expect(mockGainNode.disconnect).toHaveBeenCalled();
      expect(onStop).toHaveBeenCalled();

      vi.useRealTimers();
    });
  });

  describe("triggerWarpAudio Integration", () => {
    it("calls cancelSpeech() to prioritize warp audio over speech narration", () => {
      const stop = triggerWarpAudio({ direction: "departure" });
      expect(cancelSpeech).toHaveBeenCalledTimes(1);
      stop();
    });
  });

  describe("SSR & Error Fallbacks", () => {
    it("gracefully falls back when window or AudioContext is undefined", () => {
      const originalWindow = (global as any).window;
      // Temporarily nullify window
      (global as any).window = undefined;

      const stop = playWarpSound();
      expect(stop).toBeInstanceOf(Function);
      expect(() => stop()).not.toThrow();

      (global as any).window = originalWindow;
    });

    it("gracefully returns no-op when AudioContext throws", () => {
      mockAudioContextInstance.createGain.mockImplementationOnce(() => {
        throw new Error("Audio hardware disconnected");
      });

      const onStop = vi.fn();
      const stop = playWarpSound({ onStop });
      expect(stop).toBeInstanceOf(Function);
      expect(onStop).toHaveBeenCalled();
      expect(() => stop()).not.toThrow();
    });
  });
});
