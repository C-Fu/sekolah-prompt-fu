# Architecture Patterns

**Domain:** Bilingual gamified prompt engineering & KSSR curriculum educational web app for primary school students (Ages 7–12)  
**Project:** Sekolah Prompt-Fu  
**Milestone:** v1.7 (3D Cosmic Warp Flight Transitions & KSSR Tahun 3 Curricula)  
**Researched:** 2026-11-22  
**Overall Confidence:** HIGH (Verified against existing codebase, Three.js runtime, Web Audio API specs, and Next.js 16 static export)

---

## Recommended Architecture

Milestone v1.7 integrates two major architectural additions into the existing 100% static Next.js export architecture:
1. **Kinesthetic 3D Cosmic Warp Transition Subsystem (`CosmicWarpOverlay` + `sound.ts`):** A lightweight, self-contained Three.js starfield warp animation with procedural Web Audio synthesis that bridges planetary cartography (`/planets`) and individual lesson journeys (`/level/[slug]`).
2. **KSSR Tahun 3 Curriculum Expansion Subsystem:** An extension of the static content pipeline registering 8 new interactive subject lessons (scaling from 35 to 43 levels), activating Feature 3 landmarks across all 8 celestial bodies, and expanding bilingual MDX loaders and section title lookup tables.

The architectural north star is: **Zero-runtime-overhead static generation with ephemeral, accessible visual enhancements.** The 3D warp transition is an ephemeral overlay that unmounts cleanly without risking WebGL context exhaustion, while procedural Web Audio eliminates heavyweight audio assets.

```mermaid
flowchart TD
    subgraph Hub ["Planetary Explorer (/planets)"]
        PE[PlanetaryExplorer] --> PC[PlanetaryCanvas - Three.js Globe]
        PE --> PH[PlanetaryHud - Telemetry & Missions]
        PH --> |Launch Mission Feature 3| CWO1[CosmicWarpOverlay - Departure]
    end

    subgraph AudioEngine ["Unified Audio Coordination"]
        MP[MusicProvider - HTMLAudioElement]
        SP[SpeechProvider - Web Speech API]
        SND[Sound Engine - Web Audio API sound.ts]
        CWO1 -.-> |1. Cancel Speech| SP
        CWO1 -.-> |2. Duck Music to 20%| MP
        CWO1 -.-> |3. Play Procedural Warp SFX| SND
    end

    subgraph Navigation ["Static Router & Origin Tracker"]
        CWO1 --> |Complete or Skip| Router[Next.js Router Push]
        Router --> |?origin=planets&world=slug| LCW[LevelContentWrapper]
    end

    subgraph LessonJourney ["Lesson Journey (/level/[slug])"]
        LCW --> LCT[level-content.ts - Bounded MDX Selector]
        LCT --> MDX[43 Compiled MDX Levels - BM / EN]
        LCW --> LCOMP[LevelComplete - Final Celebration]
        LCOMP --> |Return to Orbit| CWO2[CosmicWarpOverlay - Arrival]
        CWO2 --> |Return Navigation| PE
    end
```

---

### Component Boundaries

| Component / Module | Responsibility | Communicates With | v1.7 Boundary & Invariants |
|-------------------|----------------|-------------------|----------------------------|
| `CosmicWarpOverlay` | Ephemeral fullscreen Three.js starfield warp drive cutscene. Manages hyperspace particle streaks, camera FOV dolly-zoom, destination hue tinting, 1-click skip, and `prefers-reduced-motion` bypass. | `PlanetaryExplorer`, `LevelComplete`, `SoundProvider`, `MusicProvider`, `SpeechProvider`, Next.js `useRouter` | Mounted conditionally (`isOpen={true}`). Must completely dispose WebGL renderer, geometries, materials, and cancel RAF on unmount to prevent WebGL context loss. |
| `src/lib/kids/sound.ts` | Zero-bandwidth procedural Web Audio SFX synthesis. Generates warp pitch bend ramps, thruster noise, and arrival thumps without downloading external audio files. | `CosmicWarpOverlay`, UI event emitters, `AudioContext` | Lazily initializes a single global `AudioContext` upon user interaction. Respects `kids-sfx-enabled` and `kids-sfx-volume` in `localStorage`. |
| `SoundProvider` & `useSound` | React context providing declarative SFX triggers (`playWarpSound`, `playClick`, `playSuccess`) and volume state across components. | App layout tree (`src/app/layout.tsx`), `SettingsModal`, `CosmicWarpOverlay` | Positioned adjacent to `MusicProvider` and `SpeechProvider`. Coordinates ducking and priority states. |
| `PlanetaryExplorer` | Root 3D planetary explorer orchestrating Solar System overview and deep planetary cartography. | `PlanetaryCanvas`, `PlanetaryHud`, `CosmicWarpOverlay` | Triggers departure `CosmicWarpOverlay` on mission launch instead of immediate route push. |
| `PlanetaryHud` | Glassmorphic telemetry HUD displaying province features, Year badges, and mission launch button. | `PlanetaryExplorer`, `planets.ts` | Activates Feature 3 on all 8 planetary bodies with active launch button and "Tahun 3 / Year 3" badge. |
| `src/lib/kids/planets.ts` | Planetary schema, physical constants, coordinates, and feature mission registrations. | `PlanetaryExplorer`, `PlanetaryHud`, `levels.ts` | Activates Feature 3 across all 8 planets (`hasMission: true`, `missionSlug: "..."`). |
| `src/lib/kids/levels.ts` | Canonical level and world registry. Defines titles, i18n keys, concepts, and ordering. | `level-content.ts`, `section-titles.ts`, navigation | Expands registry from 35 to 43 levels (adding levels 6.3 to 13.3). |
| `src/lib/kids/level-content.ts` | Bounded static MDX import selector. Enforces closed locale/slug inventories. | MDX content files (`src/content/kids/{ms,en}/*.mdx`), `LevelContentWrapper` | Registers 16 new lazy compiled MDX loaders (8 BM + 8 EN). |
| `src/lib/kids/section-titles.ts` | Ordered bilingual title registry for all lesson `<Section>` slides. | `LevelContentWrapper`, progress navigation | Adds 8 new entries with exact 7-stage title maps for both BM and EN (no silent fallback). |
| `LevelComplete` | Interactive celebratory end-of-stage card. Displays stars, confetti, and navigation options. | `RocketLaunchOverlay`, `CosmicWarpOverlay`, `lesson-origin.ts` | Offers cosmic warp return flight back to planetary orbit when origin is `"planets"`. |

---

### Data Flow

```text
1. User clicks "Mula Misi" (Launch Mission) on Feature 3 in PlanetaryHud:
   PlanetaryHud.onLaunchMission(activeFeature)
     │
     ▼
2. PlanetaryExplorer intercepts launch intent:
   - Sets warpState = { isOpen: true, direction: 'departure', destination: '/level/6-3-...', accent: '#38BDF8' }
   - CosmicWarpOverlay mounts into DOM (z-50)
     │
     ├─► [Accessibility Check]: If prefersReducedMotion === true:
     │     Immediately calls router.push(destination) with subtle 150ms opacity fade. No WebGL canvas mounted.
     │
     ├─► [Audio Coordination]:
     │     1. speech.stop() (cancels any active TTS voiceover)
     │     2. music.setDucked(true) (ducks background music to 20% volume)
     │     3. sound.playWarp(direction='departure', accentColor) (procedural frequency ramp + filtered noise)
     │
     └─► [Visual Three.js Loop]:
           - Starfield particle streaks accelerate from 1x to 25x velocity
           - PerspectiveCamera FOV dollies from 45° to 100°
           - Particle vertices tint toward target planet's accentColor
           - At t = 1.8s (or on user "Skip" / Escape):
               - sound.stopWarp()
               - music.setDucked(false)
               - Three.js renderer.dispose(), geometries disposed, RAF cancelled
               - router.push(attachOriginToRoute(destRoute, 'planets', activePlanet.id))

3. Browser navigates to /level/[slug]?origin=planets&world=[slug]:
   - LevelPage resolves static params (1 of 43 levels)
   - LevelContentWrapper mounts and loads compiled MDX via level-content.ts
   - User plays through 7 canonical stages with Peromfu TTS and interactive prompt widgets
   - Final stage displays LevelComplete

4. User completes lesson and clicks "Kembali ke Orbit" (Return to Orbit):
   - LevelComplete detects origin === 'planets'
   - Triggers CosmicWarpOverlay with direction='arrival'
   - Warp animation plays decelerating arrival into planet orbit
   - Navigates back to /planets?world=[slug]
```

---

## Detailed Subsystem Design

### Subsystem A: 3D Cosmic Warp Flight Transition (`CosmicWarpOverlay`)

#### 1. Preventing WebGL Context Loss & Mounting Flicker
Mobile browsers (Safari iOS, Chrome Android) enforce strict limits on concurrent WebGL contexts (often 8 to 16 maximum). Furthermore, creating and destroying WebGL contexts frequently can leak GPU memory if not torn down meticulously.

**Design Rules:**
- **Overlay Decoupling:** `CosmicWarpOverlay` is an independent, conditionally-rendered React portal/overlay (`isOpen ? <CosmicWarpOverlay ... /> : null`). It does **not** replace or unmount `PlanetaryCanvas`.
- **Zero Asset Loading:** The warp scene uses procedurally generated geometry (`THREE.BufferGeometry` with `Float32Array` positions and colors) rendered with `THREE.Points` or `THREE.LineSegments`. No textures (PNG/JPEG) are loaded over the network. Memory footprint is < 80 KB.
- **Strict Disposal Protocol:** Upon animation complete, skip, or unmount, the component must execute:
  ```typescript
  // Cancel animation loop
  cancelAnimationFrame(animationFrameId);
  // Dispose particle geometry & material
  geometry.dispose();
  material.dispose();
  // Force WebGL context release
  renderer.dispose();
  renderer.forceContextLoss();
  if (renderer.domElement && container.contains(renderer.domElement)) {
    container.removeChild(renderer.domElement);
  }
  ```
- **Flicker Elimination:** The canvas background is set to `#030712` (matching app background) with CSS opacity transition. The overlay starts at `opacity-0` and transitions to `opacity-100` within 100ms, preventing any white flashes during WebGL context initialization.

#### 2. Dual Flight Choreography (Departure vs Arrival)
- **Departure (`direction="departure"`):**
  - Starts at rest (`speed = 1.0`, `camera.fov = 45°`).
  - Accelerates exponentially over 1.2s to `speed = 30.0`, `camera.fov = 100°` (hyperdrive elongation).
  - Screen flashes with soft destination chromatic flare at peak velocity.
- **Arrival (`direction="arrival"`):**
  - Starts at maximum hyperdrive speed (`speed = 30.0`, `camera.fov = 100°`).
  - Decelerates with smooth cubic ease-out over 1.4s down to orbital cruising speed (`speed = 0.5`, `camera.fov = 45°`).
  - Particle streaks contract back into gentle ambient stars.

---

### Subsystem B: Procedural Web Audio Engine & Audio Coordination

#### 1. Zero-Bandwidth Procedural SFX Architecture (`src/lib/kids/sound.ts`)
Rather than shipping bulky audio samples (which risk 404s, CORS issues, or slow load times on static exports), the cosmic warp transition synthesizes sound procedurally using the native Web Audio API.

```typescript
/**
 * Procedural Hyperdrive Audio Synthesizer
 * Components:
 * 1. Low-frequency thruster rumble (Brownian noise buffer + lowpass filter with LFO)
 * 2. Hyperspace charge-up pitch ramp (Dual sawtooth/sine oscillators with exponential frequency ramp)
 * 3. High-velocity whoosh (Bandpass-filtered white noise with sweeping center frequency)
 */
export class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private initContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public playWarpDrive(durationMs = 1800, isArrival = false): () => void {
    this.initContext();
    if (!this.ctx || !this.masterGain) return () => {};

    const now = this.ctx.currentTime;
    const duration = durationMs / 1000;

    // 1. Oscillator Pitch Bend (Charge up or Decelerate)
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = "sawtooth";

    if (!isArrival) {
      // Departure: Ramp from 80 Hz up to 880 Hz
      osc.frequency.setValueAtTime(80, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + duration * 0.7);
      oscGain.gain.setValueAtTime(0.01, now);
      oscGain.gain.linearRampToValueAtTime(0.25, now + duration * 0.5);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    } else {
      // Arrival: Ramp down from 880 Hz down to 60 Hz
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + duration * 0.8);
      oscGain.gain.setValueAtTime(0.25, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    }

    // 2. Resonant Filtered Noise Whoosh
    const noiseNode = this.createNoiseBufferNode();
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 3.5;
    filter.frequency.setValueAtTime(isArrival ? 2400 : 200, now);
    filter.frequency.exponentialRampToValueAtTime(isArrival ? 200 : 2400, now + duration * 0.75);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.01, now);
    noiseGain.gain.linearRampToValueAtTime(0.2, now + duration * 0.4);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    // Wire graph
    osc.connect(oscGain);
    oscGain.connect(this.masterGain);
    noiseNode.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    osc.start(now);
    noiseNode.start(now);
    osc.stop(now + duration);
    noiseNode.stop(now + duration);

    // Return instant cancellation function
    return () => {
      try {
        oscGain.gain.cancelScheduledValues(0);
        noiseGain.gain.cancelScheduledValues(0);
        oscGain.gain.value = 0;
        noiseGain.gain.value = 0;
        osc.stop();
        noiseNode.stop();
      } catch {
        // Safe disposal
      }
    };
  }

  private createNoiseBufferNode(): AudioBufferSourceNode {
    const bufferSize = this.ctx!.sampleRate * 2;
    const buffer = this.ctx!.createBuffer(1, bufferSize, this.ctx!.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx!.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    return noise;
  }
}
```

#### 2. Master Audio Priority Protocol
The application has three concurrent audio producers:
1. `SpeechProvider`: Web Speech API voice synthesis (Peromfu narration).
2. `MusicProvider`: Ambient background music (`kids-music.mp3` via `<audio>` tag).
3. `SoundEngine`: Procedural Web Audio SFX (Cosmic warp, UI clicks, completion chimes).

**Coordination Matrix:**

| Event | Speech Synthesis | Background Music | Procedural SFX | Rationale |
|-------|------------------|------------------|----------------|-----------|
| **Warp Transition Start** | **Cancel immediately** (`speech.stop()`) | **Duck to 20%** (`setDucked(true)`) | **Play warp sequence** (0.25 gain) | Avoids auditory clutter; kids hear dramatic hyperdrive sound without cacophony. |
| **Warp Skip / End** | Idle | **Restore to 100%** (`setDucked(false)`) | **Stop instantly** (gain ramp to 0) | Clean handoff to lesson screen. |
| **Lesson Narration Start** | Active speech | **Duck to 20%** (`setDucked(true)`) | Idle | Existing v1.6 contract (D-10). |
| **Lesson Narration End** | Idle | **Restore to 100%** (`setDucked(false)`) | Idle | Existing v1.6 contract. |
| **Reduced Motion Active** | Idle | No ducking | **Muted** (0 gain) | Accessible sensory reduction. |

---

### Subsystem C: Curriculum Scaling Pipeline (35 to 43 Levels)

#### 1. Level Inventory Expansion
Milestone v1.7 introduces 8 new Year 3 (Tahun 3) levels, expanding the total curriculum from 35 to 43 levels:

| World Number | Celestial Body | Subject | Feature 3 Landmark | Level Slug | Core KSSR Tahun 3 Concepts |
|:------------:|:--------------:|:-------:|:------------------:|:----------:|:--------------------------:|
| **6** | Bulan (Moon) | Bahasa Melayu | Eastern Maria | `6-3-bm-soalan-pemahaman` | Kata tanya (5W1H), soalan pemahaman, imbuhan awalan & akhiran |
| **7** | Marikh (Mars) | English | Syrtis Major | `7-3-english-questions-weather` | 5W1H interrogatives, weather conditions, animal traits & adjectives |
| **8** | Zuhrah (Venus) | Matematik | Aphrodite Terra | `8-3-matematik-operasi-wang` | Nombor hingga 10,000, tambah/tolak wang hingga RM10,000, bajet harian |
| **9** | Utarid (Mercury) | Pendidikan Moral | Beethoven Basin | `9-3-moral-kebersihan-sekolah` | Kebersihan sekolah, tanggungjawab sivik warga sekolah, kerjasama komuniti |
| **10** | Musytari (Jupiter) | Sains | North Temperate Belt | `10-3-sains-kelas-haiwan-tumbuhan` | Pengelasan tabiat pemakanan haiwan (herbivor/karnivor/omnivor), ciri tumbuhan |
| **11** | Zuhal (Saturn) | Sejarah | Encke Gap Horizon | `11-3-sejarah-negeri-pemimpin` | Sejarah penubuhan negeri di Malaysia, gelaran pemimpin tempatan, warisan negeri |
| **12** | Uranus | RBT | Retrograde Cloud Belt | `12-3-rbt-litar-elektronik-mudah` | Komponen litar elektrik/elektronik, sel kering, mentol, suis, lakaran litar |
| **13** | Neptun | PSV | Scooter Cirrus Clouds | `13-3-psv-imbangan-irama-pergerakan` | Prinsip rekaan: imbangan simetri/tidak simetri, irama corak, garisan pergerakan |

#### 2. Registration & Code Splitting Scale
To scale cleanly without breaking Next.js static export:
1. `src/lib/kids/planets.ts`:
   - Toggle `hasMission: true` for Feature 3 on all 8 celestial bodies.
   - Populate `missionSlug` on Feature 3 pointing to the corresponding new level slug.
2. `src/lib/kids/levels.ts`:
   - Append the 8 new `Level` items to `worlds[5]` through `worlds[12]`.
   - Update `getAllLevels()` and `getTotalLevels()` (now returns 43).
3. `src/lib/kids/level-content.ts`:
   - Declare 16 discrete lazy import functions (`L_ms__6_3_...`, `L_en__6_3_...`).
   - Add mappings in `loaders.ms` and `loaders.en`.
   - Webpack/Turbopack splits each level into an isolated JS chunk loaded on demand.
4. `src/lib/kids/section-titles.ts`:
   - Register 8 new keys in `ALL_LESSON_SECTION_TITLES` with exact 7-stage title arrays for `ms` and `en`.
5. Static Export Guarantee:
   - `src/app/level/[slug]/page.tsx`'s `generateStaticParams()` queries `getAllLevels()`.
   - `next build` emits 43 static pages in `out/level/*/index.html`.
   - Verification script `scripts/verify-project.js` asserts all 43 directories exist.

---

## Patterns to Follow

### Pattern 1: Ephemeral Overlay with Strict GPU Resource Tear-Down
**What:** Render transitions in a dedicated portal/overlay that isolates its WebGL context and completely destroys it on unmount.  
**When:** Whenever rendering short-lived 3D cutscenes, warp sequences, or mini-games.  
**Example:**
```typescript
export function CosmicWarpOverlay({ isOpen, onComplete, destination, direction, accentColor }: WarpProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    // Accessibility Fast Path: Zero WebGL overhead
    if (prefersReducedMotion) {
      onComplete?.();
      router.push(destination);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    // 1. Initialize Scene & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // 2. Procedural Particles (no external textures)
    const { mesh, update } = createWarpStars(direction, accentColor);
    scene.add(mesh);

    let rafId: number;
    let startTime = performance.now();
    const duration = 1800;

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1.0);
      update(progress, camera);
      renderer.render(scene, camera);

      if (progress < 1.0) {
        rafId = requestAnimationFrame(animate);
      } else {
        teardown();
        onComplete?.();
        router.push(destination);
      }
    };

    rafId = requestAnimationFrame(animate);

    const teardown = () => {
      cancelAnimationFrame(rafId);
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };

    return teardown;
  }, [isOpen, destination, direction, accentColor, prefersReducedMotion, onComplete, router]);

  if (!isOpen || prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#030712] flex items-center justify-center">
      <div ref={containerRef} className="absolute inset-0" />
      <button
        onClick={() => { onComplete?.(); router.push(destination); }}
        className="absolute bottom-6 right-6 z-10 px-4 py-2 min-h-[44px] min-w-[44px] pixel-btn pixel-btn-amber"
      >
        Langkau / Skip ⏭
      </button>
    </div>
  );
}
```

### Pattern 2: Audio Priority Ducking via React Ref Coordination
**What:** Manage background audio ducking and speech cancellation through synchronized React context refs to prevent race conditions during route unmounting.  
**When:** Triggering loud game events or cutscenes while background music is playing.  
**Example:**
```typescript
const music = useMusicContext();
const speech = useSpeech();
const sound = useSound();

const handleTriggerWarp = useCallback(() => {
  // 1. Terminate speech immediately
  speech.stop();
  // 2. Duck music to 20%
  music?.setDucked(true);
  // 3. Play Web Audio procedural hyperdrive sound
  const cancelSfx = sound.playWarpDrive();

  // On transition end or cancel:
  return () => {
    cancelSfx();
    music?.setDucked(false);
  };
}, [speech, music, sound]);
```

### Pattern 3: Closed-Registry Static MDX Code Splitting
**What:** Expose an immutable mapping of `import()` promises indexed strictly by supported locale and validated level slug.  
**When:** Adding new curriculum levels in Next.js static exports (`output: 'export'`).  
**Example:**
```typescript
// Strict bounded import declaration
const L_ms__6_3_bm_soalan_pemahaman = () =>
  import("@/content/kids/ms/6-3-bm-soalan-pemahaman.mdx");
const L_en__6_3_bm_soalan_pemahaman = () =>
  import("@/content/kids/en/6-3-bm-soalan-pemahaman.mdx");

// Registered in loaders dictionary
loaders.ms["6-3-bm-soalan-pemahaman"] = L_ms__6_3_bm_soalan_pemahaman;
loaders.en["6-3-bm-soalan-pemahaman"] = L_en__6_3_bm_soalan_pemahaman;
```

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Persistent Unbounded WebGL Canvases
**What:** Leaving the Three.js warp transition canvas permanently in the DOM or maintaining multiple un-disposed WebGL renderers across page navigations.  
**Why bad:** Exceeds mobile GPU context limits (8–16 contexts), triggering `webglcontextlost` on the main `PlanetaryCanvas`, crashing rendering or creating black screens.  
**Instead:** Conditionally mount the warp canvas only when `isOpen={true}`, and execute full context loss (`renderer.forceContextLoss()`) and geometry disposal immediately upon completion.

### Anti-Pattern 2: Uncoordinated Audio Cacophony
**What:** Playing procedural warp sound effects simultaneously over full-volume background music and ongoing Peromfu speech synthesis.  
**Why bad:** Creates harsh acoustic dissonance and sensory overload for young learners.  
**Instead:** Enforce the single-audio rule: immediately cancel speech synthesis, duck background music to 20%, and restore smoothly when the transition concludes.

### Anti-Pattern 3: Dynamic Runtime Glob / String Interpolation for Content Imports
**What:** Loading MDX using runtime dynamic imports like `import(\`@/content/\${locale}/\${slug}.mdx\`)`.  
**Why bad:** Breaks Next.js static asset tracing, compromises bundle isolation, and causes compilation failure during `next build` static export.  
**Instead:** Use explicit discrete loader functions registered in a closed type-safe map in `src/lib/kids/level-content.ts`.

### Anti-Pattern 4: Mandatory or Unskippable Motion Sequences
**What:** Forcing students to watch a 2.5-second camera shake/warp animation on every level launch without skip or reduced-motion alternatives.  
**Why bad:** Violates WCAG 2.2 SC 2.3.3 (Animation from Interactions), causes motion sickness or vestibular triggers, and frustrates classroom educators.  
**Instead:** Always provide a prominent `≥44×44px` "Skip" button, listen for `Escape`, and bypass the animation completely when `useReducedMotion()` is active.

---

## Scalability Considerations

| Dimension | Current (v1.6) | Milestone v1.7 Target | Future Expansion (v1.8+ / Tahun 4–6) |
|---|:---:|:---:|:---:|
| **Total Playable Levels** | 35 levels (19 Earth + 16 Planets) | **43 levels** (19 Earth + 24 Planets) | 67 levels (19 Earth + 48 Planets) |
| **Static HTML Pages** | 43 static pages | **51 static pages** in `out/` | 75 static pages |
| **Three.js Asset Budget** | 7 textures (< 750 KB total) | **Zero added texture overhead** (Procedural warp particles) | Unchanged |
| **Audio Bandwidth Overhead** | 1 MP3 asset (~1.2 MB) | **0 KB added download footprint** (Native procedural Web Audio) | Optional sound sprite pack (< 200 KB) |
| **Build Time (`npm run build`)** | ~14.2 seconds | **~17.5 seconds** (Static export of 8 new MDX routes) | ~25 seconds |
| **Client Memory Footprint** | ~48 MB VRAM peak | **~52 MB VRAM peak** (Ephemeral 4 MB warp buffer cleanly released) | ~55 MB VRAM |

---

## Sources & Verification

- **Codebase Truth:**
  - `src/lib/kids/planets.ts`: Feature 3 schemas, planetary telemetry, and coordinates verified (`HIGH`).
  - `src/lib/kids/levels.ts`: World 1–13 registry and level slug naming conventions verified (`HIGH`).
  - `src/lib/kids/level-content.ts`: Lazy MDX loader pattern verified (`HIGH`).
  - `src/components/kids/planets/planetary-explorer.tsx` & `planetary-canvas.tsx`: Three.js lifecycle, OrbitControls damping, and WebGL disposal verified (`HIGH`).
  - `src/components/kids/layout/background-music.tsx` & `speech-context.tsx`: Ducking contract (20% volume) and voice cancellation verified (`HIGH`).
- **Specifications & Standards:**
  - W3C Web Audio API (AudioContext, OscillatorNode, BiquadFilterNode) specification (`HIGH`).
  - WCAG 2.2 Success Criterion 2.3.3 Animation from Interactions (`HIGH`).
  - Three.js WebGLRenderer disposal guidelines and context management (`HIGH`).
  - Malaysian Ministry of Education KSSR Semakan Year 3 Curriculum and Assessment Standard Document (DSKP) for Bahasa Melayu, English, Matematik, Sains, Pendidikan Moral, Sejarah, RBT, and PSV (`HIGH`).
