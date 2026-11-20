# Phase 30: Web Speech Audio Engine & Read-Aloud UI Integration - Research
**Researched:** 2026-11-20
**Domain:** Client-Side Web Speech API (SpeechSynthesis), Audio Ducking, Accessibility & Kid-Friendly UI
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Strict Malay Voice Matching:** For Bahasa Melayu (`ms` locale), look strictly for `ms-MY` / `ms` voices in `window.speechSynthesis.getVoices()`. If no authentic Malay voice is found on the device/OS, do **not** fall back to Indonesian (`id-ID`) or English. Instead, activate visual text highlighting and silent graceful mode so children aren't exposed to mispronounced or unnatural audio.
- **English Matching:** For English (`en`), prioritize `en-US` and `en-GB`.
- **Kid-Friendly Acoustic Tuning:** Pitch set to `1.15` (warm, approachable tone) and rate set to `0.88` (clear, paced delivery suitable for early readers).
- **Peromfu Speech-Bubble Integration:** Speaker button embedded directly into Peromfu speech bubbles (`src/components/kids/elements/character-guide.tsx`) and accessible at the top of lesson `<Section>` stages (`src/components/kids/elements/level-slides.tsx`).
- **Pulsating Speaking Animation:** When narration is actively playing, Peromfu displays an animated sound-wave or pulsating aura (`animate-pulse` / sound ripple indicator).
- **Accessible State:** Button has clear labels (`"Dengar arahan"` / `"Listen to instructions"`, `"Berhenti"` / `"Stop"`), ARIA labels, and live announcements.
- **Strict Single-Audio Rule:** Never allow overlapping voices. Clicking a new speech button or transitioning between sections (`nextSection`, `prevSection`, or route exit) immediately calls `window.speechSynthesis.cancel()`.
- **Component Lifecycle:** Active utterances are automatically canceled on unmount or tab visibility change.
- **Dedicated Voice Toggle:** Add a pixel-art speech toggle `[🗣️/🔇]` button to `KidsHeader` next to the music toggle button. Persist preference to `localStorage` under `kids-voice-enabled` (defaults to `true`).
- **Audio Ducking:** While speech is actively uttering, temporarily duck background music volume to 20% of the user's configured volume; smoothly restore normal volume when speech ends or is canceled.

### the agent's Discretion
- Visual highlight animation technique for silent graceful mode when no Malay voice exists.
- Speech context provider structure and internal event subscription pattern.
- Icon design and SVG paths for pixel-art speech toggle button in `KidsHeader`.

### Deferred Ideas (OUT OF SCOPE)
- None (all scoped items within milestone bounds).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| `VOICE-01` | Client-side Web Speech Synthesis voice service with kid-friendly pitch (1.15–1.2) and cadence (0.85–0.95), prioritizing Bahasa Melayu (`ms-MY`, `ms`) voice discovery with graceful fallback, followed by English (`en-US`, `en-GB`). Strict ms-MY rule: If no Malay voice exists, do NOT fall back to Indonesian or English; enable visual highlighting mode instead. | Native `window.speechSynthesis` API with custom voice discovery helper in `src/lib/kids/speech.ts`, strict `ms` locale filtering, pitch `1.15`, cadence `0.88`, and fallback to visual read-along highlighting. |
| `VOICE-02` | Interactive Peromfu speech-bubble read-aloud button on lesson `<Section>` stages with visual active speaking state, stop/replay capability, and screen-reader status announcements. | Integration into `PeromfuWithMessage` (`character-guide.tsx`), `Panel` (`story-scene.tsx`), and section-level speaker controls in `level-slides.tsx` / `level-content-wrapper.tsx` with animated pulse indicators. |
| `VOICE-03` | Global voice narration toggle and volume/mute controls in `KidsHeader` persisting to `localStorage` alongside existing background music settings, plus audio ducking of background music while speaking. | Pixel-art `VoiceButton` in `KidsHeader`, `kids-voice-enabled` localStorage persistence, and `MusicContext` ducking coordination attenuating music volume to 20% during active speech. |
</phase_requirements>

## Summary

Phase 30 equips Sekolah Prompt-Fu with a 100% client-side voice narration system tailored for primary school learners. The architecture leverages the browser's native Web Speech API (`window.speechSynthesis`) without external dependencies or cloud TTS costs. Young cadets can click to listen to Peromfu's dialogue in lesson stages with calibrated acoustic parameters (pitch `1.15`, cadence `0.88`) that foster an encouraging, warm learning companion.

A paramount pedagogical and linguistic requirement is the **Strict Malay Voice Rule**: when navigating in Bahasa Melayu (`ms`), the engine checks `speechSynthesis.getVoices()` for an authentic Malay voice (`ms-MY` or `ms`). If the user's OS or browser lacks a Malay voice (common on default desktop Linux or unconfigured installations), the system strictly **refuses** to fall back to Indonesian (`id-ID`) or English. Instead, it enters a dedicated **visual text highlighting mode**, providing engaging read-along feedback without exposing children to unnatural accents or phonetic errors.

The audio subsystem seamlessly coordinates with the existing `MusicContext` in `src/components/kids/layout/background-music.tsx`. When narration commences, background music smoothly ducks to 20% of the cadet's configured volume, restoring immediately when narration completes or is canceled. Navigation transitions between `<Section>` slides or across routes immediately halt speech, guaranteeing zero audio collisions.

**Primary recommendation:** Build a centralized `SpeechProvider` and `src/lib/kids/speech.ts` utility that wraps `window.speechSynthesis`, coordinates ducking with `MusicContext`, embeds speaker triggers into `Panel` and `PeromfuWithMessage`, and adds a pixel-art speech toggle `[🗣️/🔇]` to `KidsHeader`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Web Speech Discovery & Synthesis | Browser / Client | — | `window.speechSynthesis` is exclusively a browser-level JavaScript API. |
| Audio Ducking Coordination | Browser / Client | — | Dynamically scales `HTMLAudioElement.volume` in `MusicProvider` via event hooks. |
| Peromfu Speech-Bubble Read-Aloud UI | Browser / Client | — | Interactive button with visual ripple/pulse animation attached to dialogue panels. |
| Stage Read-Aloud Header Control | Browser / Client | — | Accessible audio trigger mounted in the active `<Section>` header. |
| Global Voice State & Persistence | Browser / Client | Storage (`localStorage`) | Saves `kids-voice-enabled` preference in local browser storage across sessions. |
| Accessibility & Screen-Reader Alerts | Browser / Client | — | ARIA live regions (`role="status"`, `aria-live="polite"`) announce playback status. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Web Speech API (`window.speechSynthesis`) | Native Browser API | Client-side text-to-speech synthesis | Zero bundle size, offline-ready, free, supported in all modern browsers [VERIFIED: MDN Web Docs]. |
| React Context (`SpeechContext`) | React 19.2.0 | Global state management for voice toggle & speech playback | Built-in React 19 primitive, aligns with existing `MusicContext` and `LevelContext`. |
| Lucide React | ^0.556.0 | Pixel-compatible utility icons (e.g. `Volume2`, `VolumeX`) | Already installed in `package.json` [VERIFIED: package.json:32]. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `tailwind-merge` & `clsx` | ^3.4.0 / ^2.1.1 | Dynamic class name resolution for pulsating animations | Pulsating ring animations when speaking (`animate-pulse`). |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Native `window.speechSynthesis` | Cloud TTS API (ElevenLabs / Google Cloud TTS / Azure) | Cloud TTS incurs monthly API costs, requires secret keys, and violates static export (`output: 'export'`) constraints. Native Web Speech is 100% free, client-side, and private. |
| HTMLAudioElement volume ducking | Web Audio API `GainNode` with `AudioContext` | `createMediaElementSource` introduces CORS restrictions on static assets and requires audio context unlocking gestures. Direct `HTMLAudioElement.volume` modulation is safe, reliable, and CORS-free. |

**Installation:**
No new packages are needed. Web Speech API is native to modern browsers.

## Package Legitimacy Audit

No external npm packages are installed for Phase 30.

| Package | Registry | Age | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|-----|-----------|-------------|---------|-------------|
| — | — | — | — | — | [OK] | No external packages needed |

**Packages removed due to [SLOP] verdict:** none
**Packages flagged as suspicious [SUS]:** none

## Architecture Patterns

### System Architecture Diagram

```mermaid
flowchart TD
    subgraph UI ["User Interface Layer"]
        KH["KidsHeader\n(VoiceButton 🗣️/🔇)"]
        PSB["Peromfu Speech Bubble\n(character-guide / story-scene Panel)"]
        SH["Section Stage Header\n(level-slides / level-content-wrapper)"]
    end

    subgraph State ["State & Coordination Layer"]
        SC["SpeechContext / useSpeech()\n(kids-voice-enabled in localStorage)"]
        MC["MusicContext / useMusicContext()\n(effective volume = ducked ? 0.2 * vol : vol)"]
    end

    subgraph Engine ["Web Speech Synthesis Engine (src/lib/kids/speech.ts)"]
        VD["Voice Discovery\n(speechSynthesis.getVoices())"]
        SL{"Locale Check\n(ms vs en)"}
        MV{"Malay Voice\nFound (ms-MY/ms)?"}
        TTS["SpeechSynthesisUtterance\n(pitch: 1.15, rate: 0.88)"]
        VH["Visual Highlight Mode\n(simulated read-along pulse)"]
    end

    subgraph AudioDestination ["Audio Output"]
        SPK["System Speaker Audio"]
        BGA["HTMLAudioElement (Background Music)"]
    end

    KH -->|toggle voice| SC
    PSB -->|click read aloud| SC
    SH -->|click stage instruction| SC

    SC -->|check voice preference| SC
    SC -->|duck background music| MC
    MC -->|adjust volume| BGA

    SC -->|speak text| VD
    VD --> SL
    SL -->|ms| MV
    SL -->|en| TTS
    MV -->|Yes| TTS
    MV -->|No (Strict Rule)| VH
    TTS -->|utterance.onstart| MC
    TTS -->|utterance.onend / cancel| MC
    TTS --> SPK
```

### In-Repo Values and Verbatim Reference Quotes

#### 1. Background Music Context (`src/components/kids/layout/background-music.tsx`)
[VERIFIED: src/components/kids/layout/background-music.tsx:5-6]
```typescript
const MUSIC_ENABLED_KEY = "kids-music-enabled";
const MUSIC_VOLUME_KEY = "kids-music-volume";
```

[VERIFIED: src/components/kids/layout/background-music.tsx:22-28]
```typescript
interface MusicContextType {
  isPlaying: boolean;
  volume: number;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}
```

[VERIFIED: src/components/kids/layout/background-music.tsx:103-109]
```typescript
  // Update volume when it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    localStorage.setItem(MUSIC_VOLUME_KEY, volume.toString());
  }, [volume]);
```

#### 2. Peromfu Speech Bubble & Character Guide (`src/components/kids/elements/character-guide.tsx`)
[VERIFIED: src/components/kids/elements/character-guide.tsx:89-99]
```typescript
interface PeromfuWithMessageProps {
  message: string;
  mood?: PeromfuMood;
  peromfuPosition?: "left" | "right";
}

export function PeromfuWithMessage({ 
  message, 
  mood = "happy",
  peromfuPosition = "left" 
}: PeromfuWithMessageProps) {
```

#### 3. Story Scene Panel (`src/components/kids/elements/story-scene.tsx`)
[VERIFIED: src/components/kids/elements/story-scene.tsx:90-97]
```typescript
interface SinglePanelProps {
  character?: "peromfu" | "none";
  mood?: PeromfuMood;
  children: React.ReactNode;
  highlight?: boolean;
}

export function Panel({ character = "peromfu", mood = "happy", children, highlight }: SinglePanelProps) {
```

#### 4. Kids Header Navigation (`src/components/kids/layout/kids-header.tsx`)
[VERIFIED: src/components/kids/layout/kids-header.tsx:104-106]
```typescript
          <div className="hidden lg:flex items-center gap-2">
            <MusicButton />
            <SettingsButton />
```

[VERIFIED: src/components/kids/layout/kids-header.tsx:154-158]
```typescript
                  <div className="flex items-center justify-center gap-2">
                    <LanguageToggle />
                    <MusicButton />
                    <SettingsButton />
                  </div>
```

#### 5. Section Stage Mounting (`src/components/kids/elements/level-slides.tsx`)
[VERIFIED: src/components/kids/elements/level-slides.tsx:69-79]
```typescript
  const isActive = index === null ? true : index === currentSection;

  return (
    <SectionScopeContext.Provider value={scope}>
      <section
        ref={elementRef}
        data-section-index={index ?? undefined}
        hidden={!isActive}
        aria-hidden={!isActive || undefined}
        {...(!isActive ? { inert: "" as unknown as boolean } : {})}
      >
        {children}
      </section>
    </SectionScopeContext.Provider>
  );
```

### Pattern 1: Voice Discovery with Strict Malay Rule
**What:** Discovering system voices asynchronously and selecting authentic `ms-MY` voices for Malay and `en-US`/`en-GB` for English, while enforcing the strict refusal to fall back to Indonesian or English when in Malay locale.
**When to use:** Whenever `speak()` is called or on initialization.
**Example:**
```typescript
// Source: Web Speech API Specification & Sekolah Prompt-Fu Context
export function resolveVoice(
  voices: SpeechSynthesisVoice[],
  locale: string
): { voice: SpeechSynthesisVoice | null; isVisualOnly: boolean } {
  const normLocale = locale.toLowerCase();

  if (normLocale.startsWith("ms")) {
    // Look strictly for Malay (ms-MY or ms)
    const malayVoice = voices.find((v) => {
      const lang = v.lang.toLowerCase().replace("_", "-");
      return lang === "ms-my" || lang.startsWith("ms-") || lang === "ms";
    });

    if (malayVoice) {
      return { voice: malayVoice, isVisualOnly: false };
    }

    // STRICT ms-MY RULE: Do NOT fall back to id-ID or en
    return { voice: null, isVisualOnly: true };
  }

  // English fallback: prioritize en-US, en-GB, then any en
  const enVoice =
    voices.find((v) => {
      const lang = v.lang.toLowerCase().replace("_", "-");
      return lang === "en-us" || lang === "en-gb";
    }) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
    null;

  return { voice: enVoice, isVisualOnly: enVoice === null };
}
```

### Pattern 2: Audio Ducking without Persistent State Contamination
**What:** Ducking background music volume to 20% of the cadet's configured volume during active speech without writing the ducked value to `localStorage`.
**When to use:** In `MusicProvider` during active narration.
**Example:**
```typescript
// In src/components/kids/layout/background-music.tsx
interface MusicContextType {
  isPlaying: boolean;
  volume: number;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  isDucked: boolean;
  setDucked: (ducked: boolean) => void;
}

// In MusicProvider:
const [isDucked, setDucked] = useState(false);

useEffect(() => {
  if (audioRef.current) {
    const effectiveVolume = isDucked ? volume * 0.2 : volume;
    audioRef.current.volume = Math.max(0, Math.min(1, effectiveVolume));
  }
  // Notice: Only user-configured 'volume' is saved to localStorage, NOT the ducked volume!
}, [volume, isDucked]);
```

### Pattern 3: Garbage Collection Retention for Chromium SpeechUtterance
**What:** Chromium browsers contain an upstream bug where `SpeechSynthesisUtterance` instances are garbage collected mid-utterance, causing audio to cut off abruptly and `onend` to never fire.
**When to use:** In any module invoking `window.speechSynthesis.speak()`.
**Example:**
```typescript
// Maintain module-level Set to prevent GC
const activeUtterances = new Set<SpeechSynthesisUtterance>();

export function speakUtterance(utterance: SpeechSynthesisUtterance) {
  activeUtterances.add(utterance);
  
  const cleanUp = () => {
    activeUtterances.delete(utterance);
  };

  utterance.addEventListener("end", cleanUp, { once: true });
  utterance.addEventListener("error", cleanUp, { once: true });

  window.speechSynthesis.speak(utterance);
}
```

### Anti-Patterns to Avoid
- **Falling back to Indonesian for Malay:** Indonesian pronunciation of vowels and consonants differs significantly from standard Bahasa Melayu (e.g. "bisa", "kamu", "mengerti" vs "boleh", "awak", "faham", as well as differing phonetics). Falling back to `id-ID` confuses early readers.
- **Calling `speak()` during SSR:** `window` is undefined in server components and during Next.js static export. Always guard with `typeof window !== 'undefined' && 'speechSynthesis' in window`.
- **Persisting ducked volume to localStorage:** Overwriting the saved volume with `0.2 * volume` means the user's volume permanently degrades on every utterance!
- **Allowing overlapping audio:** Clicking speech buttons multiple times or advancing slides while audio plays creates a confusing cacophony for children. Always call `speechSynthesis.cancel()` prior to any new playback or section transition.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Voice synthesis | Custom audio DSP / WebAssembly neural synthesizer | Native Web Speech API (`window.speechSynthesis`) | Browser provides native, optimized, system-integrated speech synthesis engines. |
| Background audio ducking | Web Audio API AudioContext / GainNode graph | Direct `audio.volume` dynamic scaling | Avoids AudioContext user gesture requirements, autoplay blocking, and CORS errors on static MP3 assets. |
| Text tokenization | Heavy regex tokenizer or external NLP library | Simple sentence & word boundary parser | UI snippets in Sekolah Prompt-Fu are short (< 3 sentences); standard DOM text extraction is lightweight and fast. |

## Common Pitfalls

### Pitfall 1: Asynchronous Voice Loading on Chromium & Safari
**What goes wrong:** `speechSynthesis.getVoices()` returns `[]` on initial component mount.
**Why it happens:** Chromium and Safari load voices asynchronously from the OS or network after page initialization.
**How to avoid:** Check `getVoices()` immediately; if empty, attach a listener to `speechSynthesis.onvoiceschanged` (or `addEventListener('voiceschanged', ...)`).
**Warning signs:** `voices.length === 0` on first render.

### Pitfall 2: Chromium Utterance Premature Garbage Collection
**What goes wrong:** Narration abruptly cuts off after 5–15 seconds, and `onend` never fires.
**Why it happens:** Chromium garbage collects local `const utterance = new SpeechSynthesisUtterance()` variables if not held by a live JavaScript reference.
**How to avoid:** Store active utterances in a module-level `Set<SpeechSynthesisUtterance>` until `onend` or `onerror` fires.
**Warning signs:** Audio stops halfway through a paragraph and UI state remains stuck in "speaking".

### Pitfall 3: Overlapping Utterances across Slide Navigation
**What goes wrong:** Child clicks "Next" or section navigation dots while speech is playing, resulting in old section speech continuing to play over the new section.
**Why it happens:** Section navigation changes state without canceling existing speech.
**How to avoid:** Call `cancelSpeech()` in `goToNext()`, `goToPrev()`, `handleDotClick()`, and `LevelContentWrapper` section change effects, as well as on component unmount and `visibilitychange`.
**Warning signs:** Speech audio from previous slide plays while viewing a different challenge.

### Pitfall 4: Screen Reader Collision
**What goes wrong:** Read-aloud button content reads the entire text twice for screen reader users (once from screen reader, once from audio).
**Why it happens:** ARIA labels on the button read the text, while the button simultaneously plays speech.
**How to avoid:** Button accessible name should be `"Dengar arahan"` / `"Listen to instructions"` (action), not the entire passage text. Use `aria-live="polite"` status for playback states.

## Code Examples

### 1. Speech Utility Module (`src/lib/kids/speech.ts`)
```typescript
// Source: W3C Web Speech API & Sekolah Prompt-Fu Context Decisions
export interface SpeechOptions {
  pitch?: number; // Default 1.15
  rate?: number;  // Default 0.88
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: unknown) => void;
}

const activeUtterances = new Set<SpeechSynthesisUtterance>();

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function getAvailableVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!isSpeechSupported()) return Promise.resolve([]);

  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }

    const handler = () => {
      window.speechSynthesis.removeEventListener("voiceschanged", handler);
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener("voiceschanged", handler);

    // Safety timeout in case voiceschanged never fires (e.g. jsdom or certain mobile browsers)
    setTimeout(() => {
      window.speechSynthesis.removeEventListener("voiceschanged", handler);
      resolve(window.speechSynthesis.getVoices());
    }, 500);
  });
}

export function cancelSpeech(): void {
  if (!isSpeechSupported()) return;
  activeUtterances.clear();
  window.speechSynthesis.cancel();
}
```

### 2. Pixel-Art Voice Toggle Button (`src/components/kids/layout/kids-header.tsx`)
```typescript
// Pixel art voice narration icons (matching PixelSpeakerOn / PixelSpeakerOff)
export function PixelVoiceOn() {
  return (
    <svg viewBox="0 0 16 16" className="w-5 h-5" style={{ imageRendering: "pixelated" }}>
      {/* Head profile */}
      <rect x="2" y="4" width="6" height="8" fill="currentColor" />
      <rect x="8" y="6" width="2" height="4" fill="currentColor" />
      {/* Speech waves */}
      <rect x="11" y="4" width="2" height="2" fill="currentColor" />
      <rect x="13" y="6" width="2" height="4" fill="currentColor" />
      <rect x="11" y="10" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelVoiceOff() {
  return (
    <svg viewBox="0 0 16 16" className="w-5 h-5" style={{ imageRendering: "pixelated" }}>
      {/* Head profile */}
      <rect x="2" y="4" width="6" height="8" fill="currentColor" />
      <rect x="8" y="6" width="2" height="4" fill="currentColor" />
      {/* Mute cross */}
      <rect x="11" y="5" width="2" height="2" fill="currentColor" />
      <rect x="13" y="7" width="2" height="2" fill="currentColor" />
      <rect x="11" y="9" width="2" height="2" fill="currentColor" />
      <rect x="13" y="5" width="2" height="2" fill="currentColor" />
      <rect x="11" y="7" width="2" height="2" fill="currentColor" />
    </svg>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Server-rendered pre-recorded MP3 voiceovers | Client-side Web Speech Synthesis | Web Speech API maturity (Chrome/Edge/Safari/Android) | Zero bandwidth cost, zero CDN storage, dynamic localization support. |
| Fallback to Indonesian (`id-ID`) for Malay | Strict Malay voice filtering + Visual highlighting fallback | Phase 30 Decision | Eliminates linguistic confusion and improper pronunciation for young Malaysian primary school cadets. |
| Loud background music drowning voiceover | Dynamic 20% audio ducking during speech | Phase 30 Decision | Clear speech audibility without requiring the child to manually pause music. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Simulating read-along visual pulse for silent fallback mode in Bahasa Melayu provides high kid engagement when OS lacks Malay voice | Architecture Patterns | Low; visual highlighting still satisfies educational instruction clarity without audio errors. |

## Open Questions (RESOLVED)

1. **How should text from complex React children (e.g. bold tags, emojis, markdown) be extracted for speech?**
   - What we know: React children can contain strings, elements, or nested nodes.
   - What's unclear: Synthesizing raw markdown or emoji names (e.g. "smiling face with smiling eyes") can sound awkward.
   - RESOLVED: Implement a lightweight `extractPlainText(node: ReactNode): string` helper that recursively traverses React children, strips emoji symbols and formatting, and returns clean sanitized text for `SpeechSynthesisUtterance`. Adopted directly in `30-02-PLAN.md` Task 1.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Runtime | ✓ | v24.x | — |
| Browser `window.speechSynthesis` | TTS Engine | ✓ (Browser) | Web API | Visual highlight mode when unavailable / unsupported |
| Vitest | Test Suite | ✓ | 2.1.8 | — |

**Missing dependencies with fallback:**
- In Vitest (jsdom) environment, `window.speechSynthesis` is not natively implemented. Fallback: Provide a clean Vitest mock in `vitest.setup.ts` or individual test files to verify full speech lifecycle, voice matching, and event dispatch.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest 2.1.8 with `@testing-library/react` |
| Config file | `vitest.config.ts` [VERIFIED: vitest.config.ts:1-53] |
| Quick run command | `npx vitest run src/__tests__/kids/speech-engine.test.ts` |
| Full suite command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| `VOICE-01` | Voice resolution prioritizing `ms-MY` / `ms`, strict refusal of Indonesian/English fallback for Malay locale, pitch 1.15, rate 0.88 | unit | `npx vitest run src/__tests__/kids/speech-engine.test.ts` | ❌ Wave 0 |
| `VOICE-02` | Peromfu speech-bubble read-aloud button, pulsating active speaking state, stop/replay, screen-reader status, slide transition cancel | integration | `npx vitest run src/__tests__/kids/speech-ui.test.tsx` | ❌ Wave 0 |
| `VOICE-03` | KidsHeader voice toggle button, `localStorage` persistence under `kids-voice-enabled`, and background music ducking (20% volume) | integration | `npx vitest run src/__tests__/kids/speech-header.test.tsx` | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `npx vitest run src/__tests__/kids/speech-engine.test.ts`
- **Per wave merge:** `npm test`
- **Phase gate:** Full suite green (393+ tests) before `/gsd-verify-work`

### Wave 0 Gaps
- [ ] `src/__tests__/kids/speech-engine.test.ts` — covers VOICE-01 (voice matching, pitch/rate, strict ms-MY rule, GC retention)
- [ ] `src/__tests__/kids/speech-ui.test.tsx` — covers VOICE-02 (Peromfu read-aloud button, speaking animation, cancellation)
- [ ] `src/__tests__/kids/speech-header.test.tsx` — covers VOICE-03 (KidsHeader toggle, localStorage, audio ducking with MusicContext)

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | yes | Sanitize/strip markdown markup and special characters before passing text to `SpeechSynthesisUtterance`. |
| V14 Data Protection | yes | Preferences (`kids-voice-enabled`) stored safely in `localStorage` without PII or sensitive data. |

### Known Threat Patterns for Web Speech Stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Speech Synthesis DOS / Long Loop | Denial of Service | Enforce maximum utterance length (< 500 characters) and guarantee `cancel()` on any component unmount or slide transition. |
| Memory Leak via Utterance Event Listeners | Denial of Service | Clean up listeners and remove references from `activeUtterances` Set once speech completes or errors. |

## Sources

### Primary (HIGH confidence)
- MDN Web Docs: `SpeechSynthesis`, `SpeechSynthesisUtterance`, and `onvoiceschanged` event lifecycle.
- In-Repo Source Files:
  - `src/components/kids/layout/background-music.tsx:5-6, 22-28, 103-109`
  - `src/components/kids/elements/character-guide.tsx:89-99`
  - `src/components/kids/elements/story-scene.tsx:90-97`
  - `src/components/kids/layout/kids-header.tsx:104-106, 154-158`
  - `src/components/kids/elements/level-slides.tsx:69-79`

### Secondary (MEDIUM confidence)
- Chrome / Chromium Speech Synthesis Bug Tracker & Known Issues: Utterance GC bug and 15-second timer timeout in Chromium.
- Microsoft Edge & Android Google TTS Malay Language Pack Support Matrix: Availability and system settings configuration for `ms-MY`.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Native Web Speech API requires no external packages; zero dependency footprint.
- Architecture: HIGH - Seamless integration with existing `MusicContext`, `KidsHeader`, `Panel`, and `level-slides.tsx`.
- Pitfalls: HIGH - Documented Chromium GC bug, asynchronous voice loading, and strict Malay language constraints verified.

**Research date:** 2026-11-20
**Valid until:** 2027-11-20 (Stable Web Speech API standards)
