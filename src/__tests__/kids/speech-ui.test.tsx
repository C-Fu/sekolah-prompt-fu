import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { SpeechProvider, useSpeech } from "@/components/kids/providers/speech-context";
import { PeromfuWithMessage, PeromfuCharacter } from "@/components/kids/elements/character-guide";
import { Panel } from "@/components/kids/elements/story-scene";

let mockLocale = "ms";
vi.mock("next-intl", () => ({
  useLocale: () => mockLocale,
  useTranslations: () => (key: string) => key,
}));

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

describe("Peromfu Speech-Bubble Read-Aloud & Visual Feedback", () => {
  let originalSpeechSynthesis: any;
  let originalUtterance: any;
  let mockSpeechSynthesis: any;
  let lastUtterance: MockSpeechSynthesisUtterance | null = null;

  beforeEach(() => {
    localStorage.clear();
    mockLocale = "ms";
    lastUtterance = null;

    mockSpeechSynthesis = {
      getVoices: vi.fn().mockReturnValue([createMockVoice("Malay Voice", "ms-MY")]),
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
    Object.defineProperty(window, "speechSynthesis", {
      value: originalSpeechSynthesis,
      writable: true,
      configurable: true,
    });
    (window as any).SpeechSynthesisUtterance = originalUtterance;
    vi.restoreAllMocks();
  });

  it("PeromfuWithMessage renders accessible read-aloud button and toggles playback", async () => {
    render(
      <SpeechProvider>
        <PeromfuWithMessage message="Selamat datang, Kadet!" />
      </SpeechProvider>
    );

    const button = screen.getByTestId("speech-bubble-speaker-btn");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "Dengar arahan");

    // Click to start speech
    await act(async () => {
      fireEvent.click(button);
    });

    expect(mockSpeechSynthesis.speak).toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-label", "Berhenti");

    // Click again to stop
    await act(async () => {
      fireEvent.click(button);
    });

    expect(mockSpeechSynthesis.cancel).toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-label", "Dengar arahan");
  });

  it("Peromfu displays a pulsating sound-wave aura during active narration (per D-05)", async () => {
    render(
      <SpeechProvider>
        <PeromfuWithMessage message="Aura Peromfu aktif!" />
      </SpeechProvider>
    );

    const button = screen.getByTestId("speech-bubble-speaker-btn");
    expect(screen.queryByTestId("peromfu-sound-wave")).not.toBeInTheDocument();

    await act(async () => {
      fireEvent.click(button);
    });

    expect(screen.getByTestId("peromfu-sound-wave")).toBeInTheDocument();

    // End speech
    await act(async () => {
      lastUtterance?.dispatchEvent(new Event("end"));
    });

    expect(screen.queryByTestId("peromfu-sound-wave")).not.toBeInTheDocument();
  });

  it("Peromfu activates visual highlight mode when no Malay voice is available (per D-01)", async () => {
    mockLocale = "ms";
    mockSpeechSynthesis.getVoices.mockReturnValue([
      createMockVoice("English Voice", "en-US"),
      createMockVoice("Indonesian Voice", "id-ID"),
    ]);

    render(
      <SpeechProvider>
        <PeromfuWithMessage message="Membaca secara visual sahaja." />
      </SpeechProvider>
    );

    const button = screen.getByTestId("speech-bubble-speaker-btn");

    await act(async () => {
      fireEvent.click(button);
    });

    // Web speech should NOT speak (strict ms rule)
    expect(mockSpeechSynthesis.speak).not.toHaveBeenCalled();

    // Sound wave aura is displayed
    expect(screen.getByTestId("peromfu-sound-wave")).toBeInTheDocument();

    // Paragraph contains highlight classes
    const textElement = screen.getByText("Membaca secara visual sahaja.");
    expect(textElement.className).toContain("bg-yellow-200");
  });

  it("Panel renders accessible speaker button and triggers playback per D-04 and D-06", async () => {
    render(
      <SpeechProvider>
        <Panel character="peromfu">Misi pertama adalah belajar menulis prompt.</Panel>
      </SpeechProvider>
    );

    const button = screen.getByTestId("panel-speaker-btn");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "Dengar arahan");

    await act(async () => {
      fireEvent.click(button);
    });

    expect(mockSpeechSynthesis.speak).toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-label", "Berhenti");
    expect(screen.getByTestId("panel-sound-wave")).toBeInTheDocument();
  });
});
