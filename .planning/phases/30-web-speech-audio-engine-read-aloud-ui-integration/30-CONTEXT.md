# Phase 30: Web Speech Audio Engine & Read-Aloud UI Integration - Context

## Overview
Phase 30 establishes the client-side Web Speech Synthesis voice engine and kid-friendly read-aloud UI across lesson stages, tailored for young primary school cadets with strict priority on Bahasa Melayu pronunciation, responsive character feedback, and audio ducking.

## Implementation Decisions

### 1. Voice Discovery & Strict Malay Selection
- **Strict Malay Voice Matching:** For Bahasa Melayu (`ms` locale), look strictly for `ms-MY` / `ms` voices in `window.speechSynthesis.getVoices()`. If no authentic Malay voice is found on the device/OS, do **not** fall back to Indonesian (`id-ID`) or English. Instead, activate visual text highlighting and silent graceful mode so children aren't exposed to mispronounced or unnatural audio.
- **English Matching:** For English (`en`), prioritize `en-US` and `en-GB`.
- **Kid-Friendly Acoustic Tuning:** Pitch set to `1.15` (warm, approachable tone) and rate set to `0.88` (clear, paced delivery suitable for early readers).

### 2. Read-Aloud UI & Visual Feedback
- **Peromfu Speech-Bubble Integration:** Speaker button embedded directly into Peromfu speech bubbles (`src/components/kids/elements/character-guide.tsx`) and accessible at the top of lesson `<Section>` stages (`src/components/kids/elements/level-slides.tsx`).
- **Pulsating Speaking Animation:** When narration is actively playing, Peromfu displays an animated sound-wave or pulsating aura (`animate-pulse` / sound ripple indicator).
- **Accessible State:** Button has clear labels (`"Dengar arahan"` / `"Listen to instructions"`, `"Berhenti"` / `"Stop"`), ARIA labels, and live announcements.

### 3. Playback Lifecycle & Overlap Prevention
- **Strict Single-Audio Rule:** Never allow overlapping voices. Clicking a new speech button or transitioning between sections (`nextSection`, `prevSection`, or route exit) immediately calls `window.speechSynthesis.cancel()`.
- **Component Lifecycle:** Active utterances are automatically canceled on unmount or tab visibility change.

### 4. KidsHeader Integration & Background Music Ducking
- **Dedicated Voice Toggle:** Add a pixel-art speech toggle `[🗣️/🔇]` button to `KidsHeader` next to the music toggle button. Persist preference to `localStorage` under `kids-voice-enabled` (defaults to `true`).
- **Audio Ducking:** While speech is actively uttering, temporarily duck background music volume to 20% of the user's configured volume; smoothly restore normal volume when speech ends or is canceled.

## Deferred Ideas
- None (all scoped items within milestone bounds).
