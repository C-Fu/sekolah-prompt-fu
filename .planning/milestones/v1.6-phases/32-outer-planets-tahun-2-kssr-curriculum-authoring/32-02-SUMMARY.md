---
phase: 32-outer-planets-tahun-2-kssr-curriculum-authoring
plan: 02
subsystem: kids-curriculum
tags:
  - kssr-tahun-2
  - rbt
  - psv
  - uranus
  - neptune
  - mdx
  - assembly-prompting
  - texture-prompting
requires:
  - 32-CONTEXT.md
  - 32-RESEARCH.md
  - 32-01-SUMMARY.md
provides:
  - src/content/kids/ms/12-2-rbt-alatan-cantuman.mdx
  - src/content/kids/en/12-2-rbt-alatan-cantuman.mdx
  - src/content/kids/ms/13-2-psv-warna-sekunder-jalinan.mdx
  - src/content/kids/en/13-2-psv-warna-sekunder-jalinan.mdx
affects:
  - src/__tests__/kids/subject-lessons-stages.test.ts
tech-stack:
  added: []
  patterns:
    - 7-stage canonical MDX lesson architecture
    - Assembly and constraint prompting formula
    - Visual descriptive and texture prompting formula
    - Web Speech synthesis-ready clean dialogue nodes
    - Zero English residuals Malay vocabulary guard
key-files:
  created:
    - src/content/kids/ms/12-2-rbt-alatan-cantuman.mdx
    - src/content/kids/en/12-2-rbt-alatan-cantuman.mdx
    - src/content/kids/ms/13-2-psv-warna-sekunder-jalinan.mdx
    - src/content/kids/en/13-2-psv-warna-sekunder-jalinan.mdx
  modified:
    - src/__tests__/kids/subject-lessons-stages.test.ts
decisions:
  - Authored Uranus (RBT) Tahun 2 at Northern Bright Cap focusing on basic hand tools, structural fasteners, and workshop safety constraints
  - Authored Neptun (PSV) Tahun 2 at Small Dark Spot (Wizard's Eye) focusing on secondary color mixing and contrasting tactile/visual surface textures
status: complete
actuals:
  tokens: 6335
  tasks: 2
  commits: 2
  plan_head_before: 2ea565d554fb6367af3ad23d87ae12c0fd9864b5
  plan_head_after: 67770119ced4222fcecf1d957684e07a16777bd9
---

# Phase 32 Plan 02: Uranus (RBT) & Neptun (PSV) Tahun 2 Lesson Authoring Summary

Authoring 2 complete Year 2 (Tahun 2) interactive KSSR prompt-learning lessons for Uranus (`12-2-rbt-alatan-cantuman`) and Neptun (`13-2-psv-warna-sekunder-jalinan`) symmetrically in Bahasa Melayu and English across 7 canonical stages with rich interactive widgets, clean Web Speech dialogue strings, and strict vocabulary guard compliance.

## Key Changes Implemented

### 1. Uranus (RBT: Reka Bentuk & Teknologi): `12-2-rbt-alatan-cantuman`
- **Geological Lore:** Grounded in the Northern Bright Cap (Kubah Cahaya Utara), the bright seasonal polar hood of methane haze and convective clouds exposed to summer sunlight.
- **Pedagogical Focus:** Basic Hand Tools & Structural Joining (Alatan Tangan & Kaedah Cantuman), identifying flat/cross screwdrivers, fasteners, bolts/nuts, and step-by-step joint fastening.
- **AI Superpower:** Component assembly and constraint prompting (specifying materials, exact matching tools, sequential steps, and workshop safety constraints).
- **7 Canonical Stages:**
  1. *Stage 1 Briefing:* Peromfu engineering briefing at Northern Bright Cap.
  2. *Stage 2 Concept Discovery:* Hand tool matching, structural fastening techniques, and workshop safety constraint prompting.
  3. *Stage 3 Vocabulary Challenge:* `WordPredictor` selecting precise hand tools (`pemutar skru philips mata palang` / `Phillips cross-head screwdriver`) for cross-slotted screws.
  4. *Stage 4 Quality Challenge:* `PromptVsMistake` contrasting hasty assembly prompts with step-by-step safety-constrained prompts.
  5. *Stage 5 Assembly Challenge:* `DragDropPrompt` assembling the sequential component assembly formula: Role + Materials & Fasteners + Sequential Steps + Safety Constraints.
  6. *Stage 6 Prompt Doctor:* `PromptDoctor` repairing incomplete model-building prompts into complete structural guides with tools and safety goggles.
  7. *Stage 7 Victory:* `Panel` celebration and `LevelComplete` targeting `levelSlug="12-2-rbt-alatan-cantuman"` with 3 stars.

### 2. Neptun (PSV: Pendidikan Seni Visual): `13-2-psv-warna-sekunder-jalinan`
- **Geological Lore:** Grounded in the Small Dark Spot / Wizard's Eye (Bintik Gelap Kecil / Mata Penyihir), the southern cyclonic storm vortex surrounded by glistening white convective clouds.
- **Pedagogical Focus:** Secondary Colors & Surface Textures (Warna Sekunder: yellow+blue=green, red+yellow=orange, red+blue=purple; and Jalinan Sentuh & Tampak: contrasting rough, spiky, and smooth surface patterns).
- **AI Superpower:** Visual descriptive and texture prompting (combining primary colors into secondary hues, specifying tactile surface textures, and contrasting smooth vs rough patterns).
- **7 Canonical Stages:**
  1. *Stage 1 Briefing:* Peromfu artistic briefing deep in the Wizard's Eye vortex.
  2. *Stage 2 Concept Discovery:* Secondary color mixing formulas, tactile surface textures, and sensory visual prompting.
  3. *Stage 3 Vocabulary Challenge:* `WordPredictor` selecting primary colors (`biru laut yang tenang` / `deep ocean blue`) to create the secondary color green.
  4. *Stage 4 Quality Challenge:* `PromptVsMistake` contrasting generic art prompts with rich secondary color and tactile texture prompts.
  5. *Stage 5 Assembly Challenge:* `DragDropPrompt` assembling the visual description formula: Role + Secondary Color Palette + Tactile Texture Details + Art Composition.
  6. *Stage 6 Prompt Doctor:* `PromptDoctor` repairing flat art prompts with secondary hues and contrasting tactile textures (spiky rough pineapple vs smooth glossy mango).
  7. *Stage 7 Victory:* `Panel` celebration and `LevelComplete` targeting `levelSlug="13-2-psv-warna-sekunder-jalinan"` with 3 stars.

### 3. Architectural Test Suite Wire-up
- Updated `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts` to include `12-2-rbt-alatan-cantuman` and `13-2-psv-warna-sekunder-jalinan`.
- Expanded passing test coverage from 84 to 96 tests across both English and Malay locales (16 total subject lessons certified).

## Verification Results

1. **Vitest Stage Architecture Suite:**
   - Command: `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`
   - Result: 96 / 96 tests passed across 16 lessons in both `en` and `ms`.
   - Verified that all lessons exist on disk, contain at least 7 `<Section>` blocks, and culminate with `<LevelComplete>` targeting their exact `levelSlug`.

2. **Malay Vocabulary & Language Consistency Guard:**
   - Command: `node scripts/check-ms-vocabulary.js`
   - Result: Scanned 35 files. 0 violations found.
   - Clean of banned terms (`bodil`, `bedtime`, `superhero`), bare English `level` (using `tahap`), and English residual markers.

3. **Full Project Test Suite:**
   - Command: `npm test`
   - Result: 35 test files passed, 479 tests passed (100% green).

## Deviations from Plan

None - plan executed exactly as written.

## Self-Check: PASSED

- [x] `src/content/kids/ms/12-2-rbt-alatan-cantuman.mdx` exists and passes checks
- [x] `src/content/kids/en/12-2-rbt-alatan-cantuman.mdx` exists and passes checks
- [x] `src/content/kids/ms/13-2-psv-warna-sekunder-jalinan.mdx` exists and passes checks
- [x] `src/content/kids/en/13-2-psv-warna-sekunder-jalinan.mdx` exists and passes checks
- [x] `src/__tests__/kids/subject-lessons-stages.test.ts` updated with both slugs (96 tests total)
- [x] Task 1 commit `14f95f97` verified in git history
- [x] Task 2 commit `67770119` verified in git history
