---
phase: 31-inner-planets-tahun-2-kssr-curriculum-authoring
plan: 01
subsystem: curriculum
tags:
  - kssr
  - tahun-2
  - bulan
  - marikh
  - mdx
  - prompt-engineering
status: complete
requires:
  - 30-voice-and-read-aloud
provides:
  - "6-2-tatabahasa-kata-adjektif (Bulan Tahun 2 BM lesson across 7 stages in ms and en)"
  - "7-2-creative-writing-routines (Marikh Tahun 2 English lesson across 7 stages in ms and en)"
affects:
  - src/content/kids/ms/
  - src/content/kids/en/
  - src/__tests__/kids/subject-lessons-stages.test.ts
tech-stack:
  added: []
  patterns:
    - 7-stage canonical progression (Briefing, Discovery, Analysis, Assembly, Application, Prompt Doctor, Victory)
    - Web Speech clean dialogue formatting in Panel elements
    - Strict bilingual symmetry with automated vocabulary guard verification
key-files:
  created:
    - src/content/kids/ms/6-2-tatabahasa-kata-adjektif.mdx
    - src/content/kids/en/6-2-tatabahasa-kata-adjektif.mdx
    - src/content/kids/ms/7-2-creative-writing-routines.mdx
    - src/content/kids/en/7-2-creative-writing-routines.mdx
  modified:
    - src/__tests__/kids/subject-lessons-stages.test.ts
decisions:
  - "Ground Bulan Tahun 2 BM lesson in The Imbrium Basin (Lembah Imbrium) and Montes Apenninus focusing on Kata Adjektif (sifat, warna, bentuk, pancaindera) and Kembangan Ayat"
  - "Ground Marikh Tahun 2 English lesson in Valles Marineris (The Grand Chasm / Lembah Marineris) focusing on Daily Routines and Chronological Connectors (first, next, then, finally)"
  - "Maintain clean dialogue in Panel components to enable smooth Web Speech synthesis without raw markdown symbols or unescaped emojis"
metrics:
  duration: 4m
  completed_date: "2026-11-21"
actuals:
  tokens: 5225
  tasks: 2
  commits: 2
  plan_head_before: 88379dde7b095275aceddd13ba97e2b521720c9d
  plan_head_after: 5231d0ece515f54f59865b7f10f14838ee967644
---

# Phase 31 Plan 01: Inner Planets Tahun 2 Bulan & Marikh Curriculum Summary

Interactive Year 2 (Tahun 2) KSSR curriculum authoring for Bulan (Bahasa Melayu: Kata Adjektif & Kembangan Ayat) and Marikh (English: Daily Routines & Chronological Story Chaining) symmetrically authored across 7 canonical stages in Bahasa Melayu and English.

## What Was Delivered

1. **Bulan (Moon - Bahasa Melayu) Tahun 2 Lesson (`6-2-tatabahasa-kata-adjektif`):**
   - Grounded in The Imbrium Basin (Lembah Imbrium) surrounded by the Montes Apenninus mountain range.
   - Symmetrically authored in `src/content/kids/ms/6-2-tatabahasa-kata-adjektif.mdx` and `src/content/kids/en/6-2-tatabahasa-kata-adjektif.mdx`.
   - Pedagogical focus: Kata Adjektif (sifat, warna, bentuk, pancaindera) and Kembangan Ayat, teaching children to expand simple prompts into vivid AI instructions.
   - 7 canonical stages:
     - Stage 1: Briefing with Peromfu at Lembah Imbrium.
     - Stage 2: Concept discovery on how adjectives guide AI imagery.
     - Stage 3: `WordPredictor` selecting accurate shape adjectives.
     - Stage 4: `DragDropPrompt` assembling multi-part descriptive prompts.
     - Stage 5: `MagicWords` detailing sensory qualities of lunar craters and sky.
     - Stage 6: `PromptDoctor` healing a brief rover prompt into a vivid, multi-attribute command.
     - Stage 7: Celebration panel and `<LevelComplete levelSlug="6-2-tatabahasa-kata-adjektif" stars={3} />`.

2. **Marikh (Mars - English Language) Tahun 2 Lesson (`7-2-creative-writing-routines`):**
   - Grounded in Valles Marineris (The Grand Chasm / Lembah Marineris).
   - Symmetrically authored in `src/content/kids/ms/7-2-creative-writing-routines.mdx` and `src/content/kids/en/7-2-creative-writing-routines.mdx`.
   - Pedagogical focus: Daily Routines, Family Hobbies, and Time Sequence Connectors (First, Next, Then, Finally), teaching chronological prompt chaining.
   - 7 canonical stages:
     - Stage 1: Briefing with Peromfu descending into Valles Marineris.
     - Stage 2: Concept discovery on how time connectors prevent scrambled stories.
     - Stage 3: `WordPredictor` selecting beginning sequence connectors.
     - Stage 4: `DragDropPrompt` ordering chronological morning canyon routine steps.
     - Stage 5: `MagicWords` customizing Martian family activities.
     - Stage 6: `PromptDoctor` repairing disorganized story prompts into a 3-paragraph chronological narrative instruction.
     - Stage 7: Celebration panel and `<LevelComplete levelSlug="7-2-creative-writing-routines" stars={3} />`.

3. **Test Suite Integration & Vocabulary Verification:**
   - Registered `6-2-tatabahasa-kata-adjektif` and `7-2-creative-writing-routines` in `SUBJECT_SLUGS` inside `src/__tests__/kids/subject-lessons-stages.test.ts`.
   - Verified 60 vitest test assertions certifying 7+ `<Section>` wrappers and terminal `<LevelComplete>` components.
   - Verified `scripts/check-ms-vocabulary.js` with zero infractions, zero banned words, and zero English residuals.

## Deviations from Plan

None - plan executed exactly as written.

## Verification Results

- `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` passed (60/60 tests).
- `node scripts/check-ms-vocabulary.js` passed (29 MDX files scanned, 0 errors).
- `npx tsc --noEmit` passed cleanly.

## Self-Check: PASSED

- Found `src/content/kids/ms/6-2-tatabahasa-kata-adjektif.mdx`
- Found `src/content/kids/en/6-2-tatabahasa-kata-adjektif.mdx`
- Found `src/content/kids/ms/7-2-creative-writing-routines.mdx`
- Found `src/content/kids/en/7-2-creative-writing-routines.mdx`
- Found commits `6a2936c0` and `5231d0ec` in HEAD history.
