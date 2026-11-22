# Domain Pitfalls

**Domain:** 3D WebGL Transitions, Procedural Web Audio Synthesis, and KSSR Year 3 Curriculum Expansion (Milestone v1.7)  
**Researched:** 2026-11-22  
**Overall Confidence:** HIGH (Verified against Three.js WebGL specs, Web Audio API standard, W3C WCAG 2.3.3, Next.js static export architecture, and existing Sekolah Prompt-Fu codebase contracts)

---

## Executive Overview

Milestone v1.7 introduces dynamic cinematic features into an otherwise deterministic static educational web application:
1. **Bidirectional 3D Cosmic Warp Flight Transitions** (launching from cartography to lessons and returning to planetary orbit).
2. **Procedural Web Audio Sound Synthesis** (dynamic synth warp sound effects without static audio asset bloat).
3. **KSSR Tahun 3 Curriculum Expansion** (8 new interactive prompt-engineering lessons across 8 celestial worlds in Bahasa Melayu and English).

Adding WebGL animation loops, low-level Web Audio nodes, client-side route transitions, and bilingual educational copy to a Next.js `output: 'export'` architecture creates severe failure modes if not defensively isolated. This document details the architectural traps, hardware constraints, browser policy tripwires, and curriculum quality gates for Milestone v1.7.

---

## Critical Pitfalls

Mistakes that cause runtime crashes, browser freezing, severe vestibular motion sickness, audio lockouts, or broken static verification.

---

### Pitfall 1: Concurrent WebGL Context Exhaustion & Mobile Crash During Warp Overlay Mount

**What goes wrong:**  
When launching a mission from `/planets`, mounting a full-screen Three.js `WarpOverlay` canvas while `PlanetaryExplorer`'s canvas is still active creates two concurrent WebGL contexts on the page. On iOS Safari and mid-range Android devices, mobile browsers enforce strict WebGL context limits (often as low as 8–16 total, but GPU memory pressure on iOS terminates WebGL contexts or crashes the Safari tab when two high-resolution 3D canvases render simultaneously). The background planet canvas loses context (`webglcontextlost`), displays a blank or black void, or triggers unhandled exceptions upon return from the mission.

**Why it happens:**  
Developers treat the full-screen `WarpOverlay` as an isolated React modal with its own `<canvas>` and `new THREE.WebGLRenderer()`, unaware that the underlying `PlanetaryCanvas` is actively rendering an orbit loop in the background DOM tree.

**Consequences:**  
- WebGL context loss errors (`THREE.WebGLRenderer: Context Lost`).
- Immediate browser tab crash on iOS Safari due to GPU memory jetsam.
- Returning from `/level/[slug]` back to `/planets` renders a dead, black canvas that fails to recover without a full page refresh.

**Prevention:**  
1. **Pause Background Rendering:** Before the warp transition begins, suspend the background `PlanetaryCanvas` animation loop (`cancelAnimationFrame`) and drop rendering activity.
2. **Strict WebGL Disposal Contract:** When the warp cutscene completes or is skipped, immediately call:
   ```typescript
   renderer.dispose();
   renderer.forceContextLoss();
   if (renderer.domElement && renderer.domElement.parentNode) {
     renderer.domElement.parentNode.removeChild(renderer.domElement);
   }
   ```
3. **Alternative Single-Canvas Approach:** Alternatively, execute the camera FOV zoom and particle streak inside the *existing* `PlanetaryCanvas` scene rather than mounting an independent second WebGL canvas, or unmount the 3D explorer prior to mounting the warp sequence.

**Detection:**  
- Watch browser console for `WebGL: CONTEXT_LOST_WEBGL` warnings.
- Test on an iPhone (Safari) and low-end Android device with GPU profiling enabled in Chrome DevTools. Check memory usage spikes over 200MB.

---

### Pitfall 2: Mobile GPU Overdraw Catastrophe in Radial Starfield Warp

**What goes wrong:**  
A warp-speed starfield effect typically renders hundreds or thousands of stars accelerating towards the camera. If implemented using `THREE.LineSegments` or `LineSegments2` (fat lines) with additive blending (`THREE.AdditiveBlending`) and semi-transparent alpha, or if using `THREE.Points` with oversized point sprites, long streaks radially diverge from a central vanishing point. Because all streaks converge at the center and expand outward, thousands of transparent fragments stack directly on top of each other across identical screen pixels. On high-DPI screens (e.g. iPhone Retina 3x), fill-rate collapses from 60 FPS down to 10–15 FPS, causing stuttering, delayed frame delivery, and extreme battery drain.

**Why it happens:**  
Additive blending requires the GPU fragment shader to read, shade, and blend every overlapping pixel without depth testing early-z rejection. A desktop GPU easily handles 5,000 blended line segments at 1080p, but a mobile GPU rendering at full Retina resolution ($1170 \times 2532 \times 3$) must shade tens of millions of fragments per frame.

**Consequences:**  
- Severe frame rate drops (chuggy animation) during what should be a smooth, exhilarating warp jump.
- Animation timer desynchronization (a 1.5-second animation takes 4 seconds of wall-clock time due to frame lag).
- Incomplete navigation triggers.

**Prevention:**  
1. **Cap Particle Count:** Limit star particles to 1,000–2,000 maximum (sufficient for high visual density without overdraw collapse).
2. **Clamp Device Pixel Ratio:** Enforce `renderer.setPixelRatio(Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.5))` on full-screen warp canvases. Never allow raw 3x pixel ratios for full-screen blending shaders.
3. **Geometry Efficiency:** Use a single pre-allocated `THREE.BufferGeometry` with `Float32Array` attributes. Avoid fat-line meshes; use simple single-pass stretched lines or custom point shaders where vertex position stretch is computed directly in the vertex shader.
4. **Depth Write Disabled:** Ensure `material.depthWrite = false` and `material.depthTest = false` so the GPU does not perform unnecessary depth buffer operations for full-screen cosmetic particles.

**Detection:**  
- Chrome DevTools "Rendering" tab -> enable "Paint flashing" and observe GPU rasterization time.
- Emulate 4x CPU/GPU throttling in DevTools; verify that FPS stays consistently $\ge 50$ FPS.

---

### Pitfall 3: iOS Safari Web Audio Autoplay Policy & Asynchronous Unlock Trap

**What goes wrong:**  
When the user clicks "Mula Misi" (Launch Mission), the app attempts to initialize procedural Web Audio sound effects (hyperspace rumble, whoosh, laser charge). On iOS Safari and Chrome Mobile, the browser silences or completely blocks the audio output. The `AudioContext` remains locked in `"suspended"` state. Even worse, if `audioCtx.resume()` is placed inside a promise chain (`.then()`), `setTimeout`, or asynchronous dynamic import, Safari treats it as an untrusted background invocation and rejects the resume request without throwing a catchable error.

**Why it happens:**  
Apple Safari strictly requires `audioContext.resume()` or creating an active node to occur **synchronously within the direct execution call stack of a user interaction gesture** (`touchstart`, `touchend`, or `click`). Any microtask tick, `await`, or timer breaks the trusted gesture execution window.

**Consequences:**  
- Warp transition plays in dead silence on all iOS devices.
- Console littered with `The AudioContext was not allowed to start. It must be resumed (or created) after a user gesture on the page.`
- If the code awaits `audioCtx.resume()` before proceeding with navigation, the entire app freezes and navigation never executes!

**Prevention:**  
1. **Synchronous Eager Unlock:** Maintain a centralized Web Audio singleton (`src/lib/kids/sound.ts`). On the immediate click of the Launch button (synchronous, before any `await` or `setTimeout`), call:
   ```typescript
   if (soundEngine.ctx.state === 'suspended') {
     soundEngine.ctx.resume(); // Synchronous call inside click event handler
   }
   ```
2. **Silent Warm-up Buffer:** On first user interaction anywhere in the app, play a 1-sample silent audio buffer through a zero-gain node to unlock the audio hardware once and for all.
3. **Never Block on Audio Promises:** Sound effect playback must be fire-and-forget. Never gate visual navigation or route transitions behind an AudioContext promise resolution. If audio fails or is suspended, visual navigation must proceed unhindered.

**Detection:**  
- Test in real iOS Safari (or Xcode iOS Simulator Safari). Inspect web inspector console for autoplay warnings.
- Verify audio plays reliably on the very first touch without requiring two taps.

---

### Pitfall 4: Navigation Race Conditions & Premature Component Unmount in Next.js Static Export

**What goes wrong:**  
In Next.js App Router (`output: 'export'`), calling `router.push('/level/6-3-...')` immediately starts the client-side router transition. If `router.push()` is called at the start of the 1.5s warp animation, Next.js quickly loads the static page chunk and unmounts the outgoing `PlanetaryExplorer` component. Because the `WarpOverlay` is rendered inside `PlanetaryExplorer`, it gets ripped out of the DOM mid-animation (e.g. at 300ms), resulting in a sudden jarring flash.  
Conversely, if `router.push()` is delayed until the warp animation completes (`onComplete`), but Next.js static asset retrieval or hydration stalls on GitHub Pages (due to network latency or browser CPU spikes from Three.js), the warp animation finishes, fades to black, and the user is left staring at a frozen black screen with no visual feedback.

**Why it happens:**  
Decoupling the visual transition lifecycle from Next.js route resolution. Next.js does not provide built-in exit transitions for nested client components in static export mode.

**Consequences:**  
- Warp animation is aborted prematurely with a harsh DOM repaint flash.
- Or user gets stuck on a black screen if network prefetching fails.
- If the user clicks "Skip" or hits "Escape", multiple conflicting `router.push()` calls occur, throwing uncaught route navigation errors.

**Prevention:**  
1. **Pre-fetch Target Route:** Prior to or upon opening the telemetry HUD, call `router.prefetch(destRoute)` so the static MDX page chunk is already warm in the browser cache.
2. **Two-Phase Timed Sequence with Fallback:**
   - Phase 1: On Launch click, trigger warp animation and play procedural sound.
   - Phase 2: At $T = 1.0\text{s}$ (when warp reaches maximum velocity / optical whiteout), invoke `router.push(destRoute)` wrapped in React `startTransition`.
   - Phase 3: At $T = 2.0\text{s}$, hard timeout fallback ensures cleanup and unmount even if route transition was delayed.
3. **Idempotent Skip Navigation:** Clicking "Skip" or pressing Escape must immediately cancel all active timeouts, stop audio synthesis nodes, and execute an immediate single `router.push(destRoute)`. Guard with an `isNavigating` boolean ref.
4. **Preserve Origin Query Parameters:** Always route through `attachOriginToRoute(destRoute, 'planets', activePlanet.id)` so the destination lesson retains the exact return vector back to the originating planet.

**Detection:**  
- Simulate 3G network throttling in DevTools Network tab.
- Click "Launch Mission" and rapidly press "Escape". Verify smooth navigation without duplicate route pushes or stuck overlays.

---

### Pitfall 5: WCAG 2.3.3 Vestibular Motion Sickness & Reduced-Motion Bypass Failure

**What goes wrong:**  
High-speed optical flow animations—especially radial starfield warps where particles rapidly streak toward the user with simulated depth/zoom—are a major clinical trigger for vestibular disorders, vertigo, nausea, dizziness, and visual migraines in children and adults. If the warp animation runs automatically without checking `prefers-reduced-motion` or only "slows down" the streaks, it violates WCAG 2.3.3 (Animation from Interactions - Level AAA) and WCAG 2.2.2 (Pause, Stop, Hide).

**Why it happens:**  
Developers assume reduced motion only applies to CSS transitions, forgetting that Three.js canvas render loops and WebGL shaders completely bypass CSS media queries. Simply lowering particle speed does not prevent motion sickness; radial expansion itself is the vestibular trigger.

**Consequences:**  
- Physical discomfort, nausea, or dizziness for vestibular-sensitive students.
- Failure of accessibility audit and compliance requirements.

**Prevention:**  
1. **Use Established Hook:** Read `const prefersReducedMotion = useReducedMotion()` (from `src/hooks/use-reduced-motion.ts`).
2. **Instant Clean Bypass:** If `prefersReducedMotion === true`:
   - Do NOT run the 3D starfield canvas or optical streaks.
   - Replace with a gentle 300ms opacity cross-fade or an instant route push accompanied by an accessible ARIA announcement (`role="status"`: *"Melancarkan misi..."* / *"Launching mission..."*).
   - Skip procedural high-frequency audio whooshes; play only a subtle low-frequency chime or complete silently.
3. **Always-Available Skip Button:** For users without OS-level reduced motion enabled, provide a persistent, high-contrast, accessible "Langkau / Skip" button (and Escape key handler) with a $\ge 44 \times 44\text{px}$ touch target.

**Detection:**  
- In Chrome DevTools: Command Menu -> "Emulate CSS prefers-reduced-motion: reduce".
- Click "Launch Mission" in the HUD: the app must jump immediately without any zooming particles or radial streaks.

---

## Moderate Pitfalls

Mistakes that degrade audio quality, corrupt sound states, cause memory leaks, or drop routing parameters.

---

### Pitfall 6: Web Audio Gain Ramping Clicks, Pops & AudioNode Memory Leaks

**What goes wrong:**  
When stopping a procedural warp sound effect (e.g. on skip, navigation completion, or unmount), calling `oscillator.stop()` immediately or abruptly setting `gainNode.gain.value = 0` causes an audible sharp digital click or pop in the speakers/headphones. Furthermore, creating new `OscillatorNode`, `BiquadFilterNode`, or `AudioBufferSourceNode` instances every time a warp is triggered without disconnecting them from `audioCtx.destination` causes memory leaks and climbs CPU audio thread usage.

**Why it happens:**  
Instantaneously cutting an audio signal when the waveform is at a non-zero amplitude creates a discontinuous square step in the analog voltage, which speakers output as an abrasive pop. In Web Audio, nodes that remain connected to the destination graph are retained in memory by the browser's audio processing thread.

**Consequences:**  
- Unpleasant, harsh audio clicks that startle young kids wearing headphones.
- Calling `gainNode.gain.exponentialRampToValueAtTime(0, time)` throws an unhandled DOMException because exponential ramps cannot mathematically reach zero!

**Prevention:**  
1. **Smooth Linear / Target Ramping:** Always ramp gain down smoothly to zero (or 0.0001) over 30–50ms before stopping:
   ```typescript
   const stopTime = audioCtx.currentTime + 0.05;
   gainNode.gain.setValueAtTime(gainNode.gain.value, audioCtx.currentTime);
   gainNode.gain.linearRampToValueAtTime(0.0001, stopTime);
   oscillator.stop(stopTime);
   setTimeout(() => {
     oscillator.disconnect();
     gainNode.disconnect();
   }, 60);
   ```
2. **Never Ramp to Literal 0 with Exponential:** If using exponential ramps, ramp to `0.0001`, then call `setValueAtTime(0, stopTime)`.
3. **Node Lifecycle Cleanup:** Always disconnect all nodes (`source.disconnect()`, `filter.disconnect()`, `gain.disconnect()`) upon completion or cancellation.

**Detection:**  
- Wear headphones and trigger warp launch, then immediately press "Skip" or Escape multiple times. Listen for any clicks or popping artifacts.

---

### Pitfall 7: Background Music Ducking State Collision & Desynchronization

**What goes wrong:**  
In v1.6 (Phase 30), a global `MusicContext` was introduced in `background-music.tsx` with audio ducking (`isDucked: boolean`, reducing background music volume to 20% during speech voiceover). If the new procedural warp sound effect also triggers ducking, but the user skips the warp, closes the dialog, or navigates to a new page, `setDucked(false)` might never get called. The background music remains permanently ducked at 20% volume for the remainder of the session, or abruptly snaps back to 100% mid-warp.

**Why it happens:**  
Multiple independent systems (Speech Synthesis vs Warp SFX) contending for a single binary `isDucked` flag without a reference count or prioritized manager.

**Consequences:**  
- Background music becomes barely audible (stuck at 20%) after playing a warp cutscene.
- Competing ducking requests cause erratic volume fluctuations.

**Prevention:**  
1. **Coordinated Ducking or Standalone Level Balance:** Evaluate whether warp SFX requires music ducking. If warp sound duration is only 1.2–1.5 seconds, mixing it nicely over the music (at volume 0.4–0.5) avoids ducking complexity altogether.
2. **If Ducking is Used, Enforce RAII Cleanup:**
   ```typescript
   useEffect(() => {
     musicContext?.setDucked(true);
     return () => {
       musicContext?.setDucked(false);
     };
   }, [musicContext]);
   ```
3. **Never Mutate Persisted Volume:** Adhere strictly to Decision D-10: only duck runtime playback volume (`audioRef.current.volume`), never overwrite the user's saved preference in `localStorage`.

**Detection:**  
- Launch a mission, skip midway, check that `localStorage.getItem('kids-music-volume')` is unchanged and music volume restores to normal 100% levels.

---

### Pitfall 8: Malay Vocabulary Guard Rejection (`scripts/check-ms-vocabulary.js`)

**What goes wrong:**  
Authoring 8 new Tahun 3 lessons in `src/content/kids/ms/*.mdx` accidentally introduces prohibited vocabulary or English residual phrases. When CI runs `npm run check:vocab`, the build immediately fails with non-zero exit status, blocking deployment.

**Specific Forbidden Terms & Patterns:**
- `bodil` (invented non-word; must use `lawak`).
- `bedtime` (untranslated; must use `sebelum tidur`).
- `superhero` (untranslated; must use `adiwira`).
- `level` (bare English word; must use `tahap` in all prose, headings, and explanations).
- English residuals: `bahasa inggeris`, `The cat sat`, `on the mat`.
- Untranslated placeholder text or English code strings leaking into UI copy.

**Why it happens:**  
Authors translating English technical concepts (e.g. "next level", "bedtime story generator", "superhero prompt") naturally use common colloquial loanwords that are explicitly forbidden by the project's pedagogical guard.

**Consequences:**  
- `npm run check:vocab` fails in CI, preventing PR merge and breaking static export release certification.

**Prevention:**  
1. **Run Local Pre-commit Check:** Always run `node scripts/check-ms-vocabulary.js` before committing any new or modified `.mdx` files.
2. **Use Established Domain Terminology:**
   - Level -> `Tahap`
   - Prompt -> `Prompt` or `Arahan`
   - AI -> `AI` or `Kecerdasan Buatan`
   - Superpower / Superhero -> `Kuasa Luar Biasa` / `Adiwira`
   - Challenge -> `Cabaran`
3. **Clean Indonesian Separation:** Ensure genuine Bahasa Melayu KSSR phrasing; avoid Indonesian terms (e.g. do not use `bisa`, `banget`, `gimana`, `unduh`).

**Detection:**  
- Run `npm run check:vocab` locally. Output must read: `✅ ms vocabulary guard: scanned 43 file(s) ... 0 offenders`.

---

### Pitfall 9: KSSR Tahun 3 Curriculum Misalignment & Cognitive Complexity Skew

**What goes wrong:**  
Tahun 3 students are 9 years old. Writing lessons that assume abstract programming concepts (e.g. JSON schemas, boolean logic, recursion) or conversely, treating them like Tahun 1 (basic 3-letter words) undermines educational value and fails KSSR Semakan pedagogical standards. Alternatively, breaking the canonical 7-stage interactive lesson structure breaks automated test suites.

**Why it happens:**  
Authoring prompt lessons without grounding them in the official MOE Malaysia KSSR Year 3 syllabus (DSKP Semakan) for each subject world:
- **Bulan (BM):** Imbuhan awalan/akhiran, kata hubung, simpulan bahasa, bina ayat deskriptif.
- **Marikh (English):** Past simple verbs, comparative adjectives, describing routines & hobbies.
- **Zuhrah (Matematik):** Nombor bulat hingga 10,000, pecahan wajar, perpuluhan, darab/bahagi asas.
- **Utarid (Pendidikan Moral):** Tanggungjawab di sekolah, menghormati warga sekolah, kejujuran.
- **Musytari (Sains):** Gigi manusia & penjagaan, klasifikasi haiwan (karnivor/herbivor/omnivor), sistem suria.
- **Zuhal (Sejarah):** Sejarah sekolah, sejarah keluarga asas, tokoh tempatan, perpaduan.
- **Uranus (RBT):** Mereka bentuk projek berasaskan bahan kitar semula, asas reka bentuk sistem pengaturcaraan.
- **Neptun (PSV):** Campuran warna tertier, teknik capan/corak, arca dan bentuk 3D.

**Consequences:**  
- Prompts are either too trivial or incomprehensible for 9-year-olds.
- Content fails `subject-lessons-stages.test.ts` if any level deviates from the mandatory 7 `<Section>` stages with interactive widgets (`<WordPredictor>`, `<DragDropPrompt>`, `<MagicWords>`, `<PromptDoctor>`, `<LevelComplete>`).

**Prevention:**  
1. **Strict 7-Stage Architectural Contract:** Every new Tahun 3 level file (both `.mdx` and `level-content.ts`) must feature exactly 7 stages:
   - Stage 1: Narrative Introduction (Peromfu)
   - Stage 2: Prompt Concept Explainer
   - Stage 3: Challenge 1 (`WordPredictor`)
   - Stage 4: Challenge 2 (`DragDropPrompt`)
   - Stage 5: Challenge 3 (`MagicWords`)
   - Stage 6: Challenge 4 (`PromptDoctor`)
   - Stage 7: Celebration (`LevelComplete`)
2. **Align with DSKP Tahun 3:** Review official KSSR Year 3 benchmarks before drafting stage prompts. Keep reading passages under 80 words per stage.

**Detection:**  
- Automated test `src/__tests__/kids/subject-lessons-stages.test.ts` scans all level files for section count and component hierarchy.

---

## Minor Pitfalls

Mistakes that cause visual glitches, HUD badge inconsistencies, or minor performance degradation.

---

### Pitfall 10: `requestAnimationFrame` Timestamp Delta Spikes on Tab Backgrounding

**What goes wrong:**  
If a user switches browser tabs while the warp transition is running, browsers throttle or pause `requestAnimationFrame`. When the user switches back, `performance.now() - lastTime` produces an enormous delta (e.g. 5.0 seconds instead of 0.016s). If the particle position update multiplies speed by raw `delta`, particles shoot to infinity (`NaN` or millions of units away), corrupting the camera view.

**Why it happens:**  
Assuming continuous 60 FPS delivery without clamping `delta`.

**Prevention:**  
Always clamp delta time in the render tick:
```typescript
const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
```

**Detection:**  
- Switch tabs during warp animation, wait 5 seconds, switch back. Particles should smoothly resume without jumping or disappearing.

---

### Pitfall 11: HUD Year-2 Hardcoding Breaking Year-3 Badges in `planetary-hud.tsx`

**What goes wrong:**  
In `planetary-hud.tsx`, line 213 and line 276 currently check `activeFeature.year === 2` to display amber year badges:
```tsx
activeFeature.year === 2
  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40 font-bold'
  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
```
and:
```tsx
{activeFeature.year === 2 && (
  <span data-testid="year-2-badge">
    {isMs ? 'Tahun 2' : 'Year 2'}
  </span>
)}
```
When Feature 3 (Year 3) is unlocked, it will either show the default cyan styling without a launch button badge, or miss the `data-testid="year-3-badge"`, breaking unit tests and confusing the learner.

**Why it happens:**  
Incremental feature addition without generalizing the badge renderer.

**Prevention:**  
Refactor the year badge rendering to dynamically support `feat.year`:
```tsx
<span
  data-testid={`year-${activeFeature.year}-badge`}
  className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-normal normal-case bg-slate-900/85 text-emerald-300 border border-emerald-400/50 shadow-sm"
>
  {isMs ? `Tahun ${activeFeature.year}` : `Year ${activeFeature.year}`}
</span>
```
Assign Year 3 an authentic distinct accent (e.g. emerald or purple) to clearly distinguish Tahun 1, Tahun 2, and Tahun 3 missions.

**Detection:**  
- Verify all 8 planets in cartography mode display the correct badge when selecting Feature 3.

---

### Pitfall 12: High-DPI Screen DPI Rendering Overhead

**What goes wrong:**  
Rendering the full-screen Three.js warp animation at native device pixel ratio on a 4K display or iPhone 15 Pro (DPI = 3) forces the WebGL renderer to rasterize over 8 million pixels 60 times a second. The GPU fans spin up, mobile devices heat up, and frames stutter.

**Prevention:**  
Strictly enforce:
```typescript
renderer.setPixelRatio(Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.5));
```
Capping pixel ratio at 1.5 provides crisp visuals on mobile screens while reducing fragment shader workload by over 50%.

---

## Phase-Specific Warnings & Roadmap Action Plan

| Phase Focus | Critical Pitfalls to Avoid | Concrete Mitigation / Quality Gate |
|---|---|---|
| **Phase A: 3D Cosmic Warp Flight Transitions** | Concurrent WebGL context crash, GPU overdraw collapse, RAF leaks, premature unmount during Next.js navigation. | 1. Limit particles to $\le 2000$.<br>2. Clamp pixelRatio to 1.5.<br>3. Pause background canvas render loop.<br>4. Dispose geometries/materials/context on exit.<br>5. Prefetch destination route before warp launch.<br>6. Implement 1-click skip & Escape key handler. |
| **Phase B: Procedural Web Audio Synthesis** | iOS Safari autoplay block, clicks/pops on gain ramp-down, ducking desync with background music. | 1. Synchronously resume AudioContext in user gesture callstack.<br>2. Use `linearRampToValueAtTime` over 30–50ms to zero; avoid raw `exponentialRampToValueAtTime(0)`.<br>3. Disconnect all nodes after playback.<br>4. Do not overwrite user-persisted music volume. |
| **Phase C: Reduced-Motion & A11Y Compliance** | Vestibular motion sickness (WCAG 2.3.3), visual-only fallback failure. | 1. Detect `useReducedMotion()`.<br>2. When true, bypass Three.js warp completely; use instant 300ms cross-fade.<br>3. Provide ARIA live status announcements. |
| **Phase D: Inner Planets Tahun 3 Curriculum** (Bulan, Marikh, Zuhrah, Utarid) | Prohibited vocabulary rejection (`scripts/check-ms-vocabulary.js`), stage count mismatch. | 1. Strictly verify no `bodil`, `bedtime`, `superhero`, bare `level`, or English residuals.<br>2. Maintain canonical 7-stage structure per level in BM & EN.<br>3. Run `npm run check:vocab` locally. |
| **Phase E: Outer Planets Tahun 3 Curriculum** (Musytari, Zuhal, Uranus, Neptun) | Indonesian loanword contamination, syllabus complexity drift. | 1. Align with MOE DSKP Tahun 3 for Sains, Sejarah, RBT, PSV.<br>2. Ensure age-appropriate vocabulary (9-year-olds).<br>3. Validate closure imports and bilingual integrity. |
| **Phase F: Cartography Activation & Origin Routing** | Hard-coded Year-2 HUD badges, lost `?world=` origin query parameters on warp return. | 1. Generalize HUD year badges for Year 3.<br>2. Set `hasMission: true` for Feature 3 across all 8 planets in `planets.ts`.<br>3. Ensure `attachOriginToRoute` is preserved through warp transitions. |
| **Phase G: Verification & Static Release Certification** | Test suite regressions, TypeScript/ESLint warnings, broken static export. | 1. Maintain 100% green tests across all 43 static level routes.<br>2. Verify `npm run verify`, `npm run check:closure`, and `npm run check:vocab`.<br>3. Certify clean `out/` export for GitHub Pages. |

---

## Sources & Evidence

- **Three.js WebGL Guidelines:** Context Loss Handling & BufferGeometry Disposal (`three/src/renderers/WebGLRenderer.js`, Three.js documentation).
- **Web Audio API Specification (W3C):** Autoplay Policy & AudioParam Automation (`linearRampToValueAtTime`, `setTargetAtTime`, avoiding discontinuous step artifacts).
- **W3C WCAG 2.3.3 & 2.2.2:** Animation from Interactions, Vestibular Disorder Prevention, and prefers-reduced-motion media query standards.
- **Next.js App Router Static Export:** Client-side route transitions, chunk prefetching, and component lifecycle unmount patterns in `output: 'export'`.
- **Sekolah Prompt-Fu Codebase References:**
  - `scripts/check-ms-vocabulary.js`: Strict Bahasa Melayu vocabulary scanner.
  - `src/components/kids/planets/planetary-canvas.tsx`: SSR-safe Three.js canvas & WebGL disposal.
  - `src/components/kids/layout/background-music.tsx`: Music ducking and user gesture unlock patterns.
  - `src/hooks/use-reduced-motion.ts`: Media query hook for vestibular compliance.
  - `src/lib/kids/lesson-origin.ts`: Closed allowlist origin tracking contract.
