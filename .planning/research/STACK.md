# Technology Stack: Milestone v1.7 (3D Cosmic Warp Flight Transitions & KSSR Tahun 3 Curricula)

**Project:** Sekolah Prompt-Fu  
**Milestone:** v1.7 (3D Cosmic Warp Flight Transitions & KSSR Tahun 3 Curricula)  
**Researched:** 2026-11-22  
**Overall Verdict:** **ZERO new external dependencies.** All required capabilities are achieved using existing project infrastructure, vanilla Three.js, and browser-native Web Audio APIs.

---

## Executive Recommendation

For Milestone v1.7, **no new npm packages, external audio files, or third-party animation libraries should be added.**

1. **3D Cosmic Warp Flight Transitions:** The project already bundles Three.js (`three` `^0.187.0`). Warp speed particle streaks, starfield lines, and relativistic camera FOV dilation can be implemented directly using vanilla `THREE.BufferGeometry`, `THREE.LineSegments` (or `THREE.Points`), and dynamic `camera.fov` interpolation within a lightweight overlay component (`CosmicWarpOverlay`). This avoids adding heavyweight React wrapper abstractions like `@react-three/fiber` or post-processing packages.
2. **Procedural Web Audio API Sound Effects:** All sound effects (sub-bass warp boom, rocket thruster roar, acceleration frequency sweeps) can be procedurally synthesized in real time using the browser-native `AudioContext`, `BiquadFilterNode`, `GainNode`, and looping `AudioBuffer` white/pink noise. This guarantees **zero added MBs of audio assets**, eliminates network fetch latency, and requires zero third-party audio packages (no Tone.js or Howler.js).
3. **KSSR Semakan Tahun 3 Curricula:** The 8 new Year 3 interactive prompt lessons (expanding total levels from 35 to 43) will be authored in MDX across existing bilingual structures (`src/content/kids/ms/` and `src/content/kids/en/`), using existing interactive lesson widgets (`<Section>`, `<LevelComplete>`, `<Question>`, `<DragDropPrompt>`).
4. **Static Export & React 19 Integrity:** All new components strictly respect Next.js static export (`output: 'export'`) and React 19 client-side execution boundaries, utilizing standard `'use client'` directives, SSR-safe mounting checks, and deterministic teardown hooks (`useEffect` cleanup and WebGL GPU buffer disposal).

---

## Recommended Stack

### 1. Core Framework & Engine

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **Next.js** | `^16.0.10` | Static application framework (`output: 'export'`) | Already configured with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }` for GitHub Pages. Pre-renders all 43 level routes statically at build time. |
| **React & React DOM** | `19.2.0` | UI component lifecycle & state | Native React 19 client components with refs as props, automatic batching, and standard hooks (`useState`, `useEffect`, `useRef`, `useCallback`). |
| **TypeScript** | `^5` | Strict static type safety | Strong typing across `PlanetFeature`, `Level`, `SoundEffectOptions`, and Three.js scene contexts without loose `any`. |
| **Tailwind CSS** | `^4` | Utility styling & UI tokens | Instant layout rendering, responsive breakpoints down to 320px screens, and WCAG-compliant hit areas (min 44×44px). |
| **next-intl** | `^4.5.8` | Static internationalization | Complete bilingual parity (BM `ms` & English `en`) across HUD labels, warp flight telemetry, and lesson copy without runtime translation delay. |

### 2. 3D Graphics & Visual Transitions

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **Three.js** | `^0.187.0` | Starfield warp lines, relativistic camera FOV dilation | Already installed in `dependencies`. Provides raw WebGL control over `BufferGeometry`, `LineSegments`, `LineBasicMaterial`, and `PerspectiveCamera`. Zero bundle overhead for new packages. |
| **@types/three** | `^0.187.0` | TypeScript definitions for Three.js | Already in `devDependencies`. Ensures type safety when manipulating buffer attributes and projection matrices. |
| **Native Canvas API** | Browser Native | High-DPI WebGL rendering surface | Encapsulated in React client component with `devicePixelRatio` capped at 2 for mobile thermal and battery efficiency. |

### 3. Procedural Audio Synthesis (Zero External Files)

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **Web Audio API (`AudioContext`)** | Browser Native (W3C Standard) | Real-time procedural sound effect generation | Native browser standard. Creates white noise buffers, oscillator tones, and lowpass filter sweeps for thruster roar and warp booms with 0 KB file downloads. |
| **BiquadFilterNode** | Browser Native | Dynamic low-pass / band-pass sweeps | Shapes harsh mathematical white noise into realistic engine rumble and resonant sci-fi filter sweeps. |
| **GainNode** | Browser Native | ADSR volume envelopes & ducking | Exponential volume ramps prevent audio pops/clicks and honor user mute/volume settings in `localStorage`. |
| **OscillatorNode** | Browser Native | Sub-bass warp boom & hyperdrive pitch glide | Generates sawtooth and sine waves with exponential frequency ramps (`setValueAtTime`, `exponentialRampToValueAtTime`). |

### 4. Curriculum Content & Interaction Layer

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **@next/mdx & @mdx-js/react** | `^16.1.1` / `^3.1.1` | Static lesson authoring & interactive widgets | Evaluates bilingual Year 3 KSSR MDX files with embedded interactive components (`Section`, `LevelComplete`, `Question`). |
| **Allo Typography (`allo-font`)** | `^1.0.0` | Accessible primary school typography | Already self-hosted in `package.json`, providing warm rounded letterforms for Malaysian primary learners. |
| **Web Speech API (`speechSynthesis`)** | Browser Native | Bilingual voice narration for Peromfu | Established in v1.6 (Phase 30). Narrates prompt instructions with strict Malay voice resolution and pitch control. |

### 5. Testing & Verification Gates

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **Vitest** | `^2.1.8` | Fast unit & integration test runner | Executes 494+ tests in ~40 seconds with instant feedback. |
| **@testing-library/react** | `^16.1.0` | Component behavior & accessibility assertions | Verifies user journeys, keyboard navigation (Escape to skip warp), and live ARIA status announcements. |
| **Vitest Hoisted Mocks** | `vi.mock` / `vi.hoisted` | Headless WebGL & Web Audio mocks | Stubs `AudioContext` and Three.js canvas in headless `jsdom` environments without crashing or requiring native GPU drivers. |

---

## Detailed Technology Decisions for Milestone v1.7

### Decision 1: Starfield Warp Geometry — `THREE.LineSegments` with Z-Recycling vs `@react-three/fiber`

- **Verdict:** Use vanilla Three.js `THREE.LineSegments` with dynamic coordinate recycling inside a dedicated `CosmicWarpOverlay` React component.
- **Why NOT `@react-three/fiber` (R3F) or Drei:**
  - R3F adds > 150 KB to the client bundle.
  - React 19 compatibility across third-party R3F ecosystem packages is occasionally fragile during minor upgrades.
  - The repository's existing Three.js architecture (`PlanetaryCanvas`, `planet-cartography-scene.ts`, `solar-system-scene.ts`) is 100% vanilla Three.js. Introducing R3F would fragment the codebase with two disjoint 3D paradigms.
- **Implementation Mechanism:**
  - Create `starCount = 1000` to `2000` lines. Each line segment has 2 vertices: head $(x, y, z)$ and tail $(x, y, z + \text{tailLength})$.
  - In the animation loop, advance $z$ toward the camera ($z \mathrel{-}= \text{speed}$).
  - As speed increases during hyperdrive spool-up, dynamically stretch `tailLength` proportionally, transforming pinprick stars into radiant hyperspace light beams.
  - When a star's head passes the camera ($z \le 0$), recycle it to the far plane ($z = 1000$) with random $(x, y)$ coordinates in a circular tunnel distribution.
  - Concurrently interpolate `camera.fov` from $50^\circ$ up to $105^\circ$ using smooth lerp (`camera.fov += (targetFov - camera.fov) * 0.08`), then trigger `camera.updateProjectionMatrix()`.

### Decision 2: Procedural Audio Synthesis vs Bundled Audio Files (.mp3 / .wav)

- **Verdict:** Synthesize all thruster roars, warp sweeps, and booms algorithmically using native Web Audio API nodes.
- **Why NOT Bundled Audio Files:**
  - High-quality audio files for spaceship engine rumbles and sci-fi booms typically consume 2 MB to 5 MB of static bandwidth.
  - Static export on GitHub Pages introduces HTTP request latency before audio can decode and play.
  - Audio files cannot dynamically adjust pitch, duration, or resonant filter cutoffs in real time based on transition duration or skip actions.
- **Audio Synthesis Architecture:**
  1. **Thruster Roar (Continuous Ambient Turbulence):**
     - Generates a 2-second looped `AudioBuffer` populated with pseudo-random floats (`Math.random() * 2 - 1`).
     - Passes through a `BiquadFilterNode` configured as `'lowpass'` with starting cutoff at $250\text{ Hz}$ and high resonance ($Q = 3.5$).
     - Cutoff frequency ramps exponentially to $2800\text{ Hz}$ during acceleration.
  2. **Hyperspace Warp Boom (Climax Impact):**
     - An `OscillatorNode` with `'sawtooth'` or `'sine'` waveform begins at $650\text{ Hz}$ and exponentially drops to $28\text{ Hz}$ over $1.8\text{ seconds}$.
     - Routed through a lowpass filter with initial cutoff at $3200\text{ Hz}$ dropping sharply to $60\text{ Hz}$, producing a chest-thumping sub-bass shockwave.
  3. **Browser Autoplay & User Gesture Handling:**
     - Modern browsers suspend `AudioContext` until a user gesture occurs.
     - Because warp flight transitions are initiated exclusively by deliberate user clicks (clicking "Teroka Misi / Launch Mission" in `PlanetaryHud`, or clicking "Orbit / Sistem Suria" to return), `audioCtx.resume()` executes safely inside the click handler without autoplay restrictions.
  4. **Volume & Mute Integration:**
     - The procedural audio engine reads master volume and mute state directly from the existing `kids-audio-preferences` in `localStorage` and respects the speech ducking protocol (ducking background music by 20% during transition).

### Decision 3: Accessibility & Reduced Motion Protocol

- **Verdict:** Honor `prefers-reduced-motion` at the root component level.
- **Implementation Contract (`WARP-03`):**
  - Check `useReducedMotion()` (or `window.matchMedia('(prefers-reduced-motion: reduce)')`).
  - When reduced motion is preferred:
    1. Do NOT construct the WebGL starfield or spin up the `requestAnimationFrame` loop.
    2. Do NOT play high-intensity audio frequency sweeps or sub-bass booms.
    3. Render a clean, accessible high-contrast transitional banner (e.g., "Menuju ke Laut Ketenangan...") and immediately execute router navigation (`router.push`).
  - Provide an always-visible, high-contrast, keyboard-focusable **"Langkau / Skip"** button ($44\times44\text{px}$ minimum hit target) and bind the `Escape` key to instantly abort the animation and complete navigation.

### Decision 4: KSSR Semakan Year 3 Curriculum Distribution

The 8 new Tahun 3 lessons map symmetrically to Feature 3 across all 8 celestial worlds:

| World | Planet | Subject | Feature 3 Name (BM / EN) | KSSR Semakan Year 3 Pedagogical Scope | Level Slug |
|-------|--------|---------|--------------------------|----------------------------------------|------------|
| 6 | **Bulan** (Moon) | Bahasa Melayu | Laut Ketenangan / Eastern Maria | Soalan Pemahaman (5W1H), Kata Hubung, Imbuhan Awalan & Akhiran (`meN-`, `ber-`, `-kan`) | `6-3-tatabahasa-imbuhan-pemahaman` |
| 7 | **Marikh** (Mars) | English | Dataran Syrtis Major / Syrtis Major Planum | CEFR: Question Words (*Who, What, Where, When, Why, How*), Weather, Habitats & Nature Inquiry | `7-3-english-questions-world` |
| 8 | **Zuhrah** (Venus) | Matematik | Dataran Aphrodite / Aphrodite Terra | Nombor bulat hingga 10,000, Pengurusan Wang hingga RM10,000, Masa, Waktu & Ukuran | `8-3-matematik-wang-ukuran` |
| 9 | **Utarid** (Mercury) | Pendidikan Moral | Lembah Beethoven / Beethoven Basin | Nilai "Saya dan Sekolah": Kebersihan Komuniti, Tanggungjawab Warga Sekolah, Kasih Sayang & Menghormati Guru | `9-3-moral-kebersihan-sekolah` |
| 10 | **Musytari** (Jupiter) | Sains | Jalur Suhu Utara / North Temperate Belt | Sains Hayat: Pengelasan Haiwan (Herbivor, Karnivor, Omnivor) & Tabiat Pembiakan Tumbuhan | `10-3-sains-haiwan-tumbuhan` |
| 11 | **Zuhal** (Saturn) | Sejarah | Jurang Encke / Encke Gap Horizon | Sejarah Sekolah & Komuniti, Tokoh Pemimpin Tempatan, Simbol Warisan & Identiti Negeri | `11-3-sejarah-sekolah-pemimpin` |
| 12 | **Uranus** (Uranus) | RBT | Jalur Awan Retrograd / Retrograde Cloud Belt | Asas Reka Bentuk & Teknologi: Litar Elektrik Lengkap, Konduktor, Penebat & Suis Berfungsi | `12-3-rbt-litar-elektrik` |
| 13 | **Neptun** (Neptune) | PSV | Awan Sirus Pantas / Scooter Cirrus Clouds | Bahasa Seni Visual: Imbangan, Irama dan Pergerakan, Corak & Rekaan (Teknik Capan/Ikatan) | `13-3-psv-imbangan-irama` |

Each lesson adheres strictly to the canonical 7-stage interactive prompt-learning architecture:
1. `Misi Bermula` (Stage Intro & Context Setting)
2. `Minda Inkuiri` (Discovery / Core Subject Knowledge)
3. `Cuba Jaya` (Guided Prompt Construction & Role-Play)
4. `Uji Bakat` (Prompt Choice / Discrimination Challenge)
5. `Baiki Prompt` (Prompt Refinement & Bug Fixing)
6. `Cabaran Kreatif` (Advanced KBAT Prompt Experimentation)
7. `Bintang Kejayaan` (Mastery Celebration & Navigation Launch)

---

## Alternatives Considered & Rejected

| Category | Recommended Stack | Alternative Considered | Rejection Rationale |
|----------|-------------------|------------------------|---------------------|
| **3D Rendering** | Vanilla Three.js (`LineSegments` / `Points`) | `@react-three/fiber` (R3F) + `@react-three/drei` | Adds >150 KB to bundle; peer-dependency risk with React 19; creates divergent 3D coding conventions within the project. |
| **Warp Effects** | Geometric line stretching & FOV scaling | Post-Processing Bloom Shaders (`EffectComposer`) | Post-processing passes require offscreen render buffers, significantly impacting performance on school Chromebooks and mobile devices without dedicated GPUs. |
| **Audio** | Procedural Web Audio API | Pre-recorded MP3 / WAV audio files | Adds 2–5 MB download overhead; causes audio playback lag on slow school connections; risks licensing issues. |
| **Audio Synthesis** | Native `AudioContext` (~60 LOC) | `tone` or `howler` packages | Unnecessary external dependencies (>60 KB gzipped) when native Web Audio API provides complete buffer, oscillator, and filter nodes out of the box. |
| **Animation Loop** | Native `requestAnimationFrame` with delta timing | Framer Motion (`framer-motion`) | Adds heavy runtime overhead; cannot directly drive Three.js WebGL vertex buffer arrays or projection matrices at 60 FPS. |
| **Curriculum Format**| Static Next.js MDX files | Headless CMS or remote JSON APIs | Violates the 100% static export (`output: 'export'`) offline-ready architectural requirement. |

---

## Static Export & React 19 Quality Gate Validation

### 1. Zero Server-Side Execution Leakage
- WebGL and Web Audio are strictly client-only (`typeof window !== 'undefined'`).
- The transition component must declare `'use client'` and defer canvas attachment and `AudioContext` initialization to `useEffect` or user click callbacks.
- Build-time evaluation during `next build` (`output: 'export'`) renders without errors because no browser APIs are invoked in render bodies.

### 2. Deterministic Teardown & Memory Management
- **Three.js Disposal:** In the component cleanup function:
  ```typescript
  geometry.dispose();
  material.dispose();
  renderer.dispose();
  cancelAnimationFrame(animationFrameId);
  ```
- **Web Audio Cleanup:** Stop and disconnect all active nodes:
  ```typescript
  sourceNode.stop();
  sourceNode.disconnect();
  filterNode.disconnect();
  gainNode.disconnect();
  ```
  This prevents memory leaks and audio glitches when users navigate rapidly between planets and lessons.

### 3. Closure & Test Suite Integrity
- Adding zero external packages ensures `npm run check:closure` will pass cleanly without missing module errors.
- Vitest unit tests will execute seamlessly using existing hoisted mock patterns for `window.AudioContext` and `HTMLCanvasElement`.

---

## Installation Commands

**Zero package installations required.**

```bash
# Verify existing dependencies are clean and test suite is green
npm test
npm run check:closure
npm run check:vocab
```

---

## Sources & Evidence

- **Repository Core:**
  - `package.json` — Verified Three.js `^0.187.0`, React `19.2.0`, Next.js `^16.0.10`, `next-intl` `^4.5.8`. (Confidence: HIGH, local source).
  - `src/lib/kids/planets.ts` — Verified `PLANET_WORLDS` definitions for Feature 3 across all 8 celestial bodies. (Confidence: HIGH, local source).
  - `src/components/kids/planets/planetary-canvas.tsx` — Validated WebGL disposal and SSR hydration patterns. (Confidence: HIGH, local source).
- **Procedural Sound Synthesis & Web Audio API:**
  - W3C Web Audio API Specification: Dynamic `AudioBuffer`, `BiquadFilterNode` lowpass sweeps, and `exponentialRampToValueAtTime`. (Confidence: MEDIUM, verified via research plan).
  - Procedural rocket thruster noise synthesis and oscillator frequency ramping. (Confidence: MEDIUM, cross-referenced).
- **Three.js Starfield & Warp Transitions:**
  - Three.js official documentation for `BufferGeometry`, `LineSegments`, `PointsMaterial`, and `PerspectiveCamera.fov`. (Confidence: MEDIUM, cross-referenced).
- **Malaysian Curriculum (KSSR Semakan):**
  - Kementerian Pendidikan Malaysia (KPM) Dokumen Standard Kurikulum dan Pentaksiran (DSKP) Semakan Tahun 3 for Bahasa Melayu, English CEFR, Matematik, Pendidikan Moral, Sains, Sejarah, RBT, and PSV. (Confidence: MEDIUM, cross-referenced).
