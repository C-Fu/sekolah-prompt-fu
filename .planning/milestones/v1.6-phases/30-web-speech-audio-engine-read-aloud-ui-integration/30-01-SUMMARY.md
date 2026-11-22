---
phase: 30-web-speech-audio-engine-read-aloud-ui-integration
plan: 01
status: complete
subsystem: audio-speech
tags:
  - web-speech-api
  - speech-synthesis
  - voice-discovery
  - audio-ducking
  - context-provider
requires: []
provides:
  - client-side speech synthesis engine (src/lib/kids/speech.ts)
  - strict Malay voice resolution (ms-MY/ms) with refusal of id-ID/en fallback
  - kid-friendly acoustic calibration (pitch: 1.15, rate: 0.88)
  - SpeechProvider context with persistent voiceEnabled preference (src/components/kids/providers/speech-context.tsx)
  - dynamic 20% background music ducking during speech (src/components/kids/layout/background-music.tsx)
affects:
  - src/app/layout.tsx
  - src/components/kids/layout/background-music.tsx
  - 30-02 UI components (character-guide, story-scene, level-content-wrapper, kids-header)
tech-stack:
  added: []
  patterns:
    - Web Speech API SpeechSynthesis with voiceschanged discovery
    - Module Set retention for Chromium SpeechSynthesisUtterance GC bug mitigation
    - Background music ducking to 20% without storage state contamination
key-files:
  created:
    - src/lib/kids/speech.ts
    - src/components/kids/providers/speech-context.tsx
    - src/__tests__/kids/speech-engine.test.ts
    - src/__tests__/kids/speech-header.test.tsx
  modified:
    - src/components/kids/layout/background-music.tsx
    - src/app/layout.tsx
decisions:
  - "D-01: Enforce strict ms-MY/ms voice discovery for Malay locale, refusing id-ID or en fallback and activating isVisualOnly: true for silent reading highlight."
  - "D-02 / D-03: Calibrate default acoustic parameters to pitch 1.15 and rate 0.88 for kid-friendly pacing."
  - "D-07: Retain active SpeechSynthesisUtterance instances in a module-level Set to prevent premature Chromium GC cuts."
  - "D-09: Store global voice preference under localStorage key kids-voice-enabled defaulting to true with safe boolean parsing."
  - "D-10: Coordinate 20% background music volume ducking during speech via SpeechProvider and MusicProvider without mutating persisted volume in localStorage."
actuals:
  tokens: 9597
  tasks: 2
  commits: 2
  plan_head_before: 096bcf6439d1cdc0e1b4a2c23f94608633c7cafc
  plan_head_after: 4cc1a886db82e5d3eed07474577067323e99eb1f
---

# Phase 30 Plan 01: Web Speech Audio Engine & Context Integration Summary

Client-side Web Speech Synthesis engine with strict Bahasa Melayu voice selection, kid-friendly acoustic calibration, Chromium GC retention, and central SpeechProvider coordinating 20% background music ducking.

## Overview

Plan 30-01 implements the core audio foundation for Sekolah Prompt-Fu's read-aloud system:
1. **Core Web Speech Engine (`src/lib/kids/speech.ts`):** Client-side speech synthesis abstraction over native `window.speechSynthesis`. Strict Malay voice discovery (`ms-MY` or `ms`), refusing Indonesian (`id-ID`) or English (`en`) fallbacks to avoid exposing children to improper phonetics, falling back instead to `isVisualOnly: true` (D-01). English voice prioritization (`en-US`, `en-GB`, then generic `en`) (D-02). Kid-friendly pitch (`1.15`) and rate (`0.88`) acoustic parameters (D-03). Active utterance tracking in `activeUtterances` Set to protect against Chromium premature garbage collection mid-utterance (D-07). Utterance length safety guard (< 500 chars) per T-30-01.
2. **Audio Ducking Coordination (`src/components/kids/layout/background-music.tsx`):** Extended `MusicContext` with `isDucked` and `setDucked(ducked)`. During speech, background music volume scales to `volume * 0.2` without altering the saved user preference in `localStorage` (D-10).
3. **Speech Context Provider (`src/components/kids/providers/speech-context.tsx`):** Central `SpeechProvider` managing `voiceEnabled`, `isSpeaking`, and `isVisualOnly` state. Coordinates speech synthesis, automatic audio ducking on speech start/end, visual timing pulse for silent visual-only mode, and `visibilitychange`/unmount speech cancellation (D-08). Persists voice toggle preference to `localStorage` under `kids-voice-enabled` (D-09).
4. **Root Layout Integration (`src/app/layout.tsx`):** Nested `<SpeechProvider>` inside `<MusicProvider>`.
5. **Comprehensive Automated Test Coverage:** Authored 24 unit tests in `src/__tests__/kids/speech-engine.test.ts` and 6 integration tests in `src/__tests__/kids/speech-header.test.tsx`. All 423 project tests pass green.

## Tasks Executed

| Task | Type | Description | Commit | Files |
|------|------|-------------|--------|-------|
| 1 | tracer | Core Web Speech Engine & Strict Malay Discovery | `41a46cd9` | `src/lib/kids/speech.ts`, `src/__tests__/kids/speech-engine.test.ts` |
| 2 | auto | SpeechProvider Context, Storage Persistence & Music Ducking | `4cc1a886` | `src/components/kids/providers/speech-context.tsx`, `src/components/kids/layout/background-music.tsx`, `src/app/layout.tsx`, `src/__tests__/kids/speech-header.test.tsx` |

## Key Decisions

- **D-01: Strict Malay Voice Matching & Visual-Only Fallback:** When locale is `ms`, the engine filters exclusively for `ms-MY`, `ms-*`, or `ms` voices. If unavailable, it refuses to fall back to Indonesian (`id-ID`) or English, returning `{ voice: null, isVisualOnly: true }` so visual reading highlights trigger silently without confusing phonetic discrepancies.
- **D-02 / D-03: Kid-Friendly Acoustic Tuning:** Pitch calibrated to `1.15` and rate calibrated to `0.88` to provide an encouraging, accessible cadence for early readers.
- **D-07: Chromium Utterance GC Protection:** Stored live `SpeechSynthesisUtterance` instances in a module-level `activeUtterances` Set, cleaning up strictly on `end` or `error` events and in `cancelSpeech()`.
- **D-09: LocalStorage Voice Preference:** Stored under key `kids-voice-enabled`, defaulting to `true`, strictly validating stored values (`saved === null || saved === "true"`).
- **D-10: Non-Destructive Background Music Ducking:** Music volume drops to 20% of current setting during active speech. Storage write logic only serializes the user-configured `volume`, ensuring localStorage is never polluted with ducked multipliers.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Prevent unmount/visibility change effect from resetting speech ducking on re-render**
- **Found during:** Task 2 integration test execution (`src/__tests__/kids/speech-header.test.tsx`)
- **Issue:** `stop()` in `SpeechProvider` had `musicContext` in its dependency array. When speech triggered `musicContext.setDucked(true)`, `MusicProvider` re-rendered, producing a new `musicContext` reference that recreated `stop()`. The visibility effect cleanup was triggered, calling `stop()` immediately and canceling the ducking.
- **Fix:** Stored `musicContext` in a mutable ref (`musicContextRef.current = musicContext`), giving `stop` stable identity (`[]` deps) so the visibility listener effect only cleans up on genuine component unmount.
- **Files modified:** `src/components/kids/providers/speech-context.tsx`
- **Commit:** `4cc1a886`

## Threat Surface Scan

No new network endpoints, external dependencies, or security trust boundary changes were introduced.
- Utterance text length guarded to `< 500` characters per T-30-01.
- `kids-voice-enabled` storage parsing strictly validated against malformed strings per T-30-02.

## Self-Check: PASSED

1. Created files exist:
   - `src/lib/kids/speech.ts`: FOUND
   - `src/components/kids/providers/speech-context.tsx`: FOUND
   - `src/__tests__/kids/speech-engine.test.ts`: FOUND
   - `src/__tests__/kids/speech-header.test.tsx`: FOUND
2. Commits exist:
   - `41a46cd9`: FOUND
   - `4cc1a886`: FOUND
3. Automated test verification:
   - `npx vitest run src/__tests__/kids/speech-engine.test.ts src/__tests__/kids/speech-header.test.tsx`: 30 passed
   - `npm test`: 34 test files passed, 423 tests passed
