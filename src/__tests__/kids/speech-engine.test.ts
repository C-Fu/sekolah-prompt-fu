import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  isSpeechSupported,
  getAvailableVoices,
  resolveVoice,
  cancelSpeech,
  speakText,
  activeUtterances,
  DEFAULT_KIDS_PITCH,
  DEFAULT_KIDS_RATE,
  MAX_TEXT_LENGTH,
} from "@/lib/kids/speech";

class MockSpeechSynthesisUtterance extends EventTarget {
  text: string;
  lang = "";
  pitch = 1;
  rate = 1;
  volume = 1;
  voice: SpeechSynthesisVoice | null = null;

  constructor(text: string = "") {
    super();
    this.text = text;
  }
}

function createMockVoice(name: string, lang: string): SpeechSynthesisVoice {
  return {
    default: false,
    lang,
    localService: true,
    name,
    voiceURI: name,
  };
}

describe("Web Speech Engine (src/lib/kids/speech.ts)", () => {
  let listeners: Record<string, Function[]> = {};
  let originalSpeechSynthesis: any;
  let originalUtterance: any;

  beforeEach(() => {
    listeners = {};
    activeUtterances.clear();

    const mockSpeechSynthesis = {
      getVoices: vi.fn().mockReturnValue([]),
      speak: vi.fn(),
      cancel: vi.fn(),
      pause: vi.fn(),
      resume: vi.fn(),
      addEventListener: vi.fn((event: string, handler: Function) => {
        listeners[event] = listeners[event] || [];
        listeners[event].push(handler);
      }),
      removeEventListener: vi.fn((event: string, handler: Function) => {
        if (!listeners[event]) return;
        listeners[event] = listeners[event].filter((h) => h !== handler);
      }),
      dispatchEvent: vi.fn(),
    };

    originalSpeechSynthesis = window.speechSynthesis;
    originalUtterance = (window as any).SpeechSynthesisUtterance;

    Object.defineProperty(window, "speechSynthesis", {
      value: mockSpeechSynthesis,
      writable: true,
      configurable: true,
    });

    (window as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance as any;
  });

  afterEach(() => {
    activeUtterances.clear();
    Object.defineProperty(window, "speechSynthesis", {
      value: originalSpeechSynthesis,
      writable: true,
      configurable: true,
    });
    (window as any).SpeechSynthesisUtterance = originalUtterance;
    vi.restoreAllMocks();
  });

  describe("isSpeechSupported", () => {
    it("returns true when window.speechSynthesis is present", () => {
      expect(isSpeechSupported()).toBe(true);
    });

    it("returns false when window.speechSynthesis is missing", () => {
      Object.defineProperty(window, "speechSynthesis", {
        value: undefined,
        writable: true,
        configurable: true,
      });
      expect(isSpeechSupported()).toBe(false);
    });
  });

  describe("getAvailableVoices", () => {
    it("resolves immediately when voices are already loaded", async () => {
      const voices = [createMockVoice("Malay Voice", "ms-MY")];
      (window.speechSynthesis.getVoices as any).mockReturnValue(voices);

      const result = await getAvailableVoices();
      expect(result).toEqual(voices);
    });

    it("listens for voiceschanged event if initial voices are empty", async () => {
      const voices = [createMockVoice("English Voice", "en-US")];
      (window.speechSynthesis.getVoices as any)
        .mockReturnValueOnce([])
        .mockReturnValue(voices);

      const promise = getAvailableVoices();
      expect(listeners["voiceschanged"]).toBeDefined();
      expect(listeners["voiceschanged"].length).toBeGreaterThan(0);

      // Trigger voiceschanged event
      listeners["voiceschanged"].forEach((h) => h());

      const result = await promise;
      expect(result).toEqual(voices);
    });

    it("falls back to safety timeout if voiceschanged event never fires", async () => {
      vi.useFakeTimers();
      (window.speechSynthesis.getVoices as any).mockReturnValue([]);

      const promise = getAvailableVoices();
      vi.advanceTimersByTime(500);

      const result = await promise;
      expect(result).toEqual([]);
      vi.useRealTimers();
    });
  });

  describe("resolveVoice (Strict Malay Rule per D-01 & English per D-02)", () => {
    const malayVoiceMY = createMockVoice("Amira", "ms-MY");
    const malayVoiceGeneric = createMockVoice("Bahasa Melayu", "ms");
    const indonesianVoice = createMockVoice("Damayanti", "id-ID");
    const englishUS = createMockVoice("Samantha", "en-US");
    const englishGB = createMockVoice("Oliver", "en-GB");
    const englishAU = createMockVoice("Karen", "en-AU");

    it("resolves ms-MY voice for Malay locale (ms)", () => {
      const res = resolveVoice([indonesianVoice, malayVoiceMY, englishUS], "ms");
      expect(res.voice).toEqual(malayVoiceMY);
      expect(res.isVisualOnly).toBe(false);
    });

    it("resolves ms voice for Malay locale (ms-MY)", () => {
      const res = resolveVoice([malayVoiceGeneric, englishUS], "ms-MY");
      expect(res.voice).toEqual(malayVoiceGeneric);
      expect(res.isVisualOnly).toBe(false);
    });

    it("STRICT ms-MY RULE: refuses id-ID (Indonesian) fallback when in ms locale and flags visual-only mode", () => {
      // Indonesian voice is present, but NO Malay voice
      const res = resolveVoice([indonesianVoice, englishUS], "ms");
      expect(res.voice).toBeNull();
      expect(res.isVisualOnly).toBe(true);
    });

    it("STRICT ms-MY RULE: refuses en fallback when in ms locale and flags visual-only mode", () => {
      const res = resolveVoice([englishUS, englishGB], "ms");
      expect(res.voice).toBeNull();
      expect(res.isVisualOnly).toBe(true);
    });

    it("returns isVisualOnly: true when voice list is completely empty for ms locale", () => {
      const res = resolveVoice([], "ms");
      expect(res.voice).toBeNull();
      expect(res.isVisualOnly).toBe(true);
    });

    it("prioritizes en-US for English locale", () => {
      const res = resolveVoice([englishAU, englishUS, englishGB], "en");
      expect(res.voice).toEqual(englishUS);
      expect(res.isVisualOnly).toBe(false);
    });

    it("prioritizes en-GB if en-US is absent for English locale", () => {
      const res = resolveVoice([englishAU, englishGB], "en");
      expect(res.voice).toEqual(englishGB);
      expect(res.isVisualOnly).toBe(false);
    });

    it("falls back to other English voices (e.g. en-AU) if US/GB are absent", () => {
      const res = resolveVoice([englishAU, indonesianVoice], "en");
      expect(res.voice).toEqual(englishAU);
      expect(res.isVisualOnly).toBe(false);
    });

    it("returns isVisualOnly: true if no English voice is found for en locale", () => {
      const res = resolveVoice([indonesianVoice], "en");
      expect(res.voice).toBeNull();
      expect(res.isVisualOnly).toBe(true);
    });
  });

  describe("Kid-friendly acoustic calibration (D-02, D-03)", () => {
    it("has expected constants for pitch (1.15) and rate (0.88)", () => {
      expect(DEFAULT_KIDS_PITCH).toBe(1.15);
      expect(DEFAULT_KIDS_RATE).toBe(0.88);
    });

    it("applies default kid-friendly pitch and rate to synthesized utterance", () => {
      const { utterance } = speakText("Hai kawan!");
      expect(utterance).toBeDefined();
      expect(utterance?.pitch).toBe(1.15);
      expect(utterance?.rate).toBe(0.88);
      expect(window.speechSynthesis.speak).toHaveBeenCalledWith(utterance);
    });

    it("allows custom pitch and rate overrides", () => {
      const { utterance } = speakText("Hello!", { pitch: 1.3, rate: 0.95 });
      expect(utterance?.pitch).toBe(1.3);
      expect(utterance?.rate).toBe(0.95);
    });
  });

  describe("Chromium Utterance GC Retention (D-07)", () => {
    it("retains active utterances in activeUtterances Set upon speakText", () => {
      expect(activeUtterances.size).toBe(0);
      const { utterance } = speakText("Belajar prompt bersama Peromfu!");
      expect(activeUtterances.size).toBe(1);
      expect(activeUtterances.has(utterance!)).toBe(true);
    });

    it("cleans up utterance reference from activeUtterances on end event", () => {
      const onEndSpy = vi.fn();
      const { utterance } = speakText("Hebat!", { onEnd: onEndSpy });
      expect(activeUtterances.has(utterance!)).toBe(true);

      // Dispatch end event
      utterance!.dispatchEvent(new Event("end"));
      expect(activeUtterances.has(utterance!)).toBe(false);
      expect(activeUtterances.size).toBe(0);
      expect(onEndSpy).toHaveBeenCalled();
    });

    it("cleans up utterance reference from activeUtterances on error event", () => {
      const onErrorSpy = vi.fn();
      const { utterance } = speakText("Alamak!", { onError: onErrorSpy });
      expect(activeUtterances.has(utterance!)).toBe(true);

      // Dispatch error event
      utterance!.dispatchEvent(new Event("error"));
      expect(activeUtterances.has(utterance!)).toBe(false);
      expect(activeUtterances.size).toBe(0);
      expect(onErrorSpy).toHaveBeenCalled();
    });

    it("cancelSpeech cancels synthesis and clears activeUtterances Set", () => {
      speakText("Ayuh kita cuba!");
      expect(activeUtterances.size).toBe(1);

      cancelSpeech();
      expect(window.speechSynthesis.cancel).toHaveBeenCalled();
      expect(activeUtterances.size).toBe(0);
    });
  });

  describe("Text guard & single-audio rule", () => {
    it("cancels prior speech before speaking new text", () => {
      speakText("Perkataan pertama");
      expect(window.speechSynthesis.cancel).toHaveBeenCalledTimes(1);

      speakText("Perkataan kedua");
      expect(window.speechSynthesis.cancel).toHaveBeenCalledTimes(2);
    });

    it("truncates text exceeding MAX_TEXT_LENGTH (500 chars) per T-30-01", () => {
      const longText = "a".repeat(600);
      const { utterance } = speakText(longText);
      expect(utterance?.text.length).toBe(MAX_TEXT_LENGTH);
    });

    it("returns isVisualOnly: false and skips speech for whitespace/empty text", () => {
      const result = speakText("   ");
      expect(result.isVisualOnly).toBe(false);
      expect(result.utterance).toBeUndefined();
      expect(window.speechSynthesis.speak).not.toHaveBeenCalled();
    });
  });
});
