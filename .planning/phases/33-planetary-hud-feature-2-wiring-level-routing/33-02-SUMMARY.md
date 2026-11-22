---
phase: 33-planetary-hud-feature-2-wiring-level-routing
plan: 02
subsystem: kids-planetary-cartography
tags:
  - planetary-hud
  - cartography
  - navigation
  - level-routing
  - origin-tracking
  - year-2
status: complete
requires:
  - phase: 33-01
provides:
  - Feature 2 active mission activation across all 8 celestial bodies with Year 2 lesson routing
  - Distinct "Tahun 2 / Year 2" visual badge on HUD telemetry card and mission launch button
  - Features 3 through 7 strictly configured as placeholders (hasMission: false)
  - Bidirectional origin and world query parameter tracking (?origin=planets&world=[slug])
  - Direct cartography mode restoration on mount when visiting /planets?world=[slug]
affects:
  - planetary-hud overlay
  - planetary-explorer 3D scene and routing
  - lesson-origin helper and context provider
  - level complete and header return routes
tech-stack:
  added: []
  patterns:
    - Direct feature mission routing via PlanetFeature.missionSlug
    - Bilingual Tahun 2 / Year 2 visual pill badge with amber highlights
    - SSR-safe client mount query parameter parsing via window.location.search
    - Safe internal routing with URL-encoded query parameters and closed allowlists
key-files:
  created: []
  modified:
    - src/lib/kids/planets.ts
    - src/lib/kids/lesson-origin.ts
    - src/components/kids/planets/planetary-hud.tsx
    - src/components/kids/planets/planetary-explorer.tsx
    - src/components/kids/providers/lesson-origin-context.tsx
    - src/__tests__/kids/planetary-hud.test.tsx
    - src/__tests__/kids/lesson-origin.test.ts
    - src/__tests__/kids/planetary-explorer.test.tsx
decisions:
  - Extended PlanetFeature schema with optional missionSlug?: string to enable direct per-feature level destination routing while retaining backwards-compatible planetId fallback.
  - Activated Feature 2 across all 8 planetary bodies with hasMission: true and respective missionSlug (6.2 Bulan, 7.2 Marikh, 8.2 Zuhrah, 9.2 Utarid, 10.2 Musytari, 11.2 Zuhal, 12.2 Uranus, 13.2 Neptun).
  - Explicitly locked Features 3 through 7 across all 8 celestial bodies to hasMission: false, ensuring future curriculum years remain safe exploratory placeholders.
  - Enhanced PlanetaryHud with a distinct amber-highlighted "Tahun 2 / Year 2" visual badge on the telemetry card header and mission launch button.
  - Implemented bidirectional ?origin=planets&world=[slug] tracking across attachOriginToRoute, buildLessonUrl, resolveOriginRoute, and LessonOriginProvider.
  - Configured PlanetaryExplorer on client mount to inspect window.location.search for ?world=[slug], restoring cadets directly to the originating planet's cartography view with graceful fallback to solar system overview for unknown slugs (T-33-04).
metrics:
  duration: 15m
  completed: 2026-11-22T03:37:00Z
actuals:
  tokens: 9398
  tasks: 3
  commits: 3
  plan_head_before: a8b02c01f26b010946ec54b93033bcb6455df492
  plan_head_after: c66445152b9d6016e9b5534d48cb9fa2cfc21c5a
---

# Phase 33 Plan 02: Planetary HUD Feature 2 Wiring & Level Routing Summary

Wired Feature 2 across all 8 celestial bodies in `planetary-hud.tsx` with active mission launch buttons routing directly to the newly authored Year 2 lessons, styled distinct "Tahun 2 / Year 2" badges, and implemented bidirectional `?origin=planets&world=[slug]` query tracking to restore originating planet cartography on return.

## Overview

Plan 33-02 connects the 8 newly registered Year 2 curriculum lessons into the 3D Planetary Cartography interface:
1. `src/lib/kids/planets.ts`:
   - Extended `PlanetFeature` interface with `missionSlug?: string;`.
   - Updated `resolveMissionRoute` to check `feature?.missionSlug` and route directly to `/level/${feature.missionSlug}`.
   - Configured `hasMission: true` and respective `missionSlug` on Feature 2 across all 8 celestial bodies:
     - Bulan (`moon-bm`): `6-2-tatabahasa-kata-adjektif` (The Imbrium Basin)
     - Marikh (`mars-english`): `7-2-creative-writing-routines` (Valles Marineris)
     - Zuhrah (`venus-matematik`): `8-2-matematik-darab-bahagi` (Atalanta Planitia)
     - Utarid (`mercury-moral`): `9-2-moral-keharmonian-keluarga` (Rembrandt Basin)
     - Musytari (`jupiter-sains`): `10-2-sains-deria-tumbesaran` (Oval BA)
     - Zuhal (`saturn-sejarah`): `11-2-sejarah-sekolah-komuniti` (Cassini Division)
     - Uranus (`uranus-rbt`): `12-2-rbt-alatan-cantuman` (Northern Bright Cap)
     - Neptun (`neptune-psv`): `13-2-psv-warna-sekunder-jalinan` (Small Dark Spot)
   - Ensured Features 3 through 7 across all 8 bodies strictly retain `hasMission: false` as placeholders.
2. `src/components/kids/planets/planetary-hud.tsx`:
   - Styled distinct amber-highlighted "Tahun 2 / Year 2" visual badge on the telemetry card header and mission launch button when `activeFeature.year === 2`.
3. `src/lib/kids/lesson-origin.ts` & `src/components/kids/providers/lesson-origin-context.tsx`:
   - Updated `attachOriginToRoute`, `buildLessonUrl`, and `resolveOriginRoute` to accept an optional `world` parameter. When `origin === "planets"`, routes format as `/planets?world=[slug]`.
   - Updated `LessonOriginProvider` to extract `origin` and `world` from `window.location.search` and provide `returnRoute` targeting `/planets?world=[slug]`.
4. `src/components/kids/planets/planetary-explorer.tsx`:
   - Updated `handleLaunchMission` to invoke `attachOriginToRoute(destRoute, 'planets', activePlanet.id)`.
   - Added mount effect reading `world` parameter from `window.location.search` to restore cartography mode directly on the specified planet.
   - Mitigated T-33-04: malformed or unrecognized world slugs safely fall back to the solar system overview without errors.

## Key Changes by Task

### Task 1: Tracer Slice — End-to-End Feature 2 Mission Activation for Bulan
- Extended `PlanetFeature` schema with optional `missionSlug?: string;`.
- Configured `hasMission: true` and `missionSlug: "6-2-tatabahasa-kata-adjektif"` for Bulan Feature 2 (`imbrium-basin`).
- Updated `resolveMissionRoute` to route to `/level/${feature.missionSlug}` when provided.
- Added visual badge for Year 2 on the telemetry card and launch button.
- Added unit test in `planetary-hud.test.tsx` verifying active button and Tahun 2 badge.
- Commit: `fc325e1b`

### Task 2: Full 8-Planet Feature 2 Activation and HUD Tahun 2 Badge Styling
- Configured `hasMission: true` and respective `missionSlug` on Feature 2 across Marikh, Zuhrah, Utarid, Musytari, Zuhal, Uranus, and Neptun.
- Set `hasMission: false` explicitly on Features 3 through 7 across all 8 celestial bodies.
- Expanded test suite in `planetary-hud.test.tsx` to assert Feature 2 mission availability, Year 2 badge rendering, and placeholder state across all 8 worlds.
- Commit: `69ae87a8`

### Task 3: Bidirectional Origin and World Query Tracking
- Updated origin utilities in `lesson-origin.ts` to attach and parse `world` parameter when origin is `planets`.
- Extended `LessonOriginProvider` to read both query parameters from `window.location.search` and supply `returnRoute`.
- Updated `PlanetaryExplorer` to launch missions with `?origin=planets&world=[planetId]` and restore cartography mode on mount when `?world=` is present.
- Updated and expanded tests in `lesson-origin.test.ts` and `planetary-explorer.test.tsx` covering parameter encoding, launch routing, and direct restoration.
- Commit: `c6644515`

## Deviations from Plan

None - plan executed exactly as written.

## Self-Check

### 1. Check created files exist:
- `.planning/phases/33-planetary-hud-feature-2-wiring-level-routing/33-02-SUMMARY.md`: FOUND

### 2. Check commits exist:
- `fc325e1b`: FOUND
- `69ae87a8`: FOUND
- `c6644515`: FOUND

## Self-Check: PASSED
