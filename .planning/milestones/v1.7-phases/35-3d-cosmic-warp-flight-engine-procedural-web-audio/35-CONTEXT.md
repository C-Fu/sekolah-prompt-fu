# Phase 35: 3D Cosmic Warp Flight Engine & Procedural Web Audio - Context

## Executive Summary
This phase builds a self-contained, accessible, bidirectional fullscreen Three.js cosmic warp flight transition overlay (`CosmicWarpOverlay`) with real-time procedural Web Audio sound synthesis, single-click skip controls, and reduced-motion bypass.

## Decisions & User Preferences
1. **Warp Duration:** Default duration is 1.8 seconds (0.4s charge-up, 1.0s hyperdrive star-streak, 0.4s deceleration).
2. **Permanent Disable & Skip Controls:**
   - Always display a prominent visible `≥44×44px` "Langkau / Skip" button and listen for the `Escape` key.
   - Provide a toggle in Planetary HUD and inside the overlay/settings to disable warp cutscenes permanently (`localStorage['kids-warp-enabled']`).
3. **Reduced Motion Accessibility:**
   - When `prefers-reduced-motion` is active or `kids-warp-enabled` is false, completely bypass the Three.js star-streak canvas in favor of an instantaneous crossfade (<150ms).
4. **Procedural Web Audio Engine:**
   - 0 KB audio file downloads.
   - Dual-oscillator pitch ramp (warp charge), lowpass-filtered Brownian noise with LFO (thruster rumble), and resonant bandpass noise sweep (hyperspace whoosh).
   - AudioContext resumption on synchronous user interaction.
   - Audio ducking: immediately stop active Web Speech narration (`speechSynthesis.cancel()`) and duck background music to 20% during warp, restoring to 100% on arrival.
5. **GPU & Memory Protection:**
   - Star particles capped at $\le 2000$.
   - `devicePixelRatio` clamped to 1.5.
   - Clean disposal on unmount (`geometry.dispose()`, `material.dispose()`, `renderer.dispose()`, `renderer.forceContextLoss()`).

## Requirements Covered
- `WARP-01`: Bidirectional Three.js cosmic warp flight transition overlay with destination tinting.
- `WARP-02`: Procedural Web Audio API sound effects with 0 KB audio files, speech cancellation, and music ducking.
- `WARP-03`: 1-click skip button, `Escape` key handler, and `prefers-reduced-motion` instant jump.
