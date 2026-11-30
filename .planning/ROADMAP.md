# Roadmap: Milestone v1.8 (Complete KSSR Primary Curriculum Tahun 4–6 & Celestial Cartography)

## Overview

Milestone v1.8 completes the primary school KSSR Semakan prompt-learning curriculum for upper primary (Tahap II: Tahun 4, 5, and 6) across all 8 celestial worlds, authoring 24 interactive 7-stage prompt lessons (48 bilingual MDX files in BM & EN), activating Features 4, 5, and 6 on planetary cartography, scaling total static levels from 43 to 67, and certifying 100% static release export.

## Phases

```
┌────────────────────────────────────────────────────────┐
│ Phase 40: Planetary Cartography & HUD Activation       │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│ Phase 41: KSSR Tahun 4 Inner Planets Curricula         │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│ Phase 42: KSSR Tahun 4 Outer Planets Curricula & Reg   │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│ Phase 43: KSSR Tahun 5 Curricula & Level Scaling       │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│ Phase 44: KSSR Tahun 6 Curricula & Level Scaling       │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│ Phase 45: Milestone v1.8 Verification & Release Cert   │
└────────────────────────────────────────────────────────┘
```

---

### Phase 40: Planetary Cartography & HUD Activation (Features 4–6)
**Goal**: Activate Features 4, 5, and 6 across all 8 celestial bodies in `planets.ts` and `planetary-hud.tsx` with authentic visual badges and mission launching.
**Depends on**: Milestone v1.7 complete
**Requirements**: CARTO-01, CARTO-02, CARTO-03
**Success Criteria** (what must be TRUE):
  1. All 8 celestial bodies (Moon, Mars, Venus, Mercury, Jupiter, Saturn, Uranus, Neptune) have `hasMission: true` and defined `missionSlug` on Features 4, 5, and 6 in `src/lib/kids/planets.ts`.
  2. `planetary-hud.tsx` renders distinct Year badges for Tahun 4 (Blue/Indigo), Tahun 5 (Purple/Violet), and Tahun 6 (Rose/Crimson) with correct test IDs.
  3. Clicking mission launch buttons on Features 4–6 initiates 3D Cosmic Warp Flight transitions and routes cleanly to `/level/[slug]?origin=planets&world=[slug]`.
**Plans**: 1/1 plans complete
Plans:
- [x] 40-01-PLAN.md — Planetary Cartography & HUD Activation (Features 4–6)

---

### Phase 41: KSSR Tahun 4 Inner Planets Curricula
**Goal**: Author authentic Year 4 KSSR interactive prompt lessons across 7 canonical stages in BM and EN for Bulan, Marikh, Zuhrah, and Utarid.
**Depends on**: Phase 40
**Requirements**: THN4-01
**Success Criteria** (what must be TRUE):
  1. 4 complete bilingual lessons authored in `src/content/kids/ms/` and `src/content/kids/en/` covering BM (Ayat Majmuk & Peribahasa), English (Past Continuous & Adverbs), Matematik (Pecahan & Perpuluhan), and Moral (Hormat & Tanggungjawab Komuniti).
  2. All lessons implement 7 sequential `<Section>` stages with rich interactive widgets (`WordPredictor`, `DragDropPrompt`, `MagicWords`, `PromptDoctor`, `<LevelComplete>`).
  3. Zero English residual in Malay MDX files and zero lint/parse errors.
**Plans**: 1/1 plans complete
Plans:
- [x] 41-01-PLAN.md — Author 4 Bilingual KSSR Tahun 4 Inner Planets Lessons

---

### Phase 42: KSSR Tahun 4 Outer Planets Curricula & Registry Expansion
**Goal**: Author Year 4 KSSR lessons in BM and EN for Musytari, Zuhal, Uranus, and Neptun, and register all 8 Tahun 4 levels (6.4–13.4).
**Depends on**: Phase 41
**Requirements**: THN4-02, THN4-03
**Success Criteria** (what must be TRUE):
  1. 4 complete bilingual lessons authored for Sains (Sifat Bahan & Fotosintesis), Sejarah (Zaman Prasejarah & Kerajaan Melayu Awal), RBT (Pengaturcaraan Asas & Scratch), and PSV (Kolaj & Cetakan).
  2. All 8 Tahun 4 lessons registered across `levels.ts`, `level-content.ts`, and `section-titles.ts` (scaling total levels from 43 to 51).
  3. All 8 new level routes navigate bidirectionally with telemetry HUD.
**Plans**: 1/1 plans complete
Plans:
- [x] 42-01-PLAN.md — Author Outer Planets Tahun 4 Lessons and Scale Level Registry

---

### Phase 43: KSSR Tahun 5 Curricula & Level Scaling
**Goal**: Author 8 Year 5 KSSR interactive prompt lessons in BM and EN across all 8 celestial worlds and register levels 6.5–13.5 (scaling total levels from 51 to 59).
**Depends on**: Phase 42
**Requirements**: THN5-01, THN5-02, THN5-03
**Success Criteria** (what must be TRUE):
  1. 8 complete bilingual lessons authored in BM and EN covering Year 5 curriculum (Penulisan Karangan, Conditionals, Peratus & Nisbah, Keadilan, Tenaga, Tokoh Terbilang, Reka Bentuk Elektrik, Catan).
  2. Levels 6.5–13.5 fully wired into `levels.ts`, `level-content.ts`, and `section-titles.ts`.
  3. All 8 lessons test green with interactive prompt evaluation and speech narration.
**Plans**: 1/1 plans complete
Plans:
- [x] 43-01-PLAN.md — Author 8 Bilingual Tahun 5 KSSR Lessons and Scale Registry to 59 Levels

---

### Phase 44: KSSR Tahun 6 Curricula & Level Scaling
**Goal**: Author 8 Year 6 KSSR interactive prompt lessons in BM and EN across all 8 celestial worlds and register levels 6.6–13.6 (scaling total levels from 59 to 67).
**Depends on**: Phase 43
**Requirements**: THN6-01, THN6-02, THN6-03
**Success Criteria** (what must be TRUE):
  1. 8 complete bilingual lessons authored in BM and EN covering Year 6 KBAT mastery (Bahasa Kiasan, Idiomatic Analysis, Koordinat & Kebolehjadian, Integriti, Mikroorganisma, Pembentukan Malaysia, Robotik & Mikropengawal, Arca Stabil & Seni Digital).
  2. Levels 6.6–13.6 fully wired into `levels.ts`, `level-content.ts`, and `section-titles.ts`.
  3. Primary school KSSR curriculum 100% complete across all 6 grades.
**Plans**: 1/1 plans complete
Plans:
- [x] 44-01-PLAN.md — KSSR Tahun 6 Curricula & Level Scaling

---

### Phase 45: Milestone v1.8 Verification & Release Certification
**Goal**: Validate full test suites, import closure across all 67 levels, clean vocabulary verification, and 100% static production build export (`out/`).
**Depends on**: Phase 44
**Requirements**: VERIF-01, VERIF-02
**Success Criteria** (what must be TRUE):
  1. 100% unit and integration test pass rate across all components and level structures.
  2. Clean `npm run check:vocab` pass across all 67 Malay MDX lesson files.
  3. `scripts/verify-project.js` passes with zero diagnostics, verifying all 67 static HTML level routes in `out/level/[slug]/index.html`.
**Plans**: 1/1 plans complete
Plans:
- [x] 45-01-PLAN.md — Milestone v1.8 Verification & Release Certification

---

## Progress

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 40. Planetary Cartography & HUD Activation (Features 4–6) | v1.8 | 1/1 | Complete    | 2026-11-30 |
| 41. KSSR Tahun 4 Inner Planets Curricula | v1.8 | 1/1 | Complete    | 2026-11-30 |
| 42. KSSR Tahun 4 Outer Planets Curricula & Registry Expansion | v1.8 | 1/1 | Complete    | 2026-11-30 |
| 43. KSSR Tahun 5 Curricula & Level Scaling | v1.8 | 1/1 | Complete    | 2026-11-30 |
| 44. KSSR Tahun 6 Curricula & Level Scaling | v1.8 | 1/1 | Complete    | 2026-11-30 |
| 45. Milestone v1.8 Verification & Release Certification | v1.8 | 1/1 | Complete    | 2026-11-30 |

---

## Completed Milestones

- **[Milestone v1.0: Core Foundation, Levels & Static Engine](milestones/v1.0-ROADMAP.md)** (Phases 1–5, Shipped 2026-11-06)
- **[Milestone v1.1: Audio, Polish & Kid Engagement](milestones/v1.1-ROADMAP.md)** (Phases 6–8, Shipped 2026-11-07)
- **[Milestone v1.2: Planetary Subject Worlds & KSSR Integration](milestones/v1.2-ROADMAP.md)** (Phases 9–13, Shipped 2026-11-09)
- **[Milestone v1.3: Responsive Polish & Production Hardening](milestones/v1.3-ROADMAP.md)** (Phases 14–17, Shipped 2026-11-17)
- **[Milestone v1.4: Planetary Assets, Data, Solar System Explorer & Allo Typography](milestones/v1.4-ROADMAP.md)** (Phases 18–23, Shipped 2026-11-17)
- **[Milestone v1.5: Outer Planets Curriculum Expansion (KSSR Sains, Sejarah, RBT, PSV)](milestones/v1.5-ROADMAP.md)** (Phases 24–29, Shipped 2026-11-20)
- **[Milestone v1.6: Tahun 2 Curriculum Expansion & Bilingual Voiceover Narration](milestones/v1.6-ROADMAP.md)** (Phases 30–34, Shipped 2026-11-22)
- **[Milestone v1.7: Tahun 3 Curriculum Expansion & Cosmic Flight Transitions](milestones/v1.7-ROADMAP.md)** (Phases 35–39, Shipped 2026-11-24)
