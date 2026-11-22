# Roadmap: Sekolah Prompt-Fu (Learn Prompting for Kids)

## Milestone v1.6: Tahun 2 Curriculum Expansion & Bilingual Voiceover Narration

**Goal:** Expand Sekolah Prompt-Fu with KSSR Year 2 (Tahun 2) prompt-learning curricula across all 8 celestial worlds, integrated with a lightweight, client-side Web Speech voiceover narration system tailored for young readers with Bahasa Melayu as the primary voice, followed by English.

### Phases Overview

| Phase | Name | Goal | Requirements | Success Criteria |
|---|---|---|---|---|
| 30 | Web Speech Audio Engine & Read-Aloud UI Integration | Implement client-side Web Speech Synthesis voice engine with kid-friendly tuning and Peromfu speech-bubble read-aloud buttons | `VOICE-01`, `VOICE-02`, `VOICE-03` | 3 |
| 31 | Inner Planets Tahun 2 KSSR Curriculum Authoring | Author complete 7-stage interactive lessons for Bulan, Marikh, Zuhrah, and Utarid in BM and EN with interactive widgets | `CURR-IN-01`, `CURR-IN-02`, `CURR-IN-03`, `CURR-IN-04`, `CURR-OUT-05` | 3 |
| 32 | Outer Planets Tahun 2 KSSR Curriculum Authoring | Author complete 7-stage interactive lessons for Musytari, Zuhal, Uranus, and Neptun in BM and EN with interactive widgets | `CURR-OUT-01`, `CURR-OUT-02`, `CURR-OUT-03`, `CURR-OUT-04`, `CURR-OUT-05` | 3 |
| 33 | Planetary HUD Feature 2 Wiring & Level Routing | Wire Feature 2 buttons in telemetry HUD, register levels 6.2–13.2 (35 total levels), and verify origin tracking | `NAV-01`, `NAV-02` | 3 |
| 34 | Milestone Verification & Static Release Certification | Certify test suites, static build export, closure check, vocabulary guard, and zero regressions | `VERIF-01`, `VERIF-02` | 3 |

---

## Phase Details

### Phase 30: Web Speech Audio Engine & Read-Aloud UI Integration
**Goal:** Implement a client-side Web Speech Synthesis voice engine with kid-friendly pitch/cadence tuning prioritizing Bahasa Melayu (`ms-MY`) with English fallback, an interactive Peromfu speech-bubble speaker button on `<Section>` stages with visual speaking state, and a global voice toggle in `KidsHeader`.
**Requirements:** `VOICE-01`, `VOICE-02`, `VOICE-03`
**Plans:** 2/2 plans complete

Plans:
- [x] 30-01-PLAN.md — Web speech engine with strict Malay voice matching, GC retention, SpeechProvider, and background music ducking
- [x] 30-02-PLAN.md — Interactive Peromfu speech-bubble read-aloud buttons, section stage triggers with transition cancellation, and KidsHeader voice toggle

**Success Criteria:**
1. Speech synthesis service detects available browser voices and resolves `ms-MY` / `ms` first for Malay locale, with fallback to `id-ID` or neutral voice, and `en-US`/`en-GB` for English locale.
2. Peromfu speech-bubble read-aloud button on lesson `<Section>` stages allows kids to listen to instructions with animated speaking state and stop/replay capabilities.
3. Global voice narration toggle in `KidsHeader` persists preferences in `localStorage` and respects reduced-motion/quiet mode.

### Phase 31: Inner Planets Tahun 2 KSSR Curriculum Authoring
**Goal:** Author 4 Year 2 (Tahun 2) interactive KSSR prompt-learning lessons across 7 canonical stages for the inner celestial worlds: Bulan (BM), Marikh (English), Zuhrah (Matematik), and Utarid (Pendidikan Moral) in both BM and EN.
**Requirements:** `CURR-IN-01`, `CURR-IN-02`, `CURR-IN-03`, `CURR-IN-04`, `CURR-OUT-05`
**Plans:** 2/2 plans complete

Plans:
- [x] 31-01-PLAN.md — Bulan (BM) and Marikh (English) Tahun 2 lessons across 7 canonical stages
- [x] 31-02-PLAN.md — Zuhrah (Matematik) and Utarid (Moral) Tahun 2 lessons across 7 canonical stages and test certification

**Success Criteria:**
1. Four complete Tahun 2 lessons authored in both `src/content/kids/ms/` and `src/content/kids/en/` across 7 canonical `<Section>` stages.
2. Interactive widgets (`WordPredictor`, `PromptDoctor`, `PromptVsMistake`, `DragDropPrompt`, `MagicWords`, `LevelComplete`) integrated into each stage.
3. Malay files pass `scripts/check-malay-vocab.js` with zero English residual.

### Phase 32: Outer Planets Tahun 2 KSSR Curriculum Authoring
**Goal:** Author 4 Year 2 (Tahun 2) interactive KSSR prompt-learning lessons across 7 canonical stages for the outer celestial worlds: Musytari (Sains), Zuhal (Sejarah), Uranus (RBT), and Neptun (PSV) in both BM and EN.
**Requirements:** `CURR-OUT-01`, `CURR-OUT-02`, `CURR-OUT-03`, `CURR-OUT-04`, `CURR-OUT-05`
**Plans:** 2/2 plans complete

Plans:
- [x] 32-01-PLAN.md — Musytari (Sains) and Zuhal (Sejarah) Tahun 2 lessons across 7 canonical stages
- [x] 32-02-PLAN.md — Uranus (RBT) and Neptun (PSV) Tahun 2 lessons across 7 canonical stages and test certification

**Success Criteria:**
1. Four complete Tahun 2 lessons authored in both `src/content/kids/ms/` and `src/content/kids/en/` across 7 canonical `<Section>` stages.
2. Interactive widgets integrated into each stage tailored to Sains, Sejarah, RBT, and PSV prompt learning.
3. Clean Malay vocabulary check with 100% test coverage for stage schemas.

### Phase 33: Planetary HUD Feature 2 Wiring & Level Routing
**Goal:** Wire Feature 2 on all 8 celestial bodies in `planetary-hud.tsx` to launch newly authored Year 2 missions, register levels (6.2, 7.2, 8.2, 9.2, 10.2, 11.2, 12.2, 13.2) in `levels.ts`, `level-content.ts`, and `section-titles.ts`, expanding total levels from 27 to 35 with origin tracking.
**Requirements:** `NAV-01`, `NAV-02`
**Plans:** 2/2 plans complete

Plans:
- [x] 33-01-PLAN.md — Register levels 6.2–13.2 in levels.ts, dynamic MDX loaders in level-content.ts, 56 stage titles in section-titles.ts, and test suite expansion
- [x] 33-02-PLAN.md — Wire Feature 2 on all 8 planets in planets.ts, add Tahun 2 badges and active buttons in planetary-hud.tsx, and bidirectional origin/world tracking

**Success Criteria:**
1. Feature 2 buttons in `planetary-hud.tsx` launch active missions with `?origin=planets` tracking.
2. Total application level count expanded from 27 to 35 with synchronized ordinal counters in `KidsHeader`.
3. Bi-directional navigation between planets and lessons functions smoothly without broken links or missing titles.

### Phase 34: Milestone Verification & Static Release Certification
**Goal:** Certify full test suites, import closure across all 35 levels, clean vocabulary verification, and 100% static production build export (`out/`).
**Requirements:** `VERIF-01`, `VERIF-02`
**Plans:** 1/1 plan complete

Plans:
- [x] 34-01-PLAN.md — Multi-tier quality gate certification, static production export, and NFR-2 release verification

**Success Criteria:**
1. All Vitest unit/integration tests passing (speech engine, HUD routing, 35 lesson stages).
2. `npm run check:closure` and `npm run check:vocab` pass with 0 errors across 35 MDX levels.
3. `npm run verify` certifies 100% static HTML export across all routes in `out/`.

---

## Completed Milestones

- **[Milestone v1.0: Core Foundation, Levels & Static Engine](milestones/v1.0-ROADMAP.md)** (Phases 1–5, Shipped 2026-11-06)
- **[Milestone v1.1: Audio, Polish & Kid Engagement](milestones/v1.1-ROADMAP.md)** (Phases 6–8, Shipped 2026-11-07)
- **[Milestone v1.2: Planetary Subject Worlds & KSSR Integration](milestones/v1.2-ROADMAP.md)** (Phases 9–13, Shipped 2026-11-09)
- **[Milestone v1.3: Responsive Polish & Production Hardening](milestones/v1.3-ROADMAP.md)** (Phases 14–17, Shipped 2026-11-17)
- **[Milestone v1.4: Planetary Assets, Data, Solar System Explorer & Allo Typography](milestones/v1.4-ROADMAP.md)** (Phases 18–23, Shipped 2026-11-17)
- **[Milestone v1.5: Outer Planets Curriculum Expansion (KSSR Sains, Sejarah, RBT, PSV)](milestones/v1.5-ROADMAP.md)** (Phases 24–29, Shipped 2026-11-20)
