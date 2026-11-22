---
phase: 33-planetary-hud-feature-2-wiring-level-routing
plan: 01
subsystem: kids-curriculum-registry
tags:
  - curriculum
  - level-registry
  - dynamic-mdx
  - section-titles
  - routing
status: complete
requires:
  - phase: 31-outer-planets-curriculum-authoring
  - phase: 32-year-2-inner-planets-curriculum-authoring
provides:
  - 35 registered levels with Option A sequential progression
  - dynamic MDX loaders for all 35 levels in en and ms
  - 56 localized stage titles in section-titles.ts
affects:
  - planetary-hud mission launcher
  - static route generation
  - curriculum header counters
tech-stack:
  added: []
  patterns:
    - Option A Subject Mastery progression (Year 1 to Year 2 sequential on each planet)
    - Statically analyzable lazy MDX import map with per-level code splitting
    - Bounds-checked localized stage title registry
key-files:
  created:
    - src/__tests__/kids/levels.test.ts
  modified:
    - src/lib/kids/levels.ts
    - src/lib/kids/level-content.ts
    - src/lib/kids/section-titles.ts
    - src/__tests__/kids/section-titles.test.ts
    - src/__tests__/kids/level-locale.test.tsx
decisions:
  - Registered 8 Year 2 lessons (6.2, 7.2, 8.2, 9.2, 10.2, 11.2, 12.2, 13.2) directly under Worlds 6-13 in levels.ts adhering to Option A sequential progression.
  - Retained Earth levels strictly to Worlds 1-5 (19 levels).
  - Maintained dynamic MDX loader dictionary code splitting for all 35 levels in en and ms locales.
metrics:
  duration: 8m
  completed: 2026-11-22T03:19:00Z
actuals:
  tokens: 7435
  tasks: 3
  commits: 3
  plan_head_before: 79d14da97dee7181f1c0560bd56da196d2d96f9d
  plan_head_after: ddb0a0b5d24f8e9c1525bcc887f3a8c04f36f011
---

# Phase 33 Plan 01: Core Curriculum Level Registry & Routing Summary

Expanded Sekolah Prompt-Fu's core curriculum from 27 to 35 levels with Option A (Subject Mastery) sequential progression, dynamic compiled MDX loaders, 56 localized stage titles, and comprehensive test coverage.

## Overview

Plan 33-01 registers the 8 Year 2 interactive curriculum lessons (6.2, 7.2, 8.2, 9.2, 10.2, 11.2, 12.2, 13.2) authored in Phases 31 and 32 into Sekolah Prompt-Fu's core application layers:
1. `src/lib/kids/levels.ts`: Expanded from 27 to 35 levels under Option A sequential progression (6.1 ➔ 6.2 ➔ 7.1 ➔ 7.2 ➔ ... ➔ 13.1 ➔ 13.2).
2. `src/lib/kids/level-content.ts`: Added statically analyzable dynamic MDX loaders for all 8 Year 2 lessons in both `en` and `ms` locales.
3. `src/lib/kids/section-titles.ts`: Registered all 56 new localized stage titles (7 per lesson) matching the `<Section>` tags of the compiled MDX modules.
4. Test suites: Created Wave 0 `src/__tests__/kids/levels.test.ts` and updated `src/__tests__/kids/section-titles.test.ts` and `src/__tests__/kids/level-locale.test.tsx` to 35 levels.

## Key Changes by Task

### Task 1: Tracer Slice — Level 6.2 (Bulan BM) Registration & Wave 0 Test Scaffold
- Created `src/__tests__/kids/levels.test.ts` unit test suite covering `getAllLevels()`, `getEarthLevels()`, `getLevelBySlug()`, `getTotalLevels()`, `getAdjacentLevels()`, and `getLevelIndex()`.
- Added Level 6.2 (`6-2-tatabahasa-kata-adjektif`) to `levels.ts` under World 6 (Bulan: Bahasa Melayu).
- Added lazy MDX import loaders in `en` and `ms` for Level 6.2 in `level-content.ts`.
- Registered 7 localized stage titles for Level 6.2 in `section-titles.ts`.
- Commit: `9fcb1851`

### Task 2: Level Registry Expansion to 35 Levels (Option A Progression)
- Registered all remaining 7 Year 2 lessons in `src/lib/kids/levels.ts` under Worlds 7 through 13:
  - World 7 (Marikh): `7-2-creative-writing-routines`
  - World 8 (Zuhrah): `8-2-matematik-darab-bahagi`
  - World 9 (Utarid): `9-2-moral-keharmonian-keluarga`
  - World 10 (Musytari): `10-2-sains-deria-tumbesaran`
  - World 11 (Zuhal): `11-2-sejarah-sekolah-komuniti`
  - World 12 (Uranus): `12-2-rbt-alatan-cantuman`
  - World 13 (Neptun): `13-2-psv-warna-sekunder-jalinan`
- Updated `src/__tests__/kids/levels.test.ts` to assert 35 total levels, 35 unique slugs, 2 levels per planetary world (1 & 2), and sequential traversal 6.1 -> 6.2 -> ... -> 13.2.
- Commit: `bffbe90d`

### Task 3: Dynamic MDX Loaders, Localized Section Titles, and Test Inventory Updates
- Registered lazy import loaders in `en` and `ms` for 7.2 through 13.2 in `level-content.ts`.
- Added 7-stage title arrays in `en` and `ms` for 7.2 through 13.2 in `section-titles.ts`.
- Expanded `ALL_27_LESSON_SLUGS` to `ALL_35_LESSON_SLUGS` in `section-titles.test.ts`.
- Updated `generateStaticParams` and `effectiveLocale` assertions in `level-locale.test.tsx` from 27 to 35 slugs.
- Commit: `ddb0a0b5`

## Deviations from Plan

None - plan executed exactly as written.

## Self-Check

### 1. Check created files exist:
- `src/__tests__/kids/levels.test.ts`: FOUND
- `.planning/phases/33-planetary-hud-feature-2-wiring-level-routing/33-01-SUMMARY.md`: FOUND

### 2. Check commits exist:
- `9fcb1851`: FOUND
- `bffbe90d`: FOUND
- `ddb0a0b5`: FOUND

## Self-Check: PASSED
