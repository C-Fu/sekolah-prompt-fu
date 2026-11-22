# Phase 35: 3D Cosmic Warp Flight Engine & Procedural Web Audio - Research

**Researched:** 2026-11-22  
**Domain:** Three.js Starfield Warp Transition, Procedural Web Audio Synthesis, WebGL Lifecycle & Vestibular Accessibility  
**Confidence:** HIGH  

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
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

### The Agent's Discretion
- Visual styling of warp lines: use `THREE.LineSegments` with dynamic coordinate recycling along the Z-axis, updating positions buffer attribute on each animation frame.
- Color tinting algorithm: blend base star color (`#E0F2FE` / icy white) toward destination planet accent color (`accentColor` from `planets.ts`, e.g. Mars `#EF4444`, Saturn `#F59E0B`, Neptune `#38BDF8`).
- Procedural audio node graph architecture: audio helper functions in `src/lib/kids/sound.ts` with singleton lazy `AudioContext` and fire-and-forget fallback when blocked.

### Deferred Ideas (OUT OF SCOPE)
- Pre-rendered MP4/WebM video cutscenes (prohibited due to repository size and mobile latency).
- Pre-recorded MP3/WAV SFX files (prohibited to keep static export bundle 0 KB for SFX).
- Direct HUD / Level Complete wiring (this phase creates the self-contained engine and components; Phase 38 wires cartography triggers and navigation routing).
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| **WARP-01** | Bidirectional Three.js cosmic warp overlay with starfield acceleration, camera FOV expansion (50° to 105°), destination color tinting, arrival deceleration. | LineSegments starfield particle buffer with Z-velocity advancement, PerspectiveCamera FOV interpolation ($50^\circ \to 105^\circ \to 50^\circ$), color interpolation with planet hex colors, and bidirectional choreography (`departure` vs `arrival`). |
| **WARP-02** | Procedural Web Audio API sound synthesis (warp charge, thruster rumble, hyperdrive whoosh) with 0 KB audio files, speech cancellation, and 20% music ducking. | Native browser `AudioContext` with `OscillatorNode`, looping White/Brownian noise buffer node, `BiquadFilterNode` sweeps, synchronous unlock on user gesture, `cancelSpeech()` invocation, and `useMusicContext().setDucked(true/false)`. |
| **WARP-03** | 1-click skip button (>=44x44px), Escape key listener, and prefers-reduced-motion / localStorage instant bypass. | Fixed portal overlay with visible $\ge 44 \times 44\text{px}$ skip button (`min-h-[44px] min-w-[44px]`), `keydown` Escape handler, `useReducedMotion()` detection, and `localStorage.getItem('kids-warp-enabled')` instant bypass (<150ms). |
</phase_requirements>

---

## Summary

Phase 35 delivers the 3D cinematic core of Milestone v1.7: a bidirectional, fullscreen Three.js starfield warp transition overlay (`CosmicWarpOverlay`) paired with a 100% procedural Web Audio sound synthesis engine (`sound.ts`). The system creates a sense of tactile velocity when traveling between planetary cartography and lesson missions without requiring any external video assets or audio files (0 KB download footprint).

The flight transition is bidirectional: **departure** accelerates from rest into relativistic star-streaks as the camera FOV expands from $50^\circ$ to $105^\circ$, while **arrival** decelerates from hyperdrive velocity back to orbital stillness. Star particles are dynamically tinted with the destination planet's canonical hex code (e.g. crimson `#EF4444` for Mars, golden amber `#F59E0B` for Saturn).

Accessibility and stability are first-class architectural constraints. The overlay enforces WCAG 2.2 Success Criterion 2.3.3 by bypassing the 3D canvas and frequency sweeps when `prefers-reduced-motion` is active or when cutscenes are permanently disabled via `kids-warp-enabled=false`. It also mounts a persistent $\ge 44 \times 44\text{px}$ "Langkau / Skip" button and listens for the `Escape` key. To prevent mobile WebGL crashes (`webglcontextlost`), the overlay limits particle counts to $\le 2000$, clamps `devicePixelRatio` to 1.5, and executes strict GPU cleanup (`geometry.dispose()`, `material.dispose()`, `renderer.dispose()`, and `renderer.forceContextLoss()`) on unmount.

**Primary recommendation:** Build `src/lib/kids/sound.ts` with procedural Web Audio synthesis and `src/components/kids/transitions/cosmic-warp-overlay.tsx` using native Three.js `LineSegments` and coordinate recycling, fully covered by Vitest tests mocking WebGL and Web Audio lifecycles.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| 3D Starfield Warp Canvas | Browser (Client) | — | Real-time WebGL rendering via Three.js with requestAnimationFrame loop. |
| Camera FOV & Particle Coordinates | Browser (Client) | — | Perspective projection updates and Float32Array vertex position advancement. |
| Procedural Sound Synthesis | Browser (Client) | — | Real-time audio graph execution using browser-native Web Audio API (`AudioContext`). |
| Audio Priority Ducking & Speech Cancel | Browser (Client) | React Context | Coordinates with `SpeechProvider` (`cancelSpeech()`) and `MusicProvider` (`setDucked`). |
| Skip Control & Keyboard Listener | Browser (Client) | — | Native DOM click and `keydown` (`Escape`) event handlers in React overlay. |
| Reduced Motion & Bypass State | Browser (Client) | LocalStorage | Queries `useReducedMotion()` and `localStorage['kids-warp-enabled']` for instant jump. |

---

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `three` | `^0.187.0` [VERIFIED: package.json:41] | 3D WebGL starfield rendering, geometry, camera FOV dilation | Already installed in project; rock-solid performance without heavy R3F wrapper overhead. |
| Web Audio API | Browser Native | Real-time procedural audio synthesis (0 KB downloads) | Standard across all modern browsers; eliminates audio asset bandwidth and fetch latency. |
| `react` | `19.2.0` [VERIFIED: package.json:36] | Overlay component lifecycle, DOM event bindings, hooks | Project's core UI framework. |
| `lucide-react` | `^0.556.0` [VERIFIED: package.json:32] | Skip and fast-forward icon glyphs | Project's standard icon library. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `useReducedMotion` | In-repo (`src/hooks/use-reduced-motion.ts:9-35`) | OS accessibility preference detection | Detecting `(prefers-reduced-motion: reduce)` to bypass warp animations. |
| `cancelSpeech` | In-repo (`src/lib/kids/speech.ts:191-196`) | Immediate speech synthesis abort | Cancelling active narration when warp initiates. |
| `useMusicContext` | In-repo (`src/components/kids/layout/background-music.tsx:34-36`) | Music volume ducking | Calling `setDucked(true)` on warp start and `setDucked(false)` on completion. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Three.js `LineSegments` | `@react-three/fiber` | R3F adds 60+ KB bundle weight and extra abstraction layers for a simple 1.8s ephemeral overlay. |
| Procedural Web Audio | MP3 / WAV audio files | Static audio files add 200–500 KB per sound and suffer from network fetch latency and cache invalidation issues. |
| WebGL Canvas | CSS 3D transforms / Canvas 2D | CSS transforms stutter with 2000 radial streaks and lack relativistic camera FOV dilation. |

---

## Package Legitimacy Audit

No external packages are being installed for Phase 35. All capabilities rely on existing in-repo dependencies (`three`, `react`, `lucide-react`) and native Web standards (`WebGL2`, `Web Audio API`).

---

## Architecture Patterns

### System Architecture Diagram

```mermaid
flowchart TD
    subgraph Trigger ["Trigger Points"]
        HUD[Planetary HUD 'Mula Misi']
        LVL[LevelComplete 'Kembali ke Orbit']
    end

    subgraph OverlayState ["CosmicWarpOverlay (React Portal)"]
        Mount[Mount & Check Bypass]
        Check{"prefers-reduced-motion OR kids-warp-enabled === false?"}
        Mount --> Check
        Check -->|Yes| InstantJump[Instant Crossfade < 150ms]
        Check -->|No| InitWarp[Init Three.js & Web Audio]
    end

    subgraph AudioEngine ["Web Audio Synthesis (sound.ts)"]
        InitWarp --> PlaySFX[playWarpSound]
        PlaySFX --> StopTTS[cancelSpeech - D-07]
        PlaySFX --> DuckMusic[setDucked true - 20% vol]
        PlaySFX --> Nodes["Audio Nodes:<br/>1. Dual Osc Pitch Ramp (Charge)<br/>2. Brownian Lowpass Noise (Rumble)<br/>3. Resonant Bandpass Sweep (Whoosh)"]
    end

    subgraph WebGLPipeline ["Three.js Starfield Pipeline"]
        InitWarp --> SetupScene["Create WebGLRenderer, PerspectiveCamera, Scene"]
        SetupScene --> BufferAlloc["Pre-allocate LineSegments (<=2000 stars)<br/>Float32Array [x1,y1,z1, x2,y2,z2]"]
        BufferAlloc --> RAF[requestAnimationFrame Loop]
        RAF --> Animate["1. Advance Z coords (streak lines)<br/>2. Expand FOV 50 -> 105 deg<br/>3. Blend vertex colors to target accent"]
    end

    subgraph ExitGate ["Completion / Skip Gate"]
        InstantJump --> OnComplete[onComplete Callback]
        RAF --> TimedEnd["T = 1.8s (or Skip Click / Escape)"]
        TimedEnd --> Teardown["1. Cancel RAF<br/>2. Dispose Geometry & Material<br/>3. Dispose Renderer & forceContextLoss<br/>4. setDucked false<br/>5. Trigger onComplete"]
        OnComplete --> Unmount[Overlay Unmounts]
    end

    Trigger --> Mount
```

### Recommended Project Structure
```
src/
├── components/
│   └── kids/
│       └── transitions/
│           ├── cosmic-warp-overlay.tsx       # Fullscreen Three.js warp transition component
│           └── warp-toggle-button.tsx         # Quick setting toggle for permanent disable
├── lib/
│   └── kids/
│       └── sound.ts                          # Procedural Web Audio engine & sound effects
└── __tests__/
    └── kids/
        ├── cosmic-warp-overlay.test.tsx      # Unit & integration tests for warp overlay
        └── sound-engine.test.ts              # Unit tests for Web Audio synthesis
```

### Pattern 1: Ephemeral WebGL Overlay with Aggressive Disposal
**What:** The warp overlay renders Three.js inside a fixed, high z-index overlay (`z-[9999]`) and unmounts upon completion. On cleanup, it disposes geometries, materials, cancels RAF, and invokes `renderer.forceContextLoss()`.  
**When to use:** Short-lived cutscenes or transitions in WebGL apps to prevent GPU memory leaks and context exhaustion on mobile devices.  
**Example:**
```typescript
// Verified pattern based on PlanetaryCanvas in src/components/kids/planets/planetary-canvas.tsx:151-185
useEffect(() => {
  if (isBypassed) {
    onComplete();
    return;
  }

  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  containerRef.current?.appendChild(renderer.domElement);

  // ... setup scene, camera, star line segments ...

  return () => {
    cancelAnimationFrame(animationFrameId);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    if (renderer.domElement && containerRef.current?.contains(renderer.domElement)) {
      containerRef.current.removeChild(renderer.domElement);
    }
  };
}, [isBypassed]);
```

### Pattern 2: Procedural Audio Node Graph with Smooth Ramp-Down
**What:** Synthesizing complex cinematic sound using native nodes without external files. Gain nodes are ramped down smoothly using `exponentialRampToValueAtTime` to prevent speaker pops/clicks.  
**When to use:** All warp sound effects (charge, rumble, whoosh).  
**Example:**
```typescript
// Verified Web Audio API pattern
export function playWarpSound(direction: 'departure' | 'arrival' = 'departure', duration: number = 1.8) {
  const ctx = getAudioContext();
  if (!ctx || ctx.state === 'suspended') return;

  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.connect(ctx.destination);
  masterGain.gain.setValueAtTime(0.001, now);
  masterGain.gain.linearRampToValueAtTime(0.4, now + 0.3);
  masterGain.gain.setValueAtTime(0.4, now + duration - 0.3);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  // 1. Dual-oscillator pitch ramp (warp charge)
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc2.type = 'triangle';
  
  if (direction === 'departure') {
    osc1.frequency.setValueAtTime(65, now);
    osc1.frequency.exponentialRampToValueAtTime(880, now + duration * 0.8);
    osc2.frequency.setValueAtTime(130, now);
    osc2.frequency.exponentialRampToValueAtTime(1760, now + duration * 0.8);
  } else {
    osc1.frequency.setValueAtTime(880, now);
    osc1.frequency.exponentialRampToValueAtTime(65, now + duration * 0.8);
    osc2.frequency.setValueAtTime(1760, now);
    osc2.frequency.exponentialRampToValueAtTime(130, now + duration * 0.8);
  }

  osc1.connect(masterGain);
  osc2.connect(masterGain);
  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration);
  osc2.stop(now + duration);
}
```

### Pattern 3: LineSegments Starfield Streak Geometry
**What:** Representing stars not as static points, but as line pairs `[head, tail]` in a single `BufferGeometry`. As the camera moves forward or stars move backward along the Z axis, the streak length scales proportionally with speed.  
**When to use:** Hyperdrive starfield effect.  
**Example:**
```typescript
const STAR_COUNT = 1500; // Capped <= 2000
const positions = new Float32Array(STAR_COUNT * 6); // 2 vertices per line (x,y,z)
const colors = new Float32Array(STAR_COUNT * 6);

// Pre-populate star coordinates in cylinder / frustum
for (let i = 0; i < STAR_COUNT; i++) {
  const i6 = i * 6;
  const x = (Math.random() - 0.5) * 1000;
  const y = (Math.random() - 0.5) * 1000;
  const z = -Math.random() * 2000;
  // Tail vertex
  positions[i6] = x;
  positions[i6 + 1] = y;
  positions[i6 + 2] = z;
  // Head vertex
  positions[i6 + 3] = x;
  positions[i6 + 4] = y;
  positions[i6 + 5] = z;
}
```

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Sound Files | Bundled MP3 / WAV audio assets | Procedural Web Audio API synthesis | Keeps 0 KB audio bundle; zero network latency or 404 cache failures on static export. |
| Canvas 3D Maths | Custom matrix perspective transforms | Three.js `PerspectiveCamera` & `BufferGeometry` | Three.js handles frustum culling, projection matrix calculation, and WebGL state management. |
| Motion Media Query | Custom window resize / matchMedia parsing | `useReducedMotion()` hook | Already tested and verified in `src/hooks/use-reduced-motion.ts:9-35`. |
| Speech Interruption | Custom speech synthesis tracking | `cancelSpeech()` in `src/lib/kids/speech.ts` | Correctly clears active utterance references and releases Chromium speech synthesis locks. |

---

## Common Pitfalls

### Pitfall 1: Concurrent WebGL Context Exhaustion & iOS Safari Crash
**What goes wrong:** Mounting `CosmicWarpOverlay` on top of an active `PlanetaryCanvas` creates two active WebGL contexts. Mobile browsers (especially iOS Safari) limit active contexts to 8-16 and drop existing contexts (`webglcontextlost`) when memory pressure rises, crashing the app.  
**Why it happens:** WebGL contexts are heavy GPU objects. If multiple canvases run render loops simultaneously, mobile GPUs choke.  
**How to avoid:**
1. Keep star particles $\le 2000$ (default 1500).
2. Set `antialias: false` on the warp canvas.
3. Clamp `devicePixelRatio` to $\le 1.5$.
4. Call `renderer.forceContextLoss()` and dispose all geometries/materials immediately upon completion or skip.
**Warning signs:** Warning in console: `WARNING: Too many active WebGL contexts. Oldest context will be lost.`

### Pitfall 2: iOS Safari Autoplay Lock & Web Audio Silence
**What goes wrong:** Browsers block audio playback unless initiated within a direct user interaction call stack. If audio is initialized inside an asynchronous timer (`setTimeout`) or after an `await`, the sound fails silently.  
**Why it happens:** Browser autoplay policies require synchronous user interaction to transition `AudioContext.state` from `'suspended'` to `'running'`.  
**How to avoid:**
1. Export a synchronous `unlockAudio()` helper in `src/lib/kids/sound.ts`.
2. When the user clicks "Mula Misi" or "Langkau / Skip", call `unlockAudio()` or `playWarpSound()` synchronously in the click handler before any asynchronous dispatch.
**Warning signs:** `AudioContext was not allowed to start. It must be resumed (or created) after a user gesture on the page.`

### Pitfall 3: Audio Click/Pop on Abrupt Cutscene Stop
**What goes wrong:** When the user clicks the "Skip" button or presses `Escape`, abruptly stopping oscillators causes an audible click or DC offset pop in the speakers.  
**Why it happens:** Instantly discontinuing a waveform at a non-zero voltage causes a high-frequency acoustic transient.  
**How to avoid:**
Always ramp master gain to near-zero (`gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05)`) before calling `osc.stop()`.

### Pitfall 4: Vestibular Vertigo / Motion Sickness (WCAG 2.3.3)
**What goes wrong:** Hyperdrive starfield acceleration and rapid camera FOV widening can cause nausea, dizziness, or migraines in children with vestibular disorders.  
**Why it happens:** Fast radial optical flow mimics intense physical acceleration.  
**How to avoid:**
1. Check `useReducedMotion()`.
2. Check `localStorage.getItem('kids-warp-enabled') === 'false'`.
3. If either is true, do not mount or run the Three.js canvas; immediately perform a subtle 100ms fade and invoke `onComplete()`.
4. Provide a prominent skip button ($\ge 44 \times 44\text{px}$) and bind `Escape` key.

---

## Code Examples

### 1. Procedural Web Audio Engine (`src/lib/kids/sound.ts`)
```typescript
// Verified native Web Audio API implementation
let audioCtx: AudioContext | null = null;

export function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

/**
 * Procedural noise buffer generator (White/Brownian).
 */
function createNoiseBuffer(ctx: AudioContext, seconds: number = 2): AudioBuffer {
  const bufferSize = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    // Simple Brownian integration for warm engine rumble
    data[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = data[i];
    data[i] *= 3.5; // Gain compensation
  }
  return buffer;
}

export interface WarpSoundOptions {
  direction?: 'departure' | 'arrival';
  duration?: number;
}

export function playWarpSound(options: WarpSoundOptions = {}): () => void {
  const { direction = 'departure', duration = 1.8 } = options;
  const ctx = getAudioContext();
  if (!ctx) return () => {};

  unlockAudio();
  const now = ctx.currentTime;

  const masterGain = ctx.createGain();
  masterGain.connect(ctx.destination);
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.3, now + 0.2);
  masterGain.gain.setValueAtTime(0.3, now + Math.max(0.2, duration - 0.3));
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  // 1. Dual-oscillator warp pitch ramp
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc2.type = 'triangle';

  const [startFreq1, endFreq1] = direction === 'departure' ? [55, 880] : [880, 55];
  const [startFreq2, endFreq2] = direction === 'departure' ? [110, 1760] : [1760, 110];

  osc1.frequency.setValueAtTime(startFreq1, now);
  osc1.frequency.exponentialRampToValueAtTime(endFreq1, now + duration * 0.85);
  osc2.frequency.setValueAtTime(startFreq2, now);
  osc2.frequency.exponentialRampToValueAtTime(endFreq2, now + duration * 0.85);

  osc1.connect(masterGain);
  osc2.connect(masterGain);
  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration);
  osc2.stop(now + duration);

  // 2. Filtered noise thruster rumble / whoosh
  const noiseBuffer = createNoiseBuffer(ctx, duration);
  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 3.0;
  const [startCutoff, endCutoff] = direction === 'departure' ? [120, 2400] : [2400, 120];
  filter.frequency.setValueAtTime(startCutoff, now);
  filter.frequency.exponentialRampToValueAtTime(endCutoff, now + duration * 0.9);

  noiseSource.connect(filter);
  filter.connect(masterGain);
  noiseSource.start(now);
  noiseSource.stop(now + duration);

  // Return stop function with soft ramp-down to prevent pops on skip
  return () => {
    try {
      const stopNow = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(stopNow);
      masterGain.gain.setValueAtTime(masterGain.gain.value, stopNow);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, stopNow + 0.05);
      setTimeout(() => {
        try {
          osc1.stop();
          osc2.stop();
          noiseSource.stop();
          masterGain.disconnect();
        } catch (_) {}
      }, 60);
    } catch (_) {}
  };
}
```

### 2. Cosmic Warp Overlay Component Skeleton (`src/components/kids/transitions/cosmic-warp-overlay.tsx`)
```typescript
'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { FastForward, X } from 'lucide-react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { playWarpSound } from '@/lib/kids/sound';
import { cancelSpeech } from '@/lib/kids/speech';
import { useMusicContext } from '@/components/kids/layout/background-music';

export interface CosmicWarpOverlayProps {
  isOpen: boolean;
  direction?: 'departure' | 'arrival';
  destinationName?: string;
  destinationColor?: string; // e.g. '#EF4444' for Mars
  onComplete: () => void;
  className?: string;
}

export const WARP_STORAGE_KEY = 'kids-warp-enabled';

export function CosmicWarpOverlay({
  isOpen,
  direction = 'departure',
  destinationName,
  destinationColor = '#38BDF8',
  onComplete,
  className = '',
}: CosmicWarpOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const musicCtx = useMusicContext();
  const [warpEnabled, setWarpEnabled] = useState(true);

  // Sync preference from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(WARP_STORAGE_KEY);
      if (saved !== null) {
        setWarpEnabled(saved === 'true');
      }
    }
  }, []);

  const shouldBypass = prefersReducedMotion || !warpEnabled;

  const handleSkip = useCallback(() => {
    onComplete();
  }, [onComplete]);

  // Escape key listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleSkip]);

  // Main Three.js & Audio animation lifecycle
  useEffect(() => {
    if (!isOpen) return;

    if (shouldBypass) {
      const timer = setTimeout(() => {
        onComplete();
      }, 100);
      return () => clearTimeout(timer);
    }

    // Cancel speech and duck music
    cancelSpeech();
    musicCtx?.setDucked(true);

    // Start procedural sound
    const stopSound = playWarpSound({ direction, duration: 1.8 });

    // WebGL Scene setup
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617); // Deep cosmic void

    const width = window.innerWidth;
    const height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 2000);
    camera.position.set(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Particle setup: LineSegments with capped count
    const STAR_COUNT = 1500;
    const positions = new Float32Array(STAR_COUNT * 6);
    const colors = new Float32Array(STAR_COUNT * 6);

    const baseColor = new THREE.Color(0xe0f2fe);
    const destColor = new THREE.Color(destinationColor);

    const starZSpeed = new Float32Array(STAR_COUNT);
    for (let i = 0; i < STAR_COUNT; i++) {
      const i6 = i * 6;
      const x = (Math.random() - 0.5) * 1200;
      const y = (Math.random() - 0.5) * 1200;
      const z = -Math.random() * 1500;
      positions[i6] = x;
      positions[i6 + 1] = y;
      positions[i6 + 2] = z;
      positions[i6 + 3] = x;
      positions[i6 + 4] = y;
      positions[i6 + 5] = z;

      // Color tint interpolation
      const tintFactor = Math.random() * 0.8;
      const c = baseColor.clone().lerp(destColor, tintFactor);
      colors[i6] = c.r;
      colors[i6 + 1] = c.g;
      colors[i6 + 2] = c.b;
      colors[i6 + 3] = c.r;
      colors[i6 + 4] = c.g;
      colors[i6 + 5] = c.b;

      starZSpeed[i] = 10 + Math.random() * 20;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.LineBasicMaterial({
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.85,
    });

    const starLines = new THREE.LineSegments(geometry, material);
    scene.add(starLines);

    let animationFrameId: number;
    const startTime = performance.now();
    const TOTAL_DURATION = 1800; // 1.8s per decision

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / TOTAL_DURATION, 1.0);

      // Relativistic FOV dilation: 50 -> 105 -> 50
      let currentFov = 50;
      if (progress < 0.3) {
        currentFov = 50 + (progress / 0.3) * 55; // 50 -> 105
      } else if (progress < 0.7) {
        currentFov = 105;
      } else {
        currentFov = 105 - ((progress - 0.7) / 0.3) * 55; // 105 -> 50
      }
      camera.fov = currentFov;
      camera.updateProjectionMatrix();

      // Velocity curve (ease in, hyperdrive, ease out)
      let speedFactor = 1.0;
      if (direction === 'departure') {
        speedFactor = progress < 0.3 ? (progress / 0.3) * 4 : 4 - ((progress - 0.3) / 0.7) * 2;
      } else {
        speedFactor = progress < 0.5 ? 4 - (progress / 0.5) * 3 : 1.0;
      }

      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      for (let i = 0; i < STAR_COUNT; i++) {
        const i6 = i * 6;
        const speed = starZSpeed[i] * speedFactor;
        posArray[i6 + 2] += speed; // tail
        posArray[i6 + 5] += speed * 1.5; // head stretches forward

        // Recycle star when passing camera
        if (posArray[i6 + 2] > 50) {
          const z = -1500;
          posArray[i6 + 2] = z;
          posArray[i6 + 5] = z;
        }
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (progress < 1.0) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      stopSound();
      musicCtx?.setDucked(false);

      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isOpen, direction, destinationColor, shouldBypass, onComplete, musicCtx]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Cosmic Warp Transition"
      data-testid="cosmic-warp-overlay"
      className={`fixed inset-0 z-[9999] bg-[#020617] flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Accessible Skip Button (>=44x44px per WCAG / WARP-03) */}
      <button
        type="button"
        onClick={handleSkip}
        data-testid="warp-skip-button"
        className="absolute top-6 right-6 z-10 min-h-[44px] min-w-[44px] px-4 py-2 bg-slate-900/80 border border-slate-700 hover:border-amber-400 text-amber-300 rounded-xl font-bold flex items-center gap-2 backdrop-blur-md shadow-lg active:scale-95 transition-all text-sm"
        aria-label="Langkau cutscene penerbangan"
      >
        <FastForward className="w-5 h-5 text-amber-400" />
        <span>Langkau / Skip</span>
        <span className="text-xs text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-600">Esc</span>
      </button>

      {/* Destination Telemetry Banner */}
      {destinationName && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none text-center">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-mono">
            {direction === 'departure' ? 'Penerbangan Ke' : 'Menghampiri'}
          </p>
          <h2 className="text-xl md:text-2xl font-black text-white tracking-wider uppercase drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            {destinationName}
          </h2>
        </div>
      )}
    </div>
  );
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Pre-rendered MP4 video overlay | Real-time Three.js LineSegments starfield | Milestone v1.7 | Saves 30+ MB in repo size, eliminates video loading delays on mobile, allows dynamic destination tinting. |
| Static MP3 audio files | Procedural Web Audio API synthesis | Milestone v1.7 | 0 KB bandwidth overhead, dynamic pitch ramps match animation duration exactly. |
| Hardcoded animations | WCAG 2.3.3 reduced-motion bypass & skip button | Milestone v1.7 | Prevents vestibular motion sickness; accessible to all learners. |

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `localStorage['kids-warp-enabled']` is the designated persistence key for permanent cutscene disable. [VERIFIED: CONTEXT.md:10] | Decisions & User Constraints | Key mismatch if HUD toggle and overlay use different keys. Low risk, specified in CONTEXT.md. |
| A2 | Capping particles at 1500-2000 maintains 60 FPS on low-end Chromebooks and mobile devices. [CITED: SUMMARY.md:19] | Architecture Patterns | Minor performance variation on very old GPUs; mitigated by DPR clamp to 1.5. |

---

## Open Questions

1. **How should the background music ducking be tested in JSDOM where `HTMLAudioElement` and `AudioContext` are mocked?**
   - What we know: Vitest runs in JSDOM, where `window.AudioContext` and `HTMLAudioElement` methods (`play`, `pause`) must be hoisted mocks.
   - Resolution: Hoist mock `AudioContext` and verify `setDucked(true)` is called on `MusicContext`, and verify `cancelSpeech` is called on `speech.ts`. (RESOLVED)

2. **Should `CosmicWarpOverlay` be wrapped in a React Portal (`createPortal`) or mounted directly in the component tree?**
   - What we know: A fixed fullscreen overlay with `z-[9999]` works either way, but React Portal attaches directly to `document.body` avoiding stacking context collisions with transformed 3D parent containers.
   - Resolution: Use `createPortal(..., document.body)` if `typeof document !== 'undefined'`, with direct fallback for SSR. (RESOLVED)

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Three.js | Starfield rendering | ✓ | 0.187.0 [VERIFIED: package.json:41] | — |
| Web Audio API | Audio synthesis | ✓ | Browser Native | Silence / non-blocking fire-and-forget if unsupported. |
| Vitest | Unit / integration tests | ✓ | 2.1.8 [VERIFIED: package.json:63] | — |

---

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest 2.1.8 [VERIFIED: package.json:63] |
| Config file | `vitest.config.ts` |
| Quick run command | `npm test -- src/__tests__/kids/cosmic-warp-overlay.test.tsx` |
| Full suite command | `npm test -- --run` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| **WARP-01** | Fullscreen Three.js starfield renders with LineSegments, updates FOV, tints destination, and disposes GPU resources on unmount. | Unit / Integration | `npm test -- src/__tests__/kids/cosmic-warp-overlay.test.tsx` | ❌ Wave 0 |
| **WARP-02** | Procedural Web Audio synthesizer plays without crashing, cancels speech narration, and ducks background music to 20%. | Unit | `npm test -- src/__tests__/kids/sound-engine.test.ts` | ❌ Wave 0 |
| **WARP-03** | Skip button ($\ge 44 \times 44\text{px}$) and Escape key trigger immediate completion; `prefers-reduced-motion` and `kids-warp-enabled=false` trigger instant bypass (<150ms). | Unit | `npm test -- src/__tests__/kids/cosmic-warp-overlay.test.tsx` | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `npm test -- src/__tests__/kids/cosmic-warp-overlay.test.tsx src/__tests__/kids/sound-engine.test.ts`
- **Per wave merge:** `npm test -- --run`
- **Phase gate:** Full test suite green (all 494+ tests) before completing phase.

### Wave 0 Gaps
- [ ] `src/__tests__/kids/sound-engine.test.ts` — covers WARP-02 (synthesizer nodes, unlock, volume ramp)
- [ ] `src/__tests__/kids/cosmic-warp-overlay.test.tsx` — covers WARP-01 & WARP-03 (Three.js lifecycle, disposal, skip button, escape key, reduced-motion bypass)

---

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | yes | Sanitize `destinationColor` and `destinationName` strings against XSS injection; clamp numeric options. |
| V13 API & Client Security | yes | Strict GPU cleanup and bounded particle loops to prevent Client Denial of Service (browser freezing / context loss). |

---

## Sources

### Primary (HIGH confidence)
- `package.json` — Verified Three.js `^0.187.0`, React `19.2.0`, Vitest `^2.1.8`.
- `src/lib/kids/planets.ts` — Verified planet schemas, destination accent colors (`accentColor`), and Feature 3 telemetry.
- `src/components/kids/layout/background-music.tsx` — Verified `MusicProvider`, `setDucked` 20% ducking protocol.
- `src/lib/kids/speech.ts` — Verified `cancelSpeech()` single-audio rule (D-07).
- `src/hooks/use-reduced-motion.ts` — Verified `useReducedMotion()` hook.
- W3C Web Audio API Specification (`AudioContext`, `BiquadFilterNode`, `OscillatorNode`, `linearRampToValueAtTime`, `exponentialRampToValueAtTime`).
- W3C WCAG 2.2 Success Criterion 2.3.3 (Animation from Interactions).

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — Zero new dependencies; builds on existing Three.js and Web Audio API.
- Architecture: HIGH — Isolated overlay component with clean React Portal and WebGL teardown.
- Pitfalls: HIGH — iOS Safari Web Audio autoplay, WebGL context loss, and vestibular motion thoroughly addressed.

**Research date:** 2026-11-22  
**Valid until:** 2026-12-22
