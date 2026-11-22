# Phase 33: Planetary HUD Feature 2 Wiring & Level Routing - Context

## Overview
Phase 33 connects the newly authored 8 Year 2 interactive lessons into the game's core navigation, telemetry HUD, level registry, and static routes, expanding the total curriculum from 27 to 35 levels.

## Implementation Decisions

### 1. Progression & Level Ordering (Option A: Subject Mastery)
- **Sequential Order:** Group Year 1 and Year 2 by celestial world in `src/lib/kids/levels.ts` so cadets experience coherent subject progression before switching planets:
  - Earth: 1.1–5.4 (Levels 1–19)
  - Bulan (BM): Level 6.1 (Year 1) ➔ Level 6.2 (Year 2)
  - Marikh (English): Level 7.1 (Year 1) ➔ Level 7.2 (Year 2)
  - Zuhrah (Matematik): Level 8.1 (Year 1) ➔ Level 8.2 (Year 2)
  - Utarid (Moral): Level 9.1 (Year 1) ➔ Level 9.2 (Year 2)
  - Musytari (Sains): Level 10.1 (Year 1) ➔ Level 10.2 (Year 2)
  - Zuhal (Sejarah): Level 11.1 (Year 1) ➔ Level 11.2 (Year 2)
  - Uranus (RBT): Level 12.1 (Year 1) ➔ Level 12.2 (Year 2)
  - Neptun (PSV): Level 13.1 (Year 1) ➔ Level 13.2 (Year 2)
- Total level count increases from 27 to 35.
- Update `level-content.ts` with dynamic imports for all 8 new lessons in `ms` and `en`.
- Update `section-titles.ts` with localized stage titles for all 8 lessons (56 new stage titles).

### 2. Planetary HUD Feature 2 Activation
- In `src/lib/kids/planets.ts`, set `hasMission: true` and specify the corresponding `missionSlug` for Feature 2 on all 8 celestial bodies:
  - Bulan (The Imbrium Basin): `6-2-tatabahasa-kata-adjektif`
  - Marikh (Valles Marineris): `7-2-creative-writing-routines`
  - Zuhrah (Atalanta Planitia): `8-2-matematik-darab-bahagi`
  - Utarid (Rembrandt Basin): `9-2-moral-keharmonian-keluarga`
  - Musytari (Oval BA): `10-2-sains-deria-tumbesaran`
  - Zuhal (Cassini Division): `11-2-sejarah-sekolah-komuniti`
  - Uranus (Northern Bright Cap): `12-2-rbt-alatan-cantuman`
  - Neptun (Small Dark Spot): `13-2-psv-warna-sekunder-jalinan`
- In `src/components/kids/planets/planetary-hud.tsx`, render active mission button ("Mula Misi / Start Mission") with a distinct "Tahun 2 / Year 2" badge on the HUD feature card.
- Features 3–7 remain safely as placeholders ("Akan Datang / Coming Soon").

### 3. Bidirectional Route & Origin Tracking
- Mission launcher buttons in HUD route to `/level/[slug]?origin=planets&world=[slug]`.
- Returning from a lesson or pressing back restores the cadet directly to the originating planet's view rather than resetting to the root solar system overview.

## Deferred Ideas
None.
