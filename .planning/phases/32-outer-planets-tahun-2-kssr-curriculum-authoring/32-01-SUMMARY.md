---
phase: 32-outer-planets-tahun-2-kssr-curriculum-authoring
plan: 01
subsystem: kids-curriculum
tags:
  - kssr-tahun-2
  - sains
  - sejarah
  - jupiter
  - saturn
  - mdx
  - multi-attribute-prompting
requires:
  - 32-CONTEXT.md
  - 32-RESEARCH.md
provides:
  - src/content/kids/ms/10-2-sains-deria-tumbesaran.mdx
  - src/content/kids/en/10-2-sains-deria-tumbesaran.mdx
  - src/content/kids/ms/11-2-sejarah-sekolah-komuniti.mdx
  - src/content/kids/en/11-2-sejarah-sekolah-komuniti.mdx
affects:
  - src/__tests__/kids/subject-lessons-stages.test.ts
tech-stack:
  added: []
  patterns:
    - 7-stage canonical MDX lesson architecture
    - Multi-attribute comparative prompting formula
    - Web Speech synthesis-ready clean dialogue nodes
    - Zero English residuals Malay vocabulary guard
key-files:
  created:
    - src/content/kids/ms/10-2-sains-deria-tumbesaran.mdx
    - src/content/kids/en/10-2-sains-deria-tumbesaran.mdx
    - src/content/kids/ms/11-2-sejarah-sekolah-komuniti.mdx
    - src/content/kids/en/11-2-sejarah-sekolah-komuniti.mdx
  modified:
    - src/__tests__/kids/subject-lessons-stages.test.ts
decisions:
  - Authored Musytari (Jupiter - Sains) Tahun 2 at Oval BA focusing on sensory observation of growth and multi-attribute comparative prompting
  - Authored Zuhal (Saturn - Sejarah) Tahun 2 at Cassini Division focusing on school and community heritage with archival evidence constraints
status: complete
actuals:
  tokens: 6463
  tasks: 2
  commits: 2
  plan_head_before: 78d47358e540f2ff50cbc68faee42ea584730359
  plan_head_after: a9c1204d3187fd5949bb51cb4f57846770fcd018
---

# Phase 32 Plan 01: Musytari (Sains) & Zuhal (Sejarah) Tahun 2 Lesson Authoring Summary

Authoring 2 complete Year 2 (Tahun 2) interactive KSSR prompt-learning lessons for Musytari (`10-2-sains-deria-tumbesaran`) and Zuhal (`11-2-sejarah-sekolah-komuniti`) symmetrically in Bahasa Melayu and English across 7 canonical stages with rich interactive widgets, clean Web Speech dialogue strings, and strict vocabulary guard compliance.

## Key Changes Implemented

### 1. Musytari (Jupiter - Sains): `10-2-sains-deria-tumbesaran`
- **Geological Lore:** Grounded in Oval BA (Red Spot Jr. / Bintik Merah Muda), the swirling storm formed by merging white ovals.
- **Pedagogical Focus:** Sensory Observation & Physical Growth (Pemerhatian Deria & Tumbesaran Fizikal), tracking animal and plant life cycles across time.
- **AI Superpower:** Multi-attribute comparative prompting (comparing life cycle stages along multiple biological dimensions: body size, sound type, feather/skin coverage, breathing methods).
- **7 Canonical Stages:**
  1. *Stage 1 Briefing:* Peromfu introduces mission at Oval BA.
  2. *Stage 2 Concept Discovery:* Principles of sensory observation of physical growth and multi-attribute comparative prompting.
  3. *Stage 3 Vocabulary Challenge:* `WordPredictor` selecting biological breathing traits (`peparu serta kulit lembap` / `lungs and moist skin`).
  4. *Stage 4 Quality Challenge:* `PromptVsMistake` contrasting vague prompts with structured 3-attribute comparative prompts (sprout vs mature chili plant).
  5. *Stage 5 Assembly Challenge:* `DragDropPrompt` assembling the comparison formula: Role + Two Growth Stages + Three Attributes + 2-Column Table Format.
  6. *Stage 6 Prompt Doctor:* `PromptDoctor` healing an underspecified plant growth prompt across 3 progressive stages.
  7. *Stage 7 Victory:* `Panel` celebration and `LevelComplete` targeting `levelSlug="10-2-sains-deria-tumbesaran"` with 3 stars.

### 2. Zuhal (Saturn - Sejarah): `11-2-sejarah-sekolah-komuniti`
- **Geological Lore:** Grounded in the Cassini Division (Bahagian Cassini), the 4,800 km orbital gap carved by gravitational resonance in Saturn's rings.
- **Pedagogical Focus:** School & Community Heritage (Sejarah Sekolah & Komuniti Setempat), exploring school identity, founding pioneers, and community development.
- **AI Superpower:** Chronological comparative prompting with archival factual constraints (contrasting then vs now without fabricating mythical folklore).
- **7 Canonical Stages:**
  1. *Stage 1 Briefing:* Peromfu introduces expedition across the Cassini Division.
  2. *Stage 2 Concept Discovery:* School identity symbols, community development, and evidence-grounded past vs present comparisons.
  3. *Stage 3 Vocabulary Challenge:* `WordPredictor` selecting school identity pride (`semangat perpaduan dan kejayaan` / `spirit of unity and excellence`).
  4. *Stage 4 Quality Challenge:* `PromptVsMistake` contrasting folklore myths with archival-backed school building comparisons.
  5. *Stage 5 Assembly Challenge:* `DragDropPrompt` assembling the community heritage formula: Role + Community Amenities + 30-Year Comparison + Elder Interview Evidence.
  6. *Stage 6 Prompt Doctor:* `PromptDoctor` healing a vague school history prompt with pioneer details and then vs now facility timeline comparisons.
  7. *Stage 7 Victory:* `Panel` celebration and `LevelComplete` targeting `levelSlug="11-2-sejarah-sekolah-komuniti"` with 3 stars.

### 3. Architectural Test Suite Wire-up
- Updated `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts` to include `10-2-sains-deria-tumbesaran` and `11-2-sejarah-sekolah-komuniti`.
- Expanded passing test coverage from 72 to 84 tests across both English and Malay locales.

## Verification Results

1. **Vitest Stage Architecture Suite:**
   - Command: `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`
   - Result: 84 / 84 tests passed across 14 lessons in both `en` and `ms`.
   - Verified that both lessons exist on disk, contain at least 7 `<Section>` blocks, and culminate with `<LevelComplete>` targeting their exact `levelSlug`.

2. **Malay Vocabulary & Language Consistency Guard:**
   - Command: `node scripts/check-ms-vocabulary.js`
   - Result: Scanned 33 files. 0 violations found.
   - Clean of banned terms (`bodil`, `bedtime`, `superhero`), bare English `level` (using `tahap`), and English residual markers.

## Deviations from Plan

None - plan executed exactly as written.

## Self-Check: PASSED

- [x] `src/content/kids/ms/10-2-sains-deria-tumbesaran.mdx` exists and passes checks
- [x] `src/content/kids/en/10-2-sains-deria-tumbesaran.mdx` exists and passes checks
- [x] `src/content/kids/ms/11-2-sejarah-sekolah-komuniti.mdx` exists and passes checks
- [x] `src/content/kids/en/11-2-sejarah-sekolah-komuniti.mdx` exists and passes checks
- [x] `src/__tests__/kids/subject-lessons-stages.test.ts` updated with both slugs
- [x] Task 1 commit `195afd78` verified in git history
- [x] Task 2 commit `a9c1204d` verified in git history
