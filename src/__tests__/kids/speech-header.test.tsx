import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MusicProvider, useMusicContext } from "@/components/kids/layout/background-music";
import { SpeechProvider, useSpeech, VOICE_ENABLED_KEY } from "@/components/kids/providers/speech-context";

// Mock next-intl to control active locale in tests
let mockLocale = "en";
vi.mock("next-intl", () => ({
  useLocale: () => mockLocale,
  useTranslations: () => (key: string) => key,
}));

// Mock Audio element to monitor volume changes and ducking
let currentAudioInstance: MockAudio | null = null;
class MockAudio {
  volume: number = 0.3;
  loop: boolean = false;
  src: string = "";
  play = vi.fn().mockResolvedValue(undefined);
  pause = vi.fn();

  constructor(src?: string) {
    this.src = src || "";
    currentAudioInstance = this;
  }
}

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

function TestConsumer() {
  const music = useMusicContext();
  const speech = useSpeech();

  return (
    <div>
      <div data-testid="music-volume">{music?.volume}</div>
      <div data-testid="music-ducked">{music?.isDucked ? "true" : "false"}</div>
      <div data-testid="speech-enabled">{speech.voiceEnabled ? "true" : "false"}</div>
      <div data-testid="speech-speaking">{speech.isSpeaking ? "true" : "false"}</div>
      <div data-testid="speech-visual">{speech.isVisualOnly ? "true" : "false"}</div>

      <button data-testid="speak-btn" onClick={() => speech.speak("Welcome Cadet!")}>
        Speak
      </button>
      <button data-testid="stop-btn" onClick={() => speech.stop()}>
        Stop
      </button>
      <button data-testid="toggle-voice-btn" onClick={() => speech.toggleVoice()}>
        Toggle Voice
      </button>
    </div>
  );
}

describe("SpeechProvider, Audio Ducking & Voice Preferences", () => {
  let originalAudio: any;
  let originalSpeechSynthesis: any;
  let originalUtterance: any;
  let mockSpeechSynthesis: any;
  let lastUtterance: MockSpeechSynthesisUtterance | null = null;

  beforeEach(() => {
    localStorage.clear();
    mockLocale = "en";
    currentAudioInstance = null;
    lastUtterance = null;

    originalAudio = window.Audio;
    window.Audio = MockAudio as any;

    mockSpeechSynthesis = {
      getVoices: vi.fn().mockReturnValue([createMockVoice("Samantha", "en-US")]),
      speak: vi.fn((utterance: any) => {
        lastUtterance = utterance;
      }),
      cancel: vi.fn(),
      pause: vi.fn(),
      resume: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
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
    localStorage.clear();
    window.Audio = originalAudio;
    Object.defineProperty(window, "speechSynthesis", {
      value: originalSpeechSynthesis,
      writable: true,
      configurable: true,
    });
    (window as any).SpeechSynthesisUtterance = originalUtterance;
    vi.restoreAllMocks();
  });

  it("ducks background music to 20% on speech start and restores on speech completion without altering saved volume (D-10)", async () => {
    // User configured volume is 0.5
    localStorage.setItem("kids-music-volume", "0.5");

    render(
      <MusicProvider>
        <SpeechProvider>
          <TestConsumer />
        </SpeechProvider>
      </MusicProvider>
    );

    expect(screen.getByTestId("music-volume").textContent).toBe("0.5");
    expect(screen.getByTestId("music-ducked").textContent).toBe("false");
    expect(currentAudioInstance?.volume).toBeCloseTo(0.5);

    // Click speak
    await act(async () => {
      fireEvent.click(screen.getByTestId("speak-btn"));
    });

    // Audio should now be ducked to 20% of 0.5 = 0.1
    expect(screen.getByTestId("music-ducked").textContent).toBe("true");
    expect(screen.getByTestId("speech-speaking").textContent).toBe("true");
    expect(currentAudioInstance?.volume).toBeCloseTo(0.1);

    // CRITICAL: localStorage must still hold user-configured 0.5, NOT the ducked 0.1
    expect(localStorage.getItem("kids-music-volume")).toBe("0.5");

    // Simulate speech end event
    await act(async () => {
      lastUtterance?.dispatchEvent(new Event("end"));
    });

    // Volume should be restored to 0.5, ducked flag cleared
    expect(screen.getByTestId("music-ducked").textContent).toBe("false");
    expect(screen.getByTestId("speech-speaking").textContent).toBe("false");
    expect(currentAudioInstance?.volume).toBeCloseTo(0.5);
    expect(localStorage.getItem("kids-music-volume")).toBe("0.5");
  });

  it("restores background music volume immediately when speech is stopped manually", async () => {
    render(
      <MusicProvider>
        <SpeechProvider>
          <TestConsumer />
        </SpeechProvider>
      </MusicProvider>
    );

    await act(async () => {
      fireEvent.click(screen.getByTestId("speak-btn"));
    });
    expect(screen.getByTestId("music-ducked").textContent).toBe("true");

    await act(async () => {
      fireEvent.click(screen.getByTestId("stop-btn"));
    });

    expect(screen.getByTestId("music-ducked").textContent).toBe("false");
    expect(screen.getByTestId("speech-speaking").textContent).toBe("false");
    expect(mockSpeechSynthesis.cancel).toHaveBeenCalled();
  });

  it("toggles and persists kids-voice-enabled preference in localStorage (D-09)", async () => {
    render(
      <MusicProvider>
        <SpeechProvider>
          <TestConsumer />
        </SpeechProvider>
      </MusicProvider>
    );

    // Default is enabled
    expect(screen.getByTestId("speech-enabled").textContent).toBe("true");

    // Toggle voice off
    await act(async () => {
      fireEvent.click(screen.getByTestId("toggle-voice-btn"));
    });

    expect(screen.getByTestId("speech-enabled").textContent).toBe("false");
    expect(localStorage.getItem(VOICE_ENABLED_KEY)).toBe("false");

    // When disabled, clicking speak does not trigger speech or duck music
    await act(async () => {
      fireEvent.click(screen.getByTestId("speak-btn"));
    });
    expect(mockSpeechSynthesis.speak).not.toHaveBeenCalled();
    expect(screen.getByTestId("music-ducked").textContent).toBe("false");

    // Toggle voice back on
    await act(async () => {
      fireEvent.click(screen.getByTestId("toggle-voice-btn"));
    });
    expect(screen.getByTestId("speech-enabled").textContent).toBe("true");
    expect(localStorage.getItem(VOICE_ENABLED_KEY)).toBe("true");
  });

  it("initializes voiceEnabled to false when saved in localStorage as false", () => {
    localStorage.setItem(VOICE_ENABLED_KEY, "false");

    render(
      <MusicProvider>
        <SpeechProvider>
          <TestConsumer />
        </SpeechProvider>
      </MusicProvider>
    );

    expect(screen.getByTestId("speech-enabled").textContent).toBe("false");
  });

  it("activates visual-only mode without audio ducking when in Malay locale without authentic Malay voice (D-01)", async () => {
    mockLocale = "ms";
    // Only English and Indonesian voices available (no ms-MY or ms)
    mockSpeechSynthesis.getVoices.mockReturnValue([
      createMockVoice("Indonesian Voice", "id-ID"),
      createMockVoice("English Voice", "en-US"),
    ]);

    render(
      <MusicProvider>
        <SpeechProvider>
          <TestConsumer />
        </SpeechProvider>
      </MusicProvider>
    );

    await act(async () => {
      fireEvent.click(screen.getByTestId("speak-btn"));
    });

    // In ms locale without ms voice: Strict rule refuses id-ID/en and sets visual-only
    expect(screen.getByTestId("speech-visual").textContent).toBe("true");
    expect(screen.getByTestId("speech-speaking").textContent).toBe("true");
    // Web speech should NOT speak
    expect(mockSpeechSynthesis.speak).not.toHaveBeenCalled();
    // Background music should NOT duck for visual-only mode
    expect(screen.getByTestId("music-ducked").textContent).toBe("false");
  });

  it("stops speech and cancels ducking when document visibility changes to hidden (D-08)", async () => {
    render(
      <MusicProvider>
        <SpeechProvider>
          <TestConsumer />
        </SpeechProvider>
      </MusicProvider>
    );

    await act(async () => {
      fireEvent.click(screen.getByTestId("speak-btn"));
    });
    expect(screen.getByTestId("music-ducked").textContent).toBe("true");

    // Simulate tab switch / backgrounding
    Object.defineProperty(document, "hidden", { value: true, configurable: true });
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });

    expect(screen.getByTestId("music-ducked").textContent).toBe("false");
    expect(screen.getByTestId("speech-speaking").textContent).toBe("false");
    expect(mockSpeechSynthesis.cancel).toHaveBeenCalled();

    Object.defineProperty(document, "hidden", { value: false, configurable: true });
  });
});
