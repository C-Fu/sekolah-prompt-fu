import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { SpeechProvider, useSpeech } from "@/components/kids/providers/speech-context";
import { PeromfuWithMessage, PeromfuCharacter } from "@/components/kids/elements/character-guide";
import { Panel } from "@/components/kids/elements/story-scene";
import { Section, LevelSlides } from "@/components/kids/elements/level-slides";
import { LevelProvider } from "@/components/kids/providers/level-context";
import { LevelContentWrapper } from "@/components/kids/layout/level-content-wrapper";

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

function MockLessonComponent() {
  return (
    <div>
      <Section>
        <div>Kandungan Bahagian 1</div>
      </Section>
      <Section>
        <div>Kandungan Bahagian 2</div>
      </Section>
    </div>
  );
}

describe("Section Stage Header Speaker Control & Slide Transition Cancellation", () => {
  let originalSpeechSynthesis: any;
  let originalUtterance: any;
  let mockSpeechSynthesis: any;

  beforeEach(() => {
    localStorage.clear();
    mockLocale = "ms";

    mockSpeechSynthesis = {
      getVoices: vi.fn().mockReturnValue([createMockVoice("Malay Voice", "ms-MY")]),
      speak: vi.fn(),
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

  it("Section stage header renders accessible read-aloud button and ARIA live region per D-04 and D-06", async () => {
    const { LevelProvider } = await import("@/components/kids/providers/level-context");
    const { LevelContentWrapper } = await import("@/components/kids/layout/level-content-wrapper");

    const fakeLoader = vi.fn().mockResolvedValue({
      Component: MockLessonComponent,
      effectiveLocale: "ms",
    });

    render(
      <LevelProvider>
        <SpeechProvider>
          <LevelContentWrapper
            levelSlug="1-1-meet-peromfu"
            levelNumber="1.1"
            loadContent={fakeLoader}
          />
        </SpeechProvider>
      </LevelProvider>
    );

    // Wait for content ready
    const speakerBtn = await screen.findByTestId("stage-speaker-btn");
    expect(speakerBtn).toBeInTheDocument();
    expect(speakerBtn).toHaveAttribute("aria-label", "Dengar arahan peringkat");

    // Click speaker
    await act(async () => {
      fireEvent.click(speakerBtn);
    });

    expect(mockSpeechSynthesis.speak).toHaveBeenCalled();
    expect(speakerBtn).toHaveAttribute("aria-label", "Berhenti");

    // ARIA live region
    const statusRegion = screen.getByRole("status");
    expect(statusRegion).toBeInTheDocument();
    expect(statusRegion.textContent).toBe("Sedang membaca arahan peringkat");

    // Stop playback
    await act(async () => {
      fireEvent.click(speakerBtn);
    });

    expect(mockSpeechSynthesis.cancel).toHaveBeenCalled();
    expect(speakerBtn).toHaveAttribute("aria-label", "Dengar arahan peringkat");
  });

  it("Section navigation via Next button immediately cancels active speech per D-07 and D-08", async () => {
    const { LevelProvider } = await import("@/components/kids/providers/level-context");
    const { LevelContentWrapper } = await import("@/components/kids/layout/level-content-wrapper");

    const fakeLoader = vi.fn().mockResolvedValue({
      Component: MockLessonComponent,
      effectiveLocale: "ms",
    });

    render(
      <LevelProvider>
        <SpeechProvider>
          <LevelContentWrapper
            levelSlug="1-1-meet-peromfu"
            levelNumber="1.1"
            loadContent={fakeLoader}
          />
        </SpeechProvider>
      </LevelProvider>
    );

    const speakerBtn = await screen.findByTestId("stage-speaker-btn");
    await act(async () => {
      fireEvent.click(speakerBtn);
    });
    expect(mockSpeechSynthesis.speak).toHaveBeenCalled();

    // Advance to next section
    const nextBtn = screen.getByRole("button", { name: /Next/i });
    mockSpeechSynthesis.cancel.mockClear();

    await act(async () => {
      fireEvent.click(nextBtn);
    });

    // Cancels prior speech so it does not bleed into the next section
    expect(mockSpeechSynthesis.cancel).toHaveBeenCalled();
  });

  it("LevelSlides slide transition and unmount invokes cancelSpeech per D-07 and D-08", async () => {
    const { LevelProvider } = await import("@/components/kids/providers/level-context");
    const { LevelSlides, Section: SlideSection } = await import("@/components/kids/elements/level-slides");

    const { unmount } = render(
      <LevelProvider>
        <SpeechProvider>
          <LevelSlides levelSlug="1-1-meet-peromfu">
            <SlideSection>
              <div>Slide 1</div>
            </SlideSection>
            <SlideSection>
              <div>Slide 2</div>
            </SlideSection>
          </LevelSlides>
        </SpeechProvider>
      </LevelProvider>
    );

    // Advancing slide cancels speech
    mockSpeechSynthesis.cancel.mockClear();
    const nextBtn = screen.getByRole("button", { name: /Next/i });
    await act(async () => {
      fireEvent.click(nextBtn);
    });
    expect(mockSpeechSynthesis.cancel).toHaveBeenCalled();

    // Unmounting cancels speech
    mockSpeechSynthesis.cancel.mockClear();
    unmount();
    expect(mockSpeechSynthesis.cancel).toHaveBeenCalled();
  });
});

describe("KidsHeader VoiceButton Toggle Integration", () => {
  let originalSpeechSynthesis: any;
  let originalUtterance: any;
  let mockSpeechSynthesis: any;

  beforeEach(() => {
    localStorage.clear();
    mockLocale = "ms";

    mockSpeechSynthesis = {
      getVoices: vi.fn().mockReturnValue([createMockVoice("Malay Voice", "ms-MY")]),
      speak: vi.fn(),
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

  it("KidsHeader VoiceButton toggle updates kids-voice-enabled in localStorage and disables speech trigger per D-09", async () => {
    const { KidsHeader } = await import("@/components/kids/layout/kids-header");
    const { VOICE_ENABLED_KEY } = await import("@/components/kids/providers/speech-context");

    render(
      <SpeechProvider>
        <KidsHeader />
        <PeromfuWithMessage message="Cuba dengar ini." />
      </SpeechProvider>
    );

    const voiceToggleBtns = screen.getAllByTestId("voice-toggle-btn");
    expect(voiceToggleBtns.length).toBeGreaterThan(0);
    const desktopVoiceBtn = voiceToggleBtns[0];

    // Default is enabled (in ms: "Tutup suara" / Mute voice)
    expect(desktopVoiceBtn).toHaveAttribute("aria-label", "Tutup suara");

    // Click toggle to disable voice
    await act(async () => {
      fireEvent.click(desktopVoiceBtn);
    });

    expect(desktopVoiceBtn).toHaveAttribute("aria-label", "Buka suara");
    expect(localStorage.getItem(VOICE_ENABLED_KEY)).toBe("false");

    // When disabled, clicking speech bubble does NOT invoke speak
    const speechBtn = screen.getByTestId("speech-bubble-speaker-btn");
    mockSpeechSynthesis.speak.mockClear();

    await act(async () => {
      fireEvent.click(speechBtn);
    });

    expect(mockSpeechSynthesis.speak).not.toHaveBeenCalled();

    // Toggle back on
    await act(async () => {
      fireEvent.click(desktopVoiceBtn);
    });

    expect(desktopVoiceBtn).toHaveAttribute("aria-label", "Tutup suara");
    expect(localStorage.getItem(VOICE_ENABLED_KEY)).toBe("true");

    // Now clicking speech triggers synthesis
    await act(async () => {
      fireEvent.click(speechBtn);
    });

    expect(mockSpeechSynthesis.speak).toHaveBeenCalled();
  });
});
