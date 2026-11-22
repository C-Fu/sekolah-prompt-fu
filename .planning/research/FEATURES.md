# Feature Landscape: Milestone v1.7 — 3D Cosmic Warp Flight Transitions & KSSR Tahun 3 Curricula

**Domain:** Bilingual gamified prompt engineering & KSSR curriculum educational web app for primary school students (Ages 7–12)  
**Project:** Sekolah Prompt-Fu  
**Milestone:** v1.7  
**Researched:** 2026-11-22  
**Overall Confidence:** HIGH (verified against existing codebase, Three.js runtime, Web Audio API specs, and Malaysian KSSR Semakan Year 3 curriculum)

---

## Executive Summary

Milestone v1.7 expands Sekolah Prompt-Fu along two critical axes:
1. **Kinesthetic Immersion & Spatial Game-Feel:** Introducing a bidirectional, fullscreen 3D Three.js cosmic warp flight transition overlay with procedural Web Audio API sound effects when launching missions from planetary cartography and returning to orbit.
2. **Pedagogical Breadth (KSSR Semakan & KBAT Tahun 3):** Authoring 8 comprehensive interactive prompt lessons in Bahasa Melayu and English across all 8 celestial worlds, scaling the application from 35 to 43 playable levels, and activating Feature 3 on all planetary telemetry HUDs.

Space travel warp sequences in educational web games must balance sensory excitement with strict cognitive and accessibility safeguards. Unskippable or disorienting camera movements alienate young learners and violate accessibility standards. Therefore, the warp cutscene architecture must feature **1-click instant skipping**, **strict WCAG 2.2 / SC 2.3.3 reduced-motion bypass**, and **zero external media assets** by synthesizing hyperdrive audio procedurally via Web Audio API.

On the curriculum front, Malaysian KSSR Semakan Year 3 marks the transition from basic word recognition to structured composition, elementary problem solving, classification, and algorithmic thinking. By framing prompt engineering as the medium through which Year 3 students master grammar connectors (*kata hubung*), tense sequencing, multiplication budgets, community empathy, animal classification, and logic flow, the application reinforces AI literacy as an authentic life skill.

---

## Table Stakes (Expected Features)

Features users and educators expect. Missing any of these makes the milestone feel unfinished, non-standard, or inaccessible.

| Feature | Why Expected | Complexity | Implementation Notes & Acceptance Direction |
|---------|--------------|:----------:|---------------------------------------------|
| **Bidirectional 3D Cosmic Warp Overlay** | Jumping between high-level planetary cartography and specific classroom lessons requires visceral visual continuity. | High | Fullscreen Three.js overlay component (`CosmicWarpOverlay`) featuring starfield acceleration, camera FOV expansion (dolly zoom 50° to 105°), hyperspace particle streaks, and arrival deceleration. Runs on launch (`onLaunchMission`) and return ("Kembali ke Orbit" / Level Complete). |
| **1-Click Accessible Skip Control** | Children have varying patience thresholds; repeated plays during classroom sessions make mandatory cutscenes intolerable. | Low | Prominent pixel-styled "Langkau / Skip" button (minimum 44×44px hit target) visible immediately at `t=0`. Pressing Skip or hitting `Escape` instantly stops the animation, tears down WebGL loops, and executes `router.push`. |
| **WCAG 2.2 Reduced-Motion Instant Jump** | Rapid starfield streaks and FOV warping cause vestibular nausea or triggers for neurodivergent kids. SC 2.3.3 requires motion alternatives. | Low | Query `useReducedMotion()`. When active, completely bypass the 3D canvas and particle animation. Provide instantaneous clean navigation or a gentle opacity crossfade (<200ms) with zero camera distortion. |
| **Procedural Web Audio SFX (Zero Bandwidth)** | Space travel cutscenes feel empty without audio, but downloading heavy MP3/WAV files compromises 100% static export speed and offline capabilities. | Medium | Procedural synthesis via native `AudioContext`: dual-oscillator pitch ramp (warp charge), lowpass-filtered Brownian noise with LFO (thruster rumble), and resonant bandpass noise sweep (hyperspace whoosh). 0 KB download footprint. |
| **Audio Priority & Speech Coordination** | Playing warp sound effects over background music or active speech synthesis creates auditory chaos and sensory overload. | Medium | Enforce strict single-audio rule (D-07): warp ignition immediately invokes `speechSynthesis.cancel()` to abort active TTS. Coordinate with `BackgroundMusic` context to duck ambient music to 20% during warp and restore smoothly upon arrival. |
| **KSSR Tahun 3 Inner Planets (4 Lessons)** | Expands core subjects for 8–9 year olds on Moon (BM), Mars (English), Venus (Matematik), and Mercury (Pendidikan Moral). | High | 4 authentic lessons authored in both BM (`src/content/kids/ms/`) and EN (`src/content/kids/en/`), each featuring exactly 7 canonical stages with interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `LevelComplete`). |
| **KSSR Tahun 3 Outer Planets (4 Lessons)** | Expands outer celestial subjects for Jupiter (Sains), Saturn (Sejarah), Uranus (RBT), and Neptune (PSV). | High | 4 authentic lessons authored in BM and EN across 7 stages, teaching structured prompt constraints, classification, algorithmic sequencing, and artistic prompt critique. |
| **Planetary HUD Feature 3 Activation** | Feature 3 currently displays `hasMission: false` across all 8 celestial bodies in `planetary-hud.tsx`. Learners must be able to click and launch. | Medium | Update `src/lib/kids/planets.ts` to toggle `hasMission: true` with valid `missionSlug` for Feature 3 on all 8 worlds. Connect HUD launch button and display "Tahun 3 / Year 3" badge. |
| **Level Registry & Static Routing Scaling** | Static export requires explicit compilation paths and metadata for all 43 levels. | Medium | Register levels 6.3–13.3 in `levels.ts`, `level-content.ts`, and `section-titles.ts`. Add bilingual titles/descriptions in `messages/ms.json` and `messages/en.json`. Maintain bidirectional origin routing (`?origin=planets&world=[slug]`). |
| **100% Static Export & Quality Certification** | Strict architectural invariant of Sekolah Prompt-Fu for GitHub Pages deployment. | Medium | Pass `npm run build` (`output: 'export'`), verify all 43 static level routes in `out/`, pass `check:closure`, `check:vocab`, and all automated test suites. |

---

## Differentiators (Value-Add Features)

Features that set Sekolah Prompt-Fu apart from generic quiz platforms and basic gamified apps.

| Feature | Value Proposition | Complexity | Implementation Notes |
|---------|-------------------|:----------:|----------------------|
| **Destination Accent-Tinted Hyperspace** | Instead of generic white star streaks, the warp tunnel subtly shifts toward the target planet's signature palette (e.g. crimson streaks toward Mars, golden amber toward Saturn, azure toward Neptune). | Medium | Pass destination `planet.accentColor` into the Three.js particle shader/material vertex colors, blending from neutral starlight to the destination hue during the deceleration phase. |
| **Dual Departure/Arrival Choreography** | Departure cutscenes accelerate forward away from the planet; arrival cutscenes decelerate into orbit, giving true bidirectional flight realism. | Medium | `CosmicWarpOverlay` takes a `direction: "departure" \| "arrival"` prop. Departure ramps speed from 1x to 20x with expanding FOV; arrival enters at high velocity, contracts FOV, and coasts to a gentle stop before unmounting. |
| **Dynamic Audio Resonance by Planetary Mass** | Subtle pitch and rumble variance based on the celestial destination (e.g. deep bass rumble for massive Jupiter vs higher-pitched resonance for Mercury). | Medium | Modulate procedural Web Audio synthesizer frequencies using planetary physical properties (radius/mass metadata already present in `planets.ts`). |
| **Authentic KSSR Year 3 KBAT Pedagogical Framing** | Connects prompt engineering with Malaysian Higher Order Thinking Skills (KBAT): distinguishing assumptions from facts, structured step-by-step instructions (*langkah demi langkah*), and role-play constraints. | Medium | Integrate curriculum themes directly into interactive prompt challenges: solving word problems by teaching AI the budget constraint, or writing historical narratives without anachronisms. |
| **Peromfu Flight Copilot Reactions** | Peromfu appears in the corner of the warp overlay in an astronaut helmet or visor with animated flight expressions ("Pecutan Cahaya Diaktifkan!", "Warp Speed Engaged!"). | Low | Lightweight SVG/pixel-art sprite overlay with status bubble, dismissed on skip or transition end. |

---

## Anti-Features (Explicitly NOT Build)

Features to explicitly avoid to preserve performance, accessibility, static-first architecture, and kid focus.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Pre-rendered MP4/WebM Video Cutscenes** | Massive bundle size (10–50 MB+), slow network loading on mobile, video decoding lag, and unreliable autoplay policies on iOS Safari. | Use 100% code-driven Three.js canvas (<15 KB JS) with procedural geometry and Web Audio API. Zero external media files. |
| **Static MP3/WAV Audio File Assets for SFX** | Increases asset budget, introduces asynchronous audio file fetching, and creates buffering stutter during warp transitions. | Generate all sound effects in real time using native `AudioContext` oscillators, gain nodes, and biquad filters. |
| **Unskippable Cutscenes or Forced Delays** | Frustrates children, teachers, and power users. Violates game usability best practices. | Always provide an instantly responsive, high-contrast Skip button and Escape key handler from the first millisecond. |
| **Overly Violent Camera Shake or Strobe Flashing** | Induces motion sickness, eye fatigue, and potential photosensitive seizures. | Use smooth FOV expansion and radial star streaks with constrained camera jitter (<0.5 units) and no full-screen white strobe flashes. |
| **Live Backend LLM API Calls** | Breaks static-export GitHub Pages deployment, introduces security vulnerabilities with API keys, and incurs unpredictable costs. | Use deterministic, pre-authored client-side interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`) that simulate AI responses reliably. |
| **Complex Skill Trees or Gated Lockouts** | Prevents teachers from assigning specific planetary lessons freely in classroom settings. | Keep all unlocked or easily accessible via direct links while maintaining local progress tracking in `localStorage`. |

---

## KSSR Tahun 3 Planetary Curriculum Alignment

Authentic mapping of Malaysian KSSR Semakan Year 3 subjects to planetary landmarks, learning standards, and prompt engineering concepts:

```
Celestial World          Landmark (Feature 3)     Subject & KSSR Focus                 Prompt-Fu Learning Concept
-------------------------------------------------------------------------------------------------------------------------
1. Bulan (Moon)          Eastern Maria            Bahasa Melayu:                       Kata Hubung & Imbuhan:
   [World 6.3]           (Tranquility Cluster)    Imbuhan (meN-, ber-, ter-) &         Instructing AI to link ideas with
                                                  Kata Hubung (dan, tetapi, kerana)    connectors to write a rich short story

2. Marikh (Mars)         Syrtis Major Planum      English Language:                    Sequential Chronology:
   [World 7.3]           (Basaltic Shield)        Past Simple (regular/irregular) &    Using sequence connectors (First, Then)
                                                  Time/Sequence Connectors             to direct an AI time-travel adventure

3. Zuhrah (Venus)        Aphrodite Terra          Matematik:                           Multi-step Prompt Constraints:
   [World 8.3]           (Equatorial Highland)    Operasi Darab (Sifir 2–9) &          Prompting AI with exact budget rules &
                                                  Pengurusan Wang / Bajet (<RM10,000)  step-by-step calculation checks

4. Utarid (Mercury)      Beethoven Basin          Pendidikan Moral:                    Tone & Perspective Prompting:
   [World 9.3]           (Impact Basin)           Menghormati Warga Sekolah &          Role-playing as an empathetic leader
                                                  Kerjasama Komuniti Setempat          to resolve interpersonal misunderstandings

5. Musytari (Jupiter)    North Temperate Belt     Sains:                               Classification & Schema Prompts:
   [World 10.3]          (Storm Cloud Belt)       Tabiat Pemakanan Haiwan (Diet) &     Instructing AI to categorize specimens &
                                                  Struktur Gigi (Taring, Geraham)      generate strict comparative tables

6. Zuhal (Saturn)        Encke Gap Horizon        Sejarah:                             Historical Roleplay & Context:
   [World 11.3]          (Ring Separation)        Sejarah Kawasan Setempat &           Constraining AI to avoid anachronisms and
                                                  Tokoh Pemimpin / Warisan Budaya      reconstruct community heritage accurately

7. Uranus (Uranus)       Retrograde Cloud Belt    RBT (Reka Bentuk & Teknologi):       Algorithmic Prompting:
   [World 12.3]          (Methane Atmosphere)     Pengenalan Algoritma, Carta Alir,    Writing deterministic step sequences &
                                                  dan Pengesanan Ralat (Debugging)     debugging flawed instructions (Prompt Doctor)

8. Neptun (Neptune)      Scooter Cirrus Clouds    PSV (Pendidikan Seni Visual):        Multimodal Style Descriptors:
   [World 13.3]          (High-speed Clouds)      Media Campuran, Kolaj & Montaj,      Crafting detailed aesthetic prompts with
                                                  Prinsip Harmoni & Kontra             lighting, medium, and layout constraints
```

---

## 7 Canonical Stages Architecture for Tahun 3 Lessons

Every newly authored level strictly complies with the established Sekolah Prompt-Fu 7-stage learning cadence:

```mermaid
flowchart LR
    S1["Stage 1: Pengenalan<br/>(Mission Brief)"] --> S2["Stage 2: Meneroka<br/>(Prompt Anatomy)"]
    S2 --> S3["Stage 3: Baiki Gesaan<br/>(Prompt Doctor)"]
    S3 --> S4["Stage 4: Susun Gesaan<br/>(Drag-Drop Builder)"]
    S4 --> S5["Stage 5: Eksperimen<br/>(Word Predictor)"]
    S5 --> S6["Stage 6: Cabaran<br/>(Creative Sandbox)"]
    S6 --> S7["Stage 7: Tamat Misi<br/>(Level Complete)"]
```

1. **Stage 1 — Pengenalan (Intro & Story Scene):** Contextualizes the planetary mission through Peromfu. Establishes the real-world connection between the KSSR subject topic and prompt communication.
2. **Stage 2 — Meneroka & Memahami (Explore & Anatomy):** Breaks down the prompt structure using `<PromptParts>` into Role, Task, Context, and Constraints.
3. **Stage 3 — Doktor Gesaan (Prompt Doctor):** Presents a broken, vague, or grammatically incomplete prompt. The learner diagnoses and selects the corrected prompt version.
4. **Stage 4 — Susun Gesaan (Drag-Drop Builder):** Interactive puzzle assembly where learners sequence tokens, connectors, and constraints in logical order using `<DragDropPrompt>`.
5. **Stage 5 — Ramal & Eksperimen (Predict & Experiment):** Learners analyze prompt tweaks using `<WordPredictor>` or `<MagicWords>` to understand how changing constraints alters simulated AI output.
6. **Stage 6 — Cabaran Kreatif (Creative Prompt Challenge):** Open multi-choice prompt construction addressing a complex KBAT classroom challenge.
7. **Stage 7 — Tamat Misi (Debrief & Mastery):** `<LevelComplete>` celebration displaying stars earned, sound effect feedback, and options to return to orbit or continue.

---

## Technical Specifications: 3D Cosmic Warp Flight

### 1. Scene & Particle Architecture
- **Canvas:** Offscreen/Overlay Three.js WebGL canvas (`z-index: 50`) positioned fixed over the viewport.
- **Starfield Geometry:** `THREE.BufferGeometry` containing 1,500–2,500 particles distributed randomly inside a cylinder along the Z-axis ($Z \in [-2000, 500]$).
- **Streak Effect:** Use `THREE.LineSegments` or custom vertex shaders stretching star positions backward along the velocity vector proportionally to speed ($V_z$).
- **Camera Dynamics:** Camera starts at $Z = 0$, accelerates toward $Z = -1500$. Field of View expands dynamically from $60^\circ$ up to $105^\circ$ (simulating relativistic aberration / dolly zoom) before snapping or easing back upon arrival.
- **Lifecycle & Clean Cleanup:** All geometries, materials, textures, and `requestAnimationFrame` IDs must be disposed of in `useEffect` cleanup to avoid WebGL memory leaks during multi-planet exploration.

### 2. Procedural Web Audio Synthesis Engine
```
AudioContext (User Gesture Triggered)
 ├── Master Gain (0.7)
 │    ├── Oscillator 1 (Sine, Pitch Sweep: 80Hz -> 650Hz) ──────> BiquadFilter (Lowpass) ──> Warp Charge
 │    ├── Oscillator 2 (Triangle, LFO Modulated: 8Hz) ──────────> Gain (Volume Pulse) ────> Engine Rumble
 │    └── BufferSource (White/Brown Noise) ─────────────────────> BiquadFilter (Bandpass) ─> Hyperspace Whoosh
 └── Audio Ducking Controller ──────────────────────────────────> BackgroundMusic (Volume ducked to 0.2)
```
- **Warp Charge:** Pitch rises exponentially over 1.2s ($80\text{ Hz} \to 650\text{ Hz}$), filter cutoff tracks pitch with resonance ($Q = 6$).
- **Thruster Rumble:** Filtered noise ($70\text{ Hz} - 180\text{ Hz}$) with gain driven by an LFO ($8\text{ Hz} - 12\text{ Hz}$) to simulate spacecraft vibration.
- **Hyperspace Whoosh:** Bandpass noise sweep centered at $1.5\text{ kHz}$ with decay envelope upon exit.
- **Single-Audio Enforcement:** Instantly invoke `window.speechSynthesis.cancel()` upon trigger.

### 3. Bidirectional User Journey Flow
```mermaid
sequenceDiagram
    autonumber
    actor Kid as Student
    participant HUD as Planetary HUD
    participant Warp as CosmicWarpOverlay
    participant Audio as Web Audio & Music
    participant Router as Next.js Router
    participant Level as Lesson Level [6.3-13.3]

    Kid->>HUD: Click "Lancar Misi (Tahun 3)"
    HUD->>Audio: Cancel speech, duck BGM to 20%, trigger warp sound
    HUD->>Warp: Mount departure overlay (direction="departure")
    Warp->>Warp: Starfield accelerates, FOV expands (0-1.8s)
    alt Student clicks "Langkau / Skip" or hits Escape
        Kid->>Warp: Click Skip
        Warp->>Router: Immediate navigation to /level/[slug]?origin=planets&world=[slug]
    else Natural Cutscene Completion
        Warp->>Router: Navigate at t=2.0s
    end
    Router->>Level: Mount level page & restore BGM
    Kid->>Level: Complete Stage 7 or click "Kembali ke Orbit"
    Level->>Warp: Mount arrival overlay (direction="arrival")
    Warp->>Router: Navigate back to /planets?world=[slug]
```

---

## Feature Dependencies

```
[Web Audio Engine Setup] ──────────┐
                                   ├──> [CosmicWarpOverlay Component] ──┐
[Three.js Particle Streaks & FOV] ─┘                                     │
                                                                         ├──> [HUD & Level Navigation Wiring]
[KSSR Tahun 3 Syllabus Design] ───> [8 MDX Lessons (BM & EN)] ───────────┘
                                           │
                                           └──> [Level Registry & Vocabulary Guards]
```

1. **`CosmicWarpOverlay`** requires both Three.js particle renderer and procedural Web Audio synthesizer.
2. **HUD & Level Navigation Wiring** requires valid destination level routes from the curriculum authoring phase.
3. **Static Release Certification** requires all 43 MDX files to pass Malay vocabulary checks (`npm run check:vocab`), import closure (`npm run check:vocab`), and Next.js static export (`npm run build`).

---

## MVP Recommendation & Delivery Phases

### Phase 1: 3D Cosmic Warp Flight Engine & Audio Synthesis
- Implement procedural Web Audio sound generator (`src/lib/kids/warp-audio.ts`).
- Implement Three.js `CosmicWarpOverlay` with bidirectional flow, skip button, and reduced-motion fallback.
- Wire into `planetary-explorer.tsx` (`onLaunchMission`) and `level-content-wrapper.tsx` (`returnRoute`).

### Phase 2: Inner Planets Tahun 3 Curricula Authoring
- Author 4 bilingual lessons (BM & EN) across 7 canonical stages:
  * Moon 6.3: `6-3-bm-imbuhan-dan-cerita` (Kata Hubung & Imbuhan)
  * Mars 7.3: `7-3-english-past-adventures` (Past Tense & Sequencing)
  * Venus 8.3: `8-3-matematik-darab-dan-bajet` (Operasi Darab & Bajet)
  * Mercury 9.3: `9-3-moral-prihatin-komuniti` (Prihatin Komuniti)

### Phase 3: Outer Planets Tahun 3 Curricula Authoring
- Author 4 bilingual lessons (BM & EN) across 7 canonical stages:
  * Jupiter 10.3: `10-3-sains-haiwan-dan-gigi` (Pemakanan Haiwan & Gigi)
  * Saturn 11.3: `11-3-sejarah-kawasan-setempat` (Warisan Setempat & Tokoh)
  * Uranus 12.3: `12-3-rbt-algoritma-dan-kod` (Algoritma & Pengekodan)
  * Neptune 13.3: `13-3-psv-media-campuran-montaj` (Media Campuran & Montaj)

### Phase 4: Planetary HUD Wiring, Level Registration & Release Certification
- Activate Feature 3 (`hasMission: true`, `missionSlug`) in `planets.ts` for all 8 celestial bodies.
- Register all 8 levels in `levels.ts`, `level-content.ts`, and `section-titles.ts` (scaling to 43 levels).
- Add bilingual titles, badges, and HUD telemetry strings in `messages/ms.json` and `messages/en.json`.
- Execute full test suite, Malay vocabulary guard, import closure, and 100% static export release verification.

---

## Sources & Evidence

- **Repository Implementation:**
  * `src/lib/kids/planets.ts` (8 celestial bodies, Feature 3 metadata, coordinates, geological profiles)
  * `src/components/kids/planets/planetary-hud.tsx` (Telemetry HUD and feature selector)
  * `src/components/kids/layout/background-music.tsx` (AudioContext ducking and single-audio constraints)
  * `src/lib/kids/speech.ts` (TTS single-audio rule D-07)
  * `src/components/kids/elements/rocket-launch-overlay.tsx` (Countdown animation pattern and reduced-motion reference)
- **Pedagogical Standards:**
  * Kementerian Pendidikan Malaysia (KPM) — *Dokumen Standard Kurikulum dan Pentaksiran (DSKP) KSSR Semakan Tahun 3* (Bahasa Melayu, English, Matematik, Sains, Pendidikan Moral, Sejarah, RBT, PSV).
  * Bahagian Pembangunan Kurikulum KPM — *Kemahiran Berfikir Aras Tinggi (KBAT) Aplikasi di Sekolah Rendah*.
- **Technical Standards:**
  * W3C Web Content Accessibility Guidelines (WCAG) 2.2 — Success Criterion 2.3.3 (Animation from Interactions).
  * W3C Web Audio API Specification (W3C Recommendation for procedural oscillators and biquad filters).
  * Three.js Documentation (`THREE.LineSegments`, `THREE.Points`, camera FOV dynamics, and memory management).
