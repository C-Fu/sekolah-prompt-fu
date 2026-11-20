---
phase: 30-web-speech-audio-engine-read-aloud-ui-integration
plan: 02
status: complete
subsystem: audio-speech-ui
tags:
  - web-speech-api
  - read-aloud
  - interactive-ui
  - accessibility
  - peromfu-aura
requires:
  - 30-01
provides:
  - interactive read-aloud speaker button in Peromfu speech bubbles (src/components/kids/elements/character-guide.tsx)
  - animated pulsating sound-wave aura on Peromfu during narration (D-05)
  - read-along visual text highlight when running in silent visual-only mode (D-01)
  - accessible read-aloud control and polite ARIA status region in Section stage header (src/components/kids/layout/level-content-wrapper.tsx)
  - zero audio overlap slide transition cancellation across level stages (src/components/kids/elements/level-slides.tsx)
  - pixel-art VoiceButton toggle in KidsHeader desktop navbar and mobile menu (src/components/kids/layout/kids-header.tsx)
  - comprehensive speech UI integration test suite (src/__tests__/kids/speech-ui.test.tsx)
affects:
  - src/components/kids/elements/character-guide.tsx
  - src/components/kids/elements/story-scene.tsx
  - src/components/kids/layout/level-content-wrapper.tsx
  - src/components/kids/elements/level-slides.tsx
  - src/components/kids/layout/kids-header.tsx
  - messages/en.json
  - messages/ms.json
tech-stack:
  added: []
  patterns:
    - DOM/React plain-text extraction stripping emojis and markdown (T-30-04)
    - Deterministic active narrator identification via currentText tracking
    - ARIA live region status announcements for assistive technologies (D-06)
    - Slide transition and unmount speech cancellation ensuring strict single-audio rule (D-07, D-08)
    - Pixel-art SVG speech toggle matching 44px accessible touch target (D-06, D-09)
key-files:
  created:
    - src/__tests__/kids/speech-ui.test.tsx
  modified:
    - src/components/kids/elements/character-guide.tsx
    - src/components/kids/elements/story-scene.tsx
    - src/components/kids/layout/level-content-wrapper.tsx
    - src/components/kids/elements/level-slides.tsx
    - src/components/kids/layout/kids-header.tsx
    - src/components/kids/providers/speech-context.tsx
    - src/lib/kids/speech.ts
    - messages/en.json
    - messages/ms.json
decisions:
  - "D-04 / D-06: Provide accessible speaker buttons with localized action names ('Dengar arahan' / 'Listen to instructions', 'Berhenti' / 'Stop') across Peromfu speech bubbles, story panels, and stage headers."
  - "D-05: Render an animated pulsating sound-wave aura (animate-pulse and animate-ping ring) around the Peromfu avatar during active narration."
  - "D-07 / D-08: Halt active speech immediately upon section navigation (Next, Prev, dot clicks) or component unmount to prevent audio collision across slide transitions."
  - "D-09: Embed pixel-art VoiceButton into KidsHeader desktop navbar and mobile dropdown menu toggling kids-voice-enabled preference in localStorage."
actuals:
  tokens: 10157
  tasks: 3
  commits: 3
  plan_head_before: 38fc3c5cc94ec7f5a3e0fa1328a4626f835240c2
  plan_head_after: 02696bbd59c4d1770e2615ab626fd907c14daaaa
---

# Phase 30 Plan 02: Read-Aloud UI Integration Summary

Interactive kid-friendly read-aloud controls integrated across Peromfu speech bubbles, story scene panels, stage instruction headers, and KidsHeader with pulsating sound-wave feedback and slide-transition audio cancellation.

## Overview

Plan 30-02 delivers the complete user interface layer for Sekolah Prompt-Fu's client-side speech narration system:
1. **Peromfu Speech-Bubble & Story Panels (`character-guide.tsx`, `story-scene.tsx`):** Built recursive `extractTextContent` helper that cleans React and MDX child nodes into sanitized plain text, removing decorative emojis and markdown syntax per T-30-04. Embedded accessible read-aloud buttons with 44px touch targets and localized action labels (`"Dengar arahan"` / `"Listen to instructions"`, `"Berhenti"` / `"Stop"`) per D-04 and D-06. Rendered an animated pulsating sound-wave aura (`animate-pulse` and `animate-ping`) around the Peromfu avatar during active playback per D-05. Activated visual read-along text highlighting during silent visual-only mode when running in Malay without a device Malay voice per D-01.
2. **Stage Context Header & Slide Cancellation (`level-content-wrapper.tsx`, `level-slides.tsx`):** Mounted an accessible speaker button in the active section context header with polite ARIA live status region (`role="status"`, `aria-live="polite"`). Enforced strict single-audio rule (D-07, D-08): advancing or reversing slides via Next/Prev buttons, clicking progress dots, or unmounting cleanly cancels any pending speech synthesis.
3. **KidsHeader Voice Toggle (`kids-header.tsx`, `messages/*.json`):** Created `PixelVoiceOn` and `PixelVoiceOff` pixel-art SVGs and implemented `VoiceButton` with accessible touch targets (min 44px) and bilingual labels (`"Buka suara"` / `"Tutup suara"`, `"Enable voice"` / `"Mute voice"`). Integrated `VoiceButton` into both the desktop navigation bar and the mobile dropdown menu.
4. **Comprehensive Automated Test Coverage (`src/__tests__/kids/speech-ui.test.tsx`):** Authored 8 integration tests covering Peromfu speech triggers, pulsating aura, silent visual highlight mode, story panels, stage header ARIA announcements, slide navigation cancellation, and KidsHeader toggle persistence. All 431 test suite tests and full NFR-2 verification passed cleanly.

## Tasks Executed

| Task | Type | Description | Commit | Files |
|------|------|-------------|--------|-------|
| 1 | auto | Peromfu Speech-Bubble Read-Aloud & Pulsating Aura | `a3762745` | `src/lib/kids/speech.ts`, `src/components/kids/providers/speech-context.tsx`, `src/components/kids/elements/character-guide.tsx`, `src/components/kids/elements/story-scene.tsx`, `src/__tests__/kids/speech-ui.test.tsx` |
| 2 | auto | Section Stage Header Speaker Control & Slide Transition Cancellation | `9713d964` | `src/components/kids/layout/level-content-wrapper.tsx`, `src/components/kids/elements/level-slides.tsx`, `src/__tests__/kids/speech-ui.test.tsx` |
| 3 | auto | KidsHeader VoiceButton Toggle & Comprehensive UI Integration Suite | `02696bbd` | `src/components/kids/layout/kids-header.tsx`, `messages/en.json`, `messages/ms.json`, `src/__tests__/kids/speech-ui.test.tsx` |

## Key Decisions

- **D-04 / D-06: Accessible Multi-Point Read-Aloud Controls:** Positioned speaker buttons at high-value dialogue surfaces (Peromfu speech bubbles, story panels, stage headers) with touch targets matching 44px minimum sizing and explicit action labels reflecting toggle state (`"Dengar arahan"` vs `"Berhenti"`).
- **D-05: Pulsating Aura Feedback:** Peromfu avatar renders an animated golden ring aura (`ring-4 ring-yellow-400 animate-pulse`) and sound wave ripple (`animate-ping`) when actively narrating.
- **D-07 / D-08: Zero Audio Overlap on Transitions:** Navigation between lesson slides immediately stops active speech so audio from a previous slide never bleeds into a new stage.
- **D-09: Pixel-Art VoiceButton in KidsHeader:** Synchronized global speech preference toggle with localStorage `kids-voice-enabled` across desktop and mobile headers.

## Deviations from Plan

None - plan executed exactly as written.

## Self-Check: PASSED

1. Created files exist:
   - `src/__tests__/kids/speech-ui.test.tsx`: FOUND
2. Commits exist:
   - `a3762745`: FOUND
   - `9713d964`: FOUND
   - `02696bbd`: FOUND
3. Automated test verification:
   - `npx vitest run src/__tests__/kids/speech-ui.test.tsx`: 8 passed
   - `npx vitest run src/__tests__/kids/speech-engine.test.ts src/__tests__/kids/speech-header.test.tsx src/__tests__/kids/speech-ui.test.tsx`: 38 passed
   - `npm test`: 35 test files passed, 431 tests passed
   - `npm run verify`: NFR-2 certified cleanly (tsc, vitest, 27 routes, static media)
