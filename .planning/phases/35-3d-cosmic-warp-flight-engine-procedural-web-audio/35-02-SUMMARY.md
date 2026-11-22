---
phase: 35-3d-cosmic-warp-flight-engine-procedural-web-audio
plan: 02
subsystem: ui-transitions
tags:
  - threejs
  - webgl
  - transitions
  - accessibility
  - audio-coordination
dependency_graph:
  requires:
    - 35-01
  provides:
    - CosmicWarpOverlay
    - WARP_STORAGE_KEY
  affects:
    - src/components/kids/transitions/cosmic-warp-overlay.tsx
    - src/__tests__/kids/cosmic-warp-overlay.test.tsx
tech_stack:
  added: []
  patterns:
    - Three.js LineSegments with dynamic coordinate recycling along Z-axis
    - Relativistic camera FOV dilation (50° -> 105° -> 50°)
    - Dynamic destination planet accent color vertex tinting
    - Strict GPU cleanup (geometry.dispose, material.dispose, renderer.dispose, renderer.forceContextLoss)
    - WCAG 2.3.3 reduced motion and localStorage cutscene bypass
    - Accessible >=44x44px skip button with keyboard Escape shortcut
key_files:
  created:
    - src/components/kids/transitions/cosmic-warp-overlay.tsx
    - src/__tests__/kids/cosmic-warp-overlay.test.tsx
  modified: []
decisions:
  - "Used React Portal to document.body with SSR-safe mounted check for high z-index overlay stacking context isolation"
  - "Integrated playWarpSound procedural Web Audio synthesis with background music ducking (20%) and cancelSpeech() TTS cancellation"
  - "Enforced WCAG 2.3.3 vestibular safety by skipping 3D canvas and sound when prefersReducedMotion or localStorage['kids-warp-enabled'] === false"
metrics:
  duration: 4m
  completed_date: "2026-11-22"
status: complete
actuals:
  tokens: 42000
  tasks: 2
  commits: 2
plan_head_before: bdea0df0
plan_head_after: de41cc6c
---

# Phase 35 Plan 02: 3D Cosmic Warp Flight Engine Overlay Summary

Delivered the fullscreen Three.js cosmic warp transition overlay (`CosmicWarpOverlay`) with relativistic starfield line segments, camera FOV dilation, destination planet color tinting, WCAG 2.3.3 vestibular accessibility bypass, accessible skip controls, and strict GPU resource disposal.

## Key Changes

1. **CosmicWarpOverlay Component (`src/components/kids/transitions/cosmic-warp-overlay.tsx`)**:
   - Implemented `CosmicWarpOverlay` with props `isOpen`, `direction` (`departure` | `arrival`), `destinationName`, `destinationColor`, `onComplete`, and `className`.
   - Rendered via React Portal directly into `document.body` with deep cosmic void backdrop (`#020617`), `role="dialog"`, and `aria-modal="true"`.
   - Starfield rendering uses `THREE.LineSegments` capped at 1500 stars with dynamic head/tail stretching along the Z-axis.
   - Relativistic camera FOV dilation dynamically scales camera FOV from 50° to 105° during acceleration, sustains through hyperdrive, and restores to 50° during orbital deceleration.
   - Interpolates star vertex colors from icy white (`#E0F2FE`) towards the destination planet's accent color (e.g. Mars `#EF4444`, Neptune `#38BDF8`).
   - Integrated procedural sound playback via `playWarpSound()`, background music ducking to 20% via `useMusicContext().setDucked(true)`, and TTS speech narration cancellation via `cancelSpeech()`.
   - Bypasses 3D canvas and sound in favor of an instant `<150ms` crossfade jump when `prefers-reduced-motion` is active or `localStorage['kids-warp-enabled'] === 'false'`.
   - Accessible skip button with minimum `44x44px` touch target (`min-h-[44px] min-w-[44px]`), "Langkau / Skip" label, and `Esc` indicator.
   - Bound global `Escape` key listener to trigger immediate transition completion.
   - Strict cleanup on unmount: cancels RAF, disposes buffer geometry and material, disposes renderer, triggers `renderer.forceContextLoss()`, restores background music volume, and stops procedural audio with a 50ms smooth exponential ramp down.

2. **Integration Test Suite (`src/__tests__/kids/cosmic-warp-overlay.test.tsx`)**:
   - 9 test cases covering 100% of the component lifecycle, accessibility, and WebGL lifecycle.
   - Tested null render when `isOpen=false`.
   - Tested full scene mounting, sound invocation, speech cancellation, and music ducking.
   - Tested `>=44x44px` skip button and click handler.
   - Tested `Escape` key listener.
   - Tested `prefers-reduced-motion` instant jump bypass without WebGL/sound initialization.
   - Tested `localStorage['kids-warp-enabled'] === 'false'` permanent disable bypass.
   - Tested GPU resource disposal on unmount (`geometry.dispose()`, `material.dispose()`, `renderer.dispose()`, `renderer.forceContextLoss()`, audio reset).
   - Tested vertex color buffer attributes containing destination tinting.
   - Tested arrival vs departure telemetry banner rendering.

## Verification

- `npx vitest run src/__tests__/kids/cosmic-warp-overlay.test.tsx`: 9/9 passed.
- `npx vitest run src/__tests__/kids/sound-engine.test.ts`: 9/9 passed.
- `npx tsc --noEmit`: 0 diagnostics.
- `npm run check:closure`: Passed cleanly.

## Deviations from Plan

- Minor timing optimization: Initialized `warpEnabled` state with a lazy initializer reading `localStorage.getItem` immediately during component construction to prevent an initial frame flash before the `useEffect` sync.

## Self-Check: PASSED
- FOUND: `src/components/kids/transitions/cosmic-warp-overlay.tsx`
- FOUND: `src/__tests__/kids/cosmic-warp-overlay.test.tsx`
- FOUND commit `386801a7`: feat(35-02): implement CosmicWarpOverlay component
- FOUND commit `de41cc6c`: test(35-02): add unit and integration test suite for CosmicWarpOverlay
