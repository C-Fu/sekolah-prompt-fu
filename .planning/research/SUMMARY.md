# Project Research Summary

**Project:** Sekolah Prompt-Fu (Learn Prompting for Kids)  
**Domain:** Gamified Educational Web App (Ages 7–12), 3D WebGL Transitions, Procedural Web Audio, Malaysian KSSR Semakan & KBAT Year 3 Curricula  
**Researched:** 2026-11-22  
**Confidence:** HIGH  

---

## Executive Summary

Sekolah Prompt-Fu is a 100% static, client-side, bilingual (Bahasa Melayu and English) educational web platform designed to teach prompt engineering and AI literacy to primary school learners (Tahun 1–6) through the lens of the Malaysian KSSR Semakan curriculum. Milestone v1.7 expands the application along two synchronized axes: kinesthetic game-feel through a bidirectional 3D Three.js cosmic warp flight transition with procedural Web Audio sound synthesis, and pedagogical breadth through 8 new Tahun 3 (Year 3) interactive prompt lessons across all 8 celestial subject worlds, expanding the total playable curriculum from 35 to 43 levels.

The recommended architectural approach achieves these cinematic enhancements with **zero new npm dependencies, zero bundled audio files (.mp3/.wav), and zero external video assets**. Hyperdrive starfield line streaks and relativistic camera FOV dilation are implemented directly using the project's existing Three.js (`^0.187.0`) installation with dynamic coordinate recycling inside an ephemeral `CosmicWarpOverlay`. All thruster roars, warp pitch sweeps, and arrival thuds are synthesized in real time via the native browser Web Audio API (`AudioContext`, `BiquadFilterNode`, and `GainNode`). This maintains the strict GitHub Pages static export footprint (`output: 'export'`) while guaranteeing instant loading across mobile devices and school Chromebooks.

The critical risks for Milestone v1.7 lie at the intersection of mobile hardware constraints, browser autoplay policies, vestibular accessibility, and automated static validation. Mounting a full-screen WebGL warp canvas while the underlying planetary cartography canvas is rendering risks GPU context exhaustion (`webglcontextlost`) and browser tab crashes on iOS Safari. Furthermore, rapid radial starfield streaks can trigger vestibular vertigo or motion sickness unless bypassed via `prefers-reduced-motion` (WCAG 2.3.3) and accompanied by an instant 1-click skip button. On the curriculum side, new Malay lessons must comply with the canonical 7-stage interactive widget contract and pass the strict `check-ms-vocabulary.js` guard without prohibited loanwords. These risks are mitigated through strict WebGL teardown hooks, synchronous audio unlock on user gestures, and phased testing gates.

---

## Key Findings

### Recommended Stack

Milestone v1.7 introduces **zero new external dependencies**. All new capabilities leverage the project's existing runtime stack, native Web APIs, and established static MDX pipelines.

**Core technologies:**
- **Next.js (`^16.0.10`):** Static application framework configured for GitHub Pages export (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`). Pre-renders all 43 level routes at build time.
- **React & React DOM (`19.2.0`):** Client-side reactive lifecycle management, automatic batching, and standard hooks (`useState`, `useEffect`, `useRef`, `useCallback`).
- **Three.js (`^0.187.0`):** Starfield warp geometry (`THREE.BufferGeometry`, `THREE.LineSegments`), relativistic camera FOV dolly-zoom ($45^\circ \to 100^\circ$), and coordinate recycling without `@react-three/fiber` bloat.
- **Web Audio API (Browser Native):** Procedural real-time synthesis of engine rumbles, warp charge sweeps, and hyperspace whooshes via `AudioContext`, `OscillatorNode`, `BiquadFilterNode`, and looping noise buffers (0 KB asset downloads).
- **@next/mdx & @mdx-js/react (`^16.1.1` / `^3.1.1`):** Static compilation of bilingual MDX lesson files embedding interactive prompting widgets (`<Section>`, `<LevelComplete>`, `<WordPredictor>`, `<DragDropPrompt>`, `<MagicWords>`, `<PromptDoctor>`).
- **Vitest (`^2.1.8`) & Testing Library (`^16.1.0`):** Unit and integration testing with hoisted mocks for WebGL canvases and Web Audio contexts.

### Expected Features

Milestone v1.7 delivers immersive spatial transitions paired with rigorous primary school prompt pedagogy.

**Must have (table stakes):**
- **Bidirectional 3D Cosmic Warp Overlay:** Fullscreen Three.js overlay component (`CosmicWarpOverlay`) connecting planetary cartography launches (`direction="departure"`) and mission orbital returns (`direction="arrival"`).
- **1-Click Accessible Skip & Escape Key:** Immediate, high-contrast "Langkau / Skip" button ($\ge 44 \times 44\text{px}$) visible at $t=0$, instantly aborting cutscenes and completing route navigation.
- **WCAG 2.2 / SC 2.3.3 Reduced-Motion Instant Jump:** Complete bypass of 3D starfield canvas and frequency sweeps when `prefers-reduced-motion` is active, utilizing a subtle 150–300ms opacity crossfade.
- **Procedural Web Audio SFX (Zero Bandwidth):** Dynamic engine rumble, rising warp charge, and arrival thump synthesized in real time with zero static audio files.
- **Audio Priority & Speech Coordination:** Enforcing the single-audio rule (Decision D-07): immediately cancelling active TTS speech and ducking background music to 20% during warp flight.
- **KSSR Tahun 3 Inner Planets (4 Lessons):** Authoring 4 bilingual lessons (BM & EN) across 7 canonical stages for Moon (BM: Imbuhan & Kata Hubung), Mars (English: 5W1H & Past Simple), Venus (Matematik: Operasi & Bajet), and Mercury (Pendidikan Moral: Prihatin Komuniti).
- **KSSR Tahun 3 Outer Planets (4 Lessons):** Authoring 4 bilingual lessons (BM & EN) across 7 canonical stages for Jupiter (Sains: Haiwan & Gigi), Saturn (Sejarah: Warisan Setempat), Uranus (RBT: Algoritma & Kod), and Neptune (PSV: Media Campuran).
- **Planetary HUD Feature 3 Activation:** Unlocking Feature 3 (`hasMission: true`, valid `missionSlug`) and displaying the dynamic Tahun 3 badge across all 8 celestial worlds in `planetary-hud.tsx`.
- **Level Registry & Static Route Scaling:** Registering levels 6.3–13.3 across `levels.ts`, `level-content.ts`, and `section-titles.ts`, expanding total playable levels from 35 to 43.
- **100% Static Export & Release Certification:** Maintaining clean `out/` build, passing `check:closure`, `check:vocab`, and all automated test suites.

**Should have (differentiators):**
- **Destination Accent-Tinted Hyperspace:** Blending starfield streak particle vertex colors toward the target planet's signature palette (e.g. crimson for Mars, golden amber for Saturn, azure for Neptune).
- **Dual Choreography:** Departure accelerates forward from rest into hyperspace; arrival starts at hyperdrive velocity and eases into gentle orbit.
- **Authentic KSSR Year 3 KBAT Framing:** Framing prompt construction around Malaysian Higher Order Thinking Skills (multi-step problem solving, role-play constraints, debugging vague instructions).
- **Peromfu Flight Reactions:** Lightweight pixel-art astronaut sprite reaction bubble during warp sequences.

**Defer (v2+ / anti-features):**
- *Pre-rendered MP4/WebM video cutscenes* (prohibited: bloats repository by 20–50 MB and risks mobile stutter).
- *Static MP3/WAV audio files for SFX* (prohibited: adds bandwidth overhead and HTTP fetch latency).
- *Unskippable cutscenes or forced delays* (prohibited: frustrates learners and violates educational UX best practices).
- *Live backend LLM API calls* (prohibited: breaks 100% static GitHub Pages export and incurs API costs).

### Architecture Approach

The architecture adheres to the north star of **zero-runtime-overhead static generation with ephemeral, accessible visual enhancements**. The 3D warp transition is an ephemeral React overlay rendered in a fixed portal that unmounts cleanly and disposes of all GPU buffers upon completion. Procedural Web Audio operates through a lazily initialized singleton audio context, coordinating with existing speech and background music providers.

```mermaid
flowchart TD
    subgraph Hub ["Planetary Explorer (/planets)"]
        PE[PlanetaryExplorer] --> PC[PlanetaryCanvas - Three.js Globe]
        PE --> PH[PlanetaryHud - Telemetry & Missions]
        PH --> |Launch Feature 3| CWO1[CosmicWarpOverlay - Departure]
    end

    subgraph AudioEngine ["Unified Audio Coordination"]
        MP[MusicProvider - HTMLAudioElement]
        SP[SpeechProvider - Web Speech API]
        SND[Sound Engine - Web Audio API sound.ts]
        CWO1 -.-> |1. Cancel Speech| SP
        CWO1 -.-> |2. Duck Music to 20%| MP
        CWO1 -.-> |3. Play Procedural Warp SFX| SND
    end

    subgraph StaticRouting ["Static Navigation & Registry"]
        CWO1 --> |Complete / Skip| Router[Next.js Router Push]
        Router --> |?origin=planets&world=slug| LCW[LevelContentWrapper]
        LCW --> LCT[level-content.ts - Bounded Loader Map]
        LCT --> MDX[43 Compiled MDX Levels - BM / EN]
        LCW --> LCOMP[LevelComplete - Stage 7 Celebration]
        LCOMP --> |Return to Orbit| CWO2[CosmicWarpOverlay - Arrival]
        CWO2 --> PE
    end
```

**Major components:**
1. **`CosmicWarpOverlay` (`src/components/kids/transitions/cosmic-warp-overlay.tsx`):** Self-contained Three.js starfield warp cutscene handling particle coordinate advancement, camera FOV dilation, destination tinting, 1-click skip, and reduced-motion bypass.
2. **`ProceduralSoundEngine` (`src/lib/kids/sound.ts`):** Zero-bandwidth Web Audio synthesizer creating dual-oscillator pitch glides, Brownian noise thruster rumbles, and resonant bandpass filter sweeps.
3. **`PlanetaryHud` & `PlanetaryExplorer`:** Telemetry HUD activating Feature 3 on all 8 celestial bodies, rendering generalized `year-3-badge` indicators, and triggering departure warp transitions.
4. **Static Content Scaling Pipeline (`levels.ts`, `level-content.ts`, `section-titles.ts`):** Bounded static MDX registry scaling the curriculum from 35 to 43 playable levels across 8 celestial worlds in both `ms` and `en`.
5. **`LevelComplete` & Origin Routing:** Celebratory stage component providing return warp flight back to planetary orbit while preserving `?origin=planets&world=[slug]` query parameters.

**Key patterns to follow:**
- *Ephemeral Overlay with Strict GPU Disposal:* Conditionally mount warp canvas only during transition; cancel RAF, dispose geometries/materials, and call `renderer.forceContextLoss()` upon exit to prevent mobile WebGL crashes.
- *Audio Priority Ducking via React Ref Coordination:* Synchronously cancel active speech synthesis, duck background music to 20%, ramp procedural SFX, and safely restore music volume via RAII cleanup hooks.
- *Closed-Registry Static MDX Code Splitting:* Maintain explicit, bounded `import()` maps in `level-content.ts` to ensure clean Turbopack chunking and zero static export leakage.
- *WCAG 2.3.3 Reduced Motion Fast Path:* Check `useReducedMotion()` at mount; if active, bypass WebGL canvas and sound sweeps entirely, substituting an instantaneous clean route push.

### Critical Pitfalls

1. **Concurrent WebGL Context Exhaustion & Mobile Crash:** Mounting a second full-screen WebGL canvas while `PlanetaryExplorer` is actively rendering orbit loops triggers `webglcontextlost` or kills Safari tabs on iOS.  
   *Prevention:* Pause background canvas animation loops prior to warp launch; enforce strict WebGL renderer and buffer disposal immediately upon warp conclusion or skip.
2. **Mobile GPU Overdraw Catastrophe in Radial Starfield Warp:** Stacking thousands of semi-transparent additive particles converging at screen center collapses mobile fill-rate from 60 FPS to 10 FPS.  
   *Prevention:* Cap particle count to $\le 2,000$; clamp `devicePixelRatio` to $\le 1.5$; pre-allocate single `BufferGeometry`; disable depth write/test.
3. **iOS Safari Web Audio Autoplay Policy & Asynchronous Unlock Trap:** Safari blocks audio contexts not resumed synchronously within a user gesture call stack, causing dead silence or navigation hangs if awaited asynchronously.  
   *Prevention:* Call `soundEngine.ctx.resume()` synchronously inside the button click handler before any `await` or timer; keep audio playback non-blocking (fire-and-forget).
4. **Navigation Race Conditions & Premature Component Unmount in Static Export:** Next.js static router transitions can unmount the outgoing page mid-animation or freeze on black screens if assets stall.  
   *Prevention:* Prefetch destination route when opening HUD; use two-phase timed sequence (warp reaches peak velocity at $T=1.0\text{s}$, initiates `router.push`, with hard timeout fallback at $T=2.0\text{s}$); make Skip button idempotent with `isNavigating` guard.
5. **WCAG 2.3.3 Vestibular Motion Sickness & Reduced-Motion Failure:** Rapid radial star streaks and camera FOV warping trigger vertigo and migraines in vestibular-sensitive kids.  
   *Prevention:* Query `useReducedMotion()`; if enabled, bypass 3D canvas and audio whooshes completely; always provide persistent $\ge 44 \times 44\text{px}$ Skip button and Escape key handler.
6. **Malay Vocabulary Guard Rejection (`scripts/check-ms-vocabulary.js`):** Accidental inclusion of prohibited terms (`bodil`, `bedtime`, `superhero`, bare `level`, or English residuals) fails CI.  
   *Prevention:* Pre-validate all 8 Malay MDX files with `npm run check:vocab`; enforce authentic KSSR terminology (`Tahap`, `Adiwira`, `Prompt/Arahan`).
7. **HUD Year-2 Hardcoding Breaking Year-3 Badges:** `planetary-hud.tsx` currently hardcodes checks for `year === 2`, which would render Feature 3 with default styling and break test selectors.  
   *Prevention:* Generalize badge rendering to dynamically support `feat.year` and render `data-testid="year-3-badge"`.

---

## Implications for Roadmap

Based on research findings, technical dependencies, and risk mitigation profiles, Milestone v1.7 is structured into **5 sequential execution phases**:

### Phase 35: 3D Cosmic Warp Flight Engine & Procedural Web Audio
**Rationale:** The core technical risk of Milestone v1.7 is WebGL context management, mobile GPU fill-rate, and Web Audio autoplay synchronization. Establishing the transition engine and audio synthesizer first provides an isolated, fully testable foundation before integrating curriculum routes and cartography triggers.  
**Delivers:**
- `src/lib/kids/sound.ts`: Procedural Web Audio synthesizer (engine rumble, warp pitch sweep, arrival thump, volume ramp-down).
- `src/components/kids/transitions/cosmic-warp-overlay.tsx`: Fullscreen Three.js starfield warp transition overlay with bidirectional choreography (`departure` / `arrival`), destination palette tinting, 1-click skip, Escape key binding, and `useReducedMotion()` bypass.
- Comprehensive unit tests mocking `AudioContext` and WebGL canvas lifecycles, verifying memory disposal and reduced-motion shortcuts.  
**Addresses:** Bidirectional 3D Cosmic Warp Overlay, 1-Click Accessible Skip Control, WCAG 2.2 Reduced-Motion Instant Jump, Procedural Web Audio SFX, Audio Priority Coordination.  
**Avoids:** Pitfalls 1 (WebGL context crash), 2 (GPU overdraw), 3 (iOS autoplay lock), 5 (vestibular triggers), 6 (audio clicks/pops).

### Phase 36: Inner Planets Tahun 3 Curricula Authoring
**Rationale:** Authoring the first batch of 4 Year 3 lessons for the inner celestial bodies (Moon, Mars, Venus, Mercury) establishes the pedagogical benchmarks, KSSR Year 3 vocabulary compliance, and 7-stage interactive prompt widget conventions.  
**Delivers:**
- 4 bilingual lesson pairs (8 MDX files total in `src/content/kids/ms/` and `src/content/kids/en/`) across 7 canonical stages:
  1. Moon (Bulan) 6.3: `6-3-bm-imbuhan-dan-cerita` (Bahasa Melayu: Imbuhan & Kata Hubung)
  2. Mars (Marikh) 7.3: `7-3-english-past-adventures` (English: Past Simple & Sequencing)
  3. Venus (Zuhrah) 8.3: `8-3-matematik-darab-dan-bajet` (Matematik: Operasi Darab & Bajet < RM10,000)
  4. Mercury (Utarid) 9.3: `9-3-moral-prihatin-komuniti` (Pendidikan Moral: Prihatin Komuniti Sekolah)
- Stage structural validation tests verifying widget hierarchy and interactive completion contracts.  
**Addresses:** KSSR Tahun 3 Inner Planets (4 Lessons), Authentic KSSR Year 3 KBAT Framing, 7 Canonical Stages Architecture.  
**Avoids:** Pitfalls 8 (Malay vocabulary guard rejection), 9 (cognitive complexity skew).

### Phase 37: Outer Planets Tahun 3 Curricula Authoring
**Rationale:** With inner planet conventions proven, authoring the outer celestial bodies (Jupiter, Saturn, Uranus, Neptune) extends prompt learning to specialized STEM, humanities, and arts domains (Sains, Sejarah, RBT, PSV).  
**Delivers:**
- 4 bilingual lesson pairs (8 MDX files total in `src/content/kids/ms/` and `src/content/kids/en/`) across 7 canonical stages:
  1. Jupiter (Musytari) 10.3: `10-3-sains-haiwan-dan-gigi` (Sains: Tabiat Pemakanan Haiwan & Struktur Gigi)
  2. Saturn (Zuhal) 11.3: `11-3-sejarah-kawasan-setempat` (Sejarah: Warisan Setempat & Tokoh Pemimpin)
  3. Uranus 12.3: `12-3-rbt-algoritma-dan-kod` (RBT: Algoritma, Carta Alir & Nyahpepijat Prompt)
  4. Neptune (Neptun) 13.3: `13-3-psv-media-campuran-montaj` (PSV: Media Campuran, Kolaj & Montaj)
- Complete bilingual content symmetry with zero untranslated English or Indonesian loanword residuals.  
**Addresses:** KSSR Tahun 3 Outer Planets (4 Lessons), Authentic KSSR Year 3 KBAT Framing.  
**Avoids:** Pitfalls 8 (Malay vocabulary guard rejection), 9 (cognitive complexity skew).

### Phase 38: Planetary HUD Feature 3 Activation, Level Registry & Origin Routing
**Rationale:** Once all 8 Year 3 lessons exist and the warp transition is proven, this phase wires them together: activating Feature 3 on all 8 celestial bodies in cartography, registering routes in static lookup tables, connecting bidirectional origin parameters, and embedding warp cutscenes into launch and return flows.  
**Delivers:**
- `src/lib/kids/planets.ts`: Activate Feature 3 across all 8 planets (`hasMission: true`, valid `missionSlug`).
- `src/components/kids/planets/planetary-hud.tsx`: Refactor year badge rendering for dynamic `year-3-badge`, connect "Mula Misi" launch trigger to warp cutscene.
- `src/lib/kids/levels.ts`, `level-content.ts`, `section-titles.ts`: Register levels 6.3–13.3, scaling total levels from 35 to 43 with static MDX chunk splitting and bilingual section title registries.
- Bidirectional origin tracking wiring in `planetary-explorer.tsx` and `level-content-wrapper.tsx` (`?origin=planets&world=[slug]`), enabling orbital return warp flights.  
**Addresses:** Planetary HUD Feature 3 Activation, Level Registry & Static Routing Scaling, Dual Departure/Arrival Choreography, Origin Vector Preservation.  
**Avoids:** Pitfalls 4 (navigation race condition), 7 (ducking state desync), 11 (HUD year-2 hardcoding).

### Phase 39: Milestone v1.7 Verification & Static Release Certification
**Rationale:** The final milestone phase conducts end-to-end quality gate audits, cross-browser verification, accessibility compliance testing, and 100% static export release certification.  
**Delivers:**
- Full test suite execution (expanding from 494 to ~550+ green tests).
- Automated vocabulary scanner audit: `npm run check:vocab` passing cleanly across all 43 Malay MDX files with 0 offenders.
- Import closure audit: `npm run check:closure` passing cleanly with 0 missing modules or untraced dependencies.
- Production build certification: `npm run build` (`output: 'export'`) emitting all 51 static HTML pages (including all 43 level routes in `out/level/*/index.html`).
- Rerunnable verification script (`scripts/verify-project.js`) updated and asserting Year 3 level integrity.  
**Addresses:** 100% Static Export & Quality Certification.  
**Avoids:** All critical, moderate, and minor pitfalls.

---

### Phase Ordering Rationale

1. **Dependency Progression:**
   - The warp transition overlay and Web Audio engine (Phase 35) are completely self-contained components that can be built and tested in isolation without depending on newly authored curriculum content.
   - Curriculum authoring (Phases 36 and 37) produces the MDX files and stage content required for route registration. Dividing into Inner (Phase 36) and Outer (Phase 37) planets keeps review scopes manageable and prevents content drift.
   - Integration (Phase 38) depends strictly on both Phase 35 (the warp overlay component) and Phases 36–37 (the 8 new level slugs and MDX files).
   - Certification (Phase 39) executes only after all code, routes, and content are fully merged and wired.
2. **Pitfall Prevention Flow:**
   - Addressing WebGL disposal and Web Audio autoplay first (Phase 35) ensures that UI integration in Phase 38 cannot introduce regressions or crashes.
   - Enforcing vocabulary and canonical 7-stage structural tests during Phases 36 and 37 ensures that Phase 39 static export and closure checks succeed on the first pass.

---

### Research Flags

**Phases likely needing deeper research during planning:**
- **Phase 35 (Warp Engine & Web Audio):** Needs careful attention to iOS Safari user gesture call stack requirements for synchronous `audioCtx.resume()`, smooth gain ramp-down formulas to avoid speaker pops, and Three.js buffer attribute recycling without garbage collection thrashing.

**Phases with standard, established patterns (skip research-phase):**
- **Phase 36 (Inner Planets Curricula):** Follows the battle-tested 7-stage interactive prompt lesson template from Phases 31 and 32.
- **Phase 37 (Outer Planets Curricula):** Replicates established MDX authoring and bilingual parity patterns.
- **Phase 38 (Cartography Activation & Routing):** Follows the exact registry scaling patterns established in Phase 33 (`planets.ts`, `levels.ts`, `level-content.ts`, `section-titles.ts`).
- **Phase 39 (Static Release Certification):** Leverages existing CI scripts (`check:vocab`, `check:closure`, `verify-project.js`).

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|:----------:|-------|
| **Stack** | HIGH | Zero new npm dependencies required. Three.js `^0.187.0`, React `19.2.0`, Next.js `^16.0.10`, and browser-native Web Audio API are verified in the codebase. |
| **Features** | HIGH | Full feature requirements for warp transitions, accessibility skip controls, and KSSR Tahun 3 curriculum mapping are thoroughly detailed and aligned with prior milestones. |
| **Architecture** | HIGH | Component boundaries, data flow, audio coordination matrix, and closed MDX import registries are concrete and verified against existing codebase patterns. |
| **Pitfalls** | HIGH | WebGL context loss, mobile GPU overdraw, iOS Safari autoplay policies, vestibular motion guidelines (WCAG 2.3.3), and Malay vocabulary guard rules are thoroughly identified with code-level prevention strategies. |

**Overall confidence:** **HIGH**

---

### Gaps to Address

- **Synthesizer Tuning Across Devices:** Procedural oscillator frequencies and filter cutoffs (lowpass $80\text{ Hz} \to 880\text{ Hz}$, noise sweeps) should be validated on both low-end mobile speakers and headphones during Phase 35 to ensure audio warmth without clipping or distortion.
- **Warp Duration vs User Flow:** Default transition duration is set to 1.8 seconds. Usability testing during Phase 38 should verify that 1.8 seconds feels cinematic yet brisk, and that the Skip button responds with sub-50ms latency.
- **Tahun 3 DSKP Specificity:** Ensure specific Year 3 KSSR learning standards (e.g. DSKP BM 3.2.1, Matematik 3.1.1) are accurately reflected in the prompt challenges of Phases 36 and 37.

---

## Sources

### Primary (HIGH confidence)
- **Repository Codebase:**
  - `package.json` — Verified Three.js `^0.187.0`, Next.js `^16.0.10`, React `19.2.0`.
  - `src/lib/kids/planets.ts` — Verified 8 celestial worlds, Feature 3 coordinates, and telemetry metadata.
  - `src/lib/kids/levels.ts` & `src/lib/kids/level-content.ts` — Verified 35 level registry and lazy MDX loader contracts.
  - `src/components/kids/planets/planetary-canvas.tsx` — Validated WebGL disposal and SSR hydration patterns.
  - `src/components/kids/layout/background-music.tsx` & `src/lib/kids/speech.ts` — Verified audio ducking (20%) and TTS single-audio protocol (D-07).
  - `src/hooks/use-reduced-motion.ts` — Verified OS vestibular media query hook.
  - `scripts/check-ms-vocabulary.js` — Verified prohibited vocabulary guard.
- **W3C Standards:**
  - W3C Web Audio API Specification (AudioContext, BiquadFilterNode, OscillatorNode, linearRampToValueAtTime).
  - W3C Web Content Accessibility Guidelines (WCAG) 2.2 — Success Criterion 2.3.3 (Animation from Interactions).

### Secondary (MEDIUM confidence)
- **Three.js Core Guidelines:** BufferGeometry allocation, LineSegments coordinate advancement, and WebGLRenderer context disposal best practices.
- **Kementerian Pendidikan Malaysia (KPM):** Dokumen Standard Kurikulum dan Pentaksiran (DSKP) KSSR Semakan Tahun 3 for Bahasa Melayu, English CEFR, Matematik, Pendidikan Moral, Sains, Sejarah, RBT, and PSV.
- **Bahagian Pembangunan Kurikulum KPM:** Kemahiran Berfikir Aras Tinggi (KBAT) Panduan Aplikasi di Sekolah Rendah.

---
*Research completed: 2026-11-22*  
*Ready for roadmap: yes*
