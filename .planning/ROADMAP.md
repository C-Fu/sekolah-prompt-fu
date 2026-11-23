# Roadmap: Sekolah Prompt-Fu (Learn Prompting for Kids)

## Milestones

- 🚧 **v1.7: Tahun 3 Curriculum Expansion & Cosmic Flight Transitions** - Active (Phases 35–39)
- ✅ **v1.6: Tahun 2 Curriculum Expansion & Bilingual Voiceover Narration** - Shipped 2026-11-22 (Phases 30–34)
- ✅ **v1.5: Outer Planets Curriculum Expansion (KSSR Sains, Sejarah, RBT, PSV)** - Shipped 2026-11-20 (Phases 24–29)
- ✅ **v1.4: Planetary Assets, Data, Solar System Explorer & Allo Typography** - Shipped 2026-11-17 (Phases 18–23)
- ✅ **v1.3: Kid-Friendly UX, Game Feel & Visual Polish** - Shipped 2026-11-17 (Phases 14–17)
- ✅ **v1.2: 3D Planetary Hub, Subject Cartography & Rocket Return** - Shipped 2026-11-09 (Phases 9–13)
- ✅ **v1.1: Audio, Polish & Kid Engagement** - Shipped 2026-11-07 (Phases 6–8)
- ✅ **v1.0: Core Foundation, Levels & Static Engine** - Shipped 2026-11-06 (Phases 1–5)

---

## Milestone v1.7: Tahun 3 Curriculum Expansion & Cosmic Flight Transitions

**Goal:** Expand Sekolah Prompt-Fu with KSSR Year 3 (Tahun 3) prompt-learning curricula across all 8 celestial worlds, and integrate bidirectional 3D Three.js cosmic warp flight transitions with procedural Web Audio API sound effects.

### Phases

- [x] **Phase 35: 3D Cosmic Warp Flight Engine & Procedural Web Audio** - Fullscreen Three.js starfield warp overlay with procedural audio synthesis and accessible skip (completed 2026-11-22)
- [x] **Phase 36: Inner Planets Tahun 3 KSSR Curricula** - Author 4 complete 7-stage interactive lessons in BM and EN for Bulan, Marikh, Zuhrah, and Utarid (completed 2026-11-23)
- [x] **Phase 37: Outer Planets Tahun 3 KSSR Curricula** - Author 4 complete 7-stage interactive lessons in BM and EN for Musytari, Zuhal, Uranus, and Neptun (completed 2026-11-23)
- [x] **Phase 38: Planetary HUD Feature 3 Activation, Level Registry & Origin Routing** - Wire Feature 3 on all 8 celestial bodies, register levels 6.3–13.3 (43 total levels), and connect flight transitions (completed 2026-11-23)
- [x] **Phase 39: Milestone v1.7 Verification & Static Release Certification** - Certify unit/integration test suites, static build export, closure check, vocabulary guard, and zero regressions (completed 2026-11-24)

---

## Phase Details

### Phase 35: 3D Cosmic Warp Flight Engine & Procedural Web Audio
**Goal**: Build a self-contained, accessible, bidirectional fullscreen Three.js cosmic warp flight transition overlay with real-time procedural Web Audio sound synthesis, single-click skip controls, and reduced-motion bypass.
**Depends on**: Nothing (first phase of v1.7)
**Requirements**: WARP-01, WARP-02, WARP-03
**Success Criteria** (what must be TRUE):
  1. Cadet triggers fullscreen 3D Three.js cosmic warp starfield animation with relativistic camera FOV dilation and destination-tinted particle streaks when launching missions and returning to orbit.
  2. Procedural Web Audio engine synthesizes engine rumble, warp pitch sweep, and arrival thump in real-time with 0 KB audio downloads, immediately canceling active speech synthesis and ducking background music to 20%.
  3. Cadet can instantly bypass or skip the warp animation at any time via a prominent visible "Langkau / Skip" button (≥ 44×44px) or `Escape` key, and users with `prefers-reduced-motion` immediately receive an instantaneous crossfade jump without 3D star streaks or pitch sweeps.
**Plans**: 2/2 plans complete
Plans:
- [x] 35-01-PLAN.md — Procedural Web Audio engine & sound synthesis in sound.ts with unit tests
- [x] 35-02-PLAN.md — Fullscreen Three.js CosmicWarpOverlay with skip controls and reduced-motion bypass
**UI hint**: yes

### Phase 36: Inner Planets Tahun 3 KSSR Curricula
**Goal**: Author authentic, engaging Tahun 3 (Year 3) KSSR prompt-learning lessons across 7 canonical stages for the inner celestial worlds: Bulan (BM), Marikh (English), Zuhrah (Matematik), and Utarid (Pendidikan Moral) in both BM and EN.
**Depends on**: Phase 35
**Requirements**: CURR-IN-01, CURR-IN-02, CURR-IN-03, CURR-IN-04, CURR-OUT-05
**Success Criteria** (what must be TRUE):
  1. Cadets can play 4 complete Tahun 3 lessons for Bulan (BM: Imbuhan & Kembangan Cerita), Marikh (English: Past Simple & Sequencing), Zuhrah (Matematik: Operasi Darab & Bajet Kewangan), and Utarid (Moral: Menghormati Warga Sekolah & Kerjasama Komuniti).
  2. Each lesson spans at least 7 canonical `<Section>` stages with rich interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `LevelComplete`) providing immediate validation and feedback.
  3. All 4 inner planet lessons are authored symmetrically in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) with zero untranslated residuals and 100% clean pass against `scripts/check-ms-vocabulary.js`.
**Plans**: 2/2 plans complete
Plans:
- [x] 36-01-PLAN.md — Bulan BM (6.3) & Marikh English (7.3) Tahun 3 lessons in ms and en + test harness expansion
- [x] 36-02-PLAN.md — Zuhrah Matematik (8.3) & Utarid Pendidikan Moral (9.3) Tahun 3 lessons in ms and en + test harness expansion
**UI hint**: yes

### Phase 37: Outer Planets Tahun 3 KSSR Curricula
**Goal**: Author authentic, engaging Tahun 3 (Year 3) KSSR prompt-learning lessons across 7 canonical stages for the outer celestial worlds: Musytari (Sains), Zuhal (Sejarah), Uranus (RBT), and Neptun (PSV) in both BM and EN.
**Depends on**: Phase 36
**Requirements**: CURR-OUT-01, CURR-OUT-02, CURR-OUT-03, CURR-OUT-04, CURR-OUT-05
**Success Criteria** (what must be TRUE):
  1. Cadets can play 4 complete Tahun 3 lessons for Musytari (Sains: Tabiat Pemakanan Haiwan & Struktur Gigi), Zuhal (Sejarah: Sejarah Kawasan Setempat & Tokoh Pemimpin), Uranus (RBT: Algoritma, Carta Alir & Litar Elektrik), and Neptun (PSV: Media Campuran, Kolaj & Montaj).
  2. Each lesson spans at least 7 canonical `<Section>` stages with rich interactive prompt widgets reinforcing STEM, humanities, and arts domain reasoning with KBAT constraints.
  3. All 4 outer planet lessons are authored symmetrically in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) with zero untranslated residuals and 100% clean pass against `scripts/check-ms-vocabulary.js`.
**Plans**: 2/2 plans complete
Plans:
- [x] 37-01-PLAN.md — Musytari Sains (10.3) & Zuhal Sejarah (11.3) Tahun 3 lessons in ms and en + test harness expansion
- [x] 37-02-PLAN.md — Uranus RBT (12.3) & Neptun PSV (13.3) Tahun 3 lessons in ms and en + test harness expansion
**UI hint**: yes

### Phase 38: Planetary HUD Feature 3 Activation, Level Registry & Origin Routing
**Goal**: Wire Feature 3 on all 8 celestial bodies in cartography to launch newly authored Year 3 missions, register levels 6.3–13.3 in static lookup registries, scale total levels from 35 to 43, and integrate departure and arrival cosmic flight transitions.
**Depends on**: Phase 35, Phase 37
**Requirements**: NAV-01, NAV-02
**Success Criteria** (what must be TRUE):
  1. Telemetry HUD activates Feature 3 across all 8 celestial bodies with dynamic "Tahun 3 / Year 3" badges, mission previews, and active launch triggers initiating the cosmic warp departure flight.
  2. Total application level count expands from 35 to 43 in `levels.ts`, `level-content.ts`, and `section-titles.ts`, with synchronized ordinal level progress counters in `KidsHeader`.
  3. Completing a Tahun 3 lesson or exiting returns the cadet to their originating planetary cartography view via bidirectional origin tracking (`?origin=planets&world=[slug]`) with arrival cosmic warp flight.
**Plans**: 2/2 plans complete
Plans:
- [x] 38-01-PLAN.md — Planetary Feature 3 activation, Level Registry (6.3-13.3), section titles, and test harness updates
- [x] 38-02-PLAN.md — Planetary HUD Year 3 badge, CosmicWarpOverlay departure/arrival transitions, and origin routing
**UI hint**: yes

### Phase 39: Milestone v1.7 Verification & Static Release Certification
**Goal**: Validate full test suites, import closure across all 43 levels, clean vocabulary verification, and 100% static production build export (`out/`).
**Depends on**: Phase 38
**Requirements**: VERIF-01, VERIF-02
**Success Criteria** (what must be TRUE):
  1. Complete automated test suite passes with 100% success rate (~550+ tests covering WebGL warp overlay, procedural audio synthesizer, HUD year-3 badges, routing, and all 43 lesson stage structures).
  2. `npm run check:vocab` passes cleanly across all 43 Malay MDX files with zero prohibited loanwords or English residual terms.
  3. `npm run verify` certifies 0 TypeScript diagnostics, 0 ESLint warnings, module import closure across all 43 levels, and 100% static production build export (`out/`).
**Plans**: 1/1 plans complete
Plans:
- [x] 39-01-PLAN.md — Comprehensive automated quality verification gates & static production release certification

---

## Progress

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 35. 3D Cosmic Warp Flight Engine & Procedural Web Audio | v1.7 | 2/2 | Complete    | 2026-11-22 |
| 36. Inner Planets Tahun 3 KSSR Curricula | v1.7 | 2/2 | Complete    | 2026-11-23 |
| 37. Outer Planets Tahun 3 KSSR Curricula | v1.7 | 2/2 | Complete    | 2026-11-23 |
| 38. Planetary HUD Feature 3 Activation, Level Registry & Origin Routing | v1.7 | 2/2 | Complete    | 2026-11-23 |
| 39. Milestone v1.7 Verification & Static Release Certification | v1.7 | 1/1 | Complete    | 2026-11-24 |

---

## Completed Milestones

- **[Milestone v1.0: Core Foundation, Levels & Static Engine](milestones/v1.0-ROADMAP.md)** (Phases 1–5, Shipped 2026-11-06)
- **[Milestone v1.1: Audio, Polish & Kid Engagement](milestones/v1.1-ROADMAP.md)** (Phases 6–8, Shipped 2026-11-07)
- **[Milestone v1.2: Planetary Subject Worlds & KSSR Integration](milestones/v1.2-ROADMAP.md)** (Phases 9–13, Shipped 2026-11-09)
- **[Milestone v1.3: Responsive Polish & Production Hardening](milestones/v1.3-ROADMAP.md)** (Phases 14–17, Shipped 2026-11-17)
- **[Milestone v1.4: Planetary Assets, Data, Solar System Explorer & Allo Typography](milestones/v1.4-ROADMAP.md)** (Phases 18–23, Shipped 2026-11-17)
- **[Milestone v1.5: Outer Planets Curriculum Expansion (KSSR Sains, Sejarah, RBT, PSV)](milestones/v1.5-ROADMAP.md)** (Phases 24–29, Shipped 2026-11-20)
- **[Milestone v1.6: Tahun 2 Curriculum Expansion & Bilingual Voiceover Narration](milestones/v1.6-ROADMAP.md)** (Phases 30–34, Shipped 2026-11-22)
