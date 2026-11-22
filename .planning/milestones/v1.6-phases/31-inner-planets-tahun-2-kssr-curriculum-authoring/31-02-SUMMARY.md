---
phase: 31-inner-planets-tahun-2-kssr-curriculum-authoring
plan: 02
subsystem: curriculum
tags:
  - kssr
  - tahun-2
  - zuhrah
  - utarid
  - mdx
  - prompt-engineering
status: complete
requires:
  - 31-01
provides:
  - "8-2-matematik-darab-bahagi (Zuhrah Tahun 2 Matematik lesson across 7 stages in ms and en)"
  - "9-2-moral-keharmonian-keluarga (Utarid Tahun 2 Moral lesson across 7 stages in ms and en)"
  - "Full 72-test 7-stage architectural certification for all 4 inner planet Year 2 lessons"
affects:
  - src/content/kids/ms/
  - src/content/kids/en/
  - src/__tests__/kids/subject-lessons-stages.test.ts
tech-stack:
  added: []
  patterns:
    - 7-stage canonical progression (Briefing, Discovery, Analysis, Assembly, Application, Prompt Doctor, Victory)
    - Web Speech clean dialogue formatting in Panel elements
    - Mathematical constraint prompting and empathetic persona constraints
    - Strict bilingual symmetry with automated vocabulary guard verification
key-files:
  created:
    - src/content/kids/ms/8-2-matematik-darab-bahagi.mdx
    - src/content/kids/en/8-2-matematik-darab-bahagi.mdx
    - src/content/kids/ms/9-2-moral-keharmonian-keluarga.mdx
    - src/content/kids/en/9-2-moral-keharmonian-keluarga.mdx
  modified:
    - src/__tests__/kids/subject-lessons-stages.test.ts
decisions:
  - "Ground Zuhrah Tahun 2 Matematik lesson in Atalanta Planitia (Dataran Atalanta) focusing on Darab Asas, Bahagi Perkongsian Sama Rata, and Ringgit Malaysia up to RM100 with mathematical constraint prompting"
  - "Ground Utarid Tahun 2 Pendidikan Moral lesson in Rembrandt Basin (Lembah Rembrandt) focusing on Keharmonian Keluarga, Tanggungjawab Diri, and Menghormati Warga Emas with empathetic persona and polite constraints"
  - "Enforce clean dialogue in Panel components to ensure smooth Web Speech synthesis without raw markdown symbols or unescaped emojis"
metrics:
  duration: 5m
  completed_date: "2026-11-21"
actuals:
  tokens: 6041
  tasks: 3
  commits: 2
  plan_head_before: 87dd00b6cb597396371b1daa9a3060a914fc4e38
  plan_head_after: ab97c03a19a7a59e1ec86a624f52f259038f2e35
---

# Phase 31 Plan 02: Inner Planets Tahun 2 Zuhrah & Utarid Curriculum Summary

Interactive Year 2 (Tahun 2) KSSR curriculum authoring for Zuhrah (Matematik: Darab, Bahagi & Pengiraan Wang) and Utarid (Pendidikan Moral: Keharmonian Keluarga, Tanggungjawab Diri & Hormat Warga Emas) symmetrically authored across 7 canonical stages in Bahasa Melayu and English, followed by full 72-test stage architectural certification.

## What Was Delivered

1. **Zuhrah (Venus - Matematik) Tahun 2 Lesson (`8-2-matematik-darab-bahagi`):**
   - Grounded in Atalanta Planitia (Dataran Atalanta), a deep circular volcanic basin on Venus.
   - Symmetrically authored in `src/content/kids/ms/8-2-matematik-darab-bahagi.mdx` and `src/content/kids/en/8-2-matematik-darab-bahagi.mdx`.
   - Pedagogical focus: Darab Asas (multiplication through repeated addition and equal grouping), Bahagi Perkongsian Sama Rata (equal sharing division), and shopping budgets under RM100.
   - Prompt superpower: Mathematical constraint prompting (step-by-step working, grouping constraints, and equation-only formatting).
   - 7 canonical stages:
     - Stage 1: Briefing with Peromfu arriving at Atalanta Planitia.
     - Stage 2: Concept discovery on how mathematical constraints prevent AI errors and rambling.
     - Stage 3: `StepByStep` calculating solar battery packs (4 boxes x 5 cells = 20 cells) through repeated addition and multiplication.
     - Stage 4: `DragDropPrompt` assembling structured 3-part math prompt: problem statement + step-by-step working + equation format.
     - Stage 5: `PromptVsMistake` contrasting clean equation format constraints (`18 / 3 = 6`) vs conversational ramblings when sharing crystal samples.
     - Stage 6: `PromptDoctor` healing a vague budget prompt under RM100 into a disciplined equation-constrained calculation.
     - Stage 7: Celebration panel and `<LevelComplete levelSlug="8-2-matematik-darab-bahagi" stars={3} />`.

2. **Utarid (Mercury - Pendidikan Moral) Tahun 2 Lesson (`9-2-moral-keharmonian-keluarga`):**
   - Grounded in Rembrandt Basin (Lembah Rembrandt), a giant impact basin on Mercury displaying radial wrinkle ridges.
   - Symmetrically authored in `src/content/kids/ms/9-2-moral-keharmonian-keluarga.mdx` and `src/content/kids/en/9-2-moral-keharmonian-keluarga.mdx`.
   - Pedagogical focus: Keharmonian Keluarga, Tanggungjawab Diri, and Menghormati Warga Emas.
   - Prompt superpower: Empathetic persona constraints, polite tone guidance, and negative constraints ("jangan gunakan perkataan kasar / do not use rude language").
   - 7 canonical stages:
     - Stage 1: Briefing with Peromfu exploring Rembrandt Basin.
     - Stage 2: Concept discovery on how persona constraints and courteous phrasing guide AI to foster family harmony.
     - Stage 3: `WordPredictor` selecting a respectful tone when asking after grandparents in the village.
     - Stage 4: `DragDropPrompt` assembling structured 3-part family assistance instructions (greeting + offering help with dinner table + gratitude).
     - Stage 5: `PromptVsMistake` contrasting peaceful sibling conflict resolution and compromise vs impatient shouting.
     - Stage 6: `PromptDoctor` transforming a bossy room-cleaning command into loving sibling cooperation.
     - Stage 7: Celebration panel and `<LevelComplete levelSlug="9-2-moral-keharmonian-keluarga" stars={3} />`.

3. **Full Inner Planets KSSR Verification & Vocabulary Gate:**
   - Registered `8-2-matematik-darab-bahagi` and `9-2-moral-keharmonian-keluarga` in `SUBJECT_SLUGS` inside `src/__tests__/kids/subject-lessons-stages.test.ts`.
   - Verified all 4 Year 2 inner planetary lessons (6-2, 7-2, 8-2, 9-2) across both languages (8 MDX files total, 72 vitest tests).
   - Validated `scripts/check-ms-vocabulary.js` across 31 Malay content files with 0 infractions, no banned words (`bodil`, `bedtime`, `superhero`), no bare English `level`, and zero English residuals.
   - Executed full test suite (`npm test`), verifying all 35 test suites and 455 tests passing green.

## Deviations from Plan

None - plan executed exactly as written.

## Verification Results

- `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "8-2-matematik-darab-bahagi"` passed (6/6 tests).
- `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "9-2-moral-keharmonian-keluarga"` passed (6/6 tests).
- `node scripts/check-ms-vocabulary.js && npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` passed (72/72 tests, 31 MDX files checked with 0 errors).
- `npm test` passed (35 test files, 455 tests green).
- `npx tsc --noEmit` passed with 0 errors.

## Self-Check: PASSED

- [x] FOUND: `src/content/kids/ms/8-2-matematik-darab-bahagi.mdx`
- [x] FOUND: `src/content/kids/en/8-2-matematik-darab-bahagi.mdx`
- [x] FOUND: `src/content/kids/ms/9-2-moral-keharmonian-keluarga.mdx`
- [x] FOUND: `src/content/kids/en/9-2-moral-keharmonian-keluarga.mdx`
- [x] FOUND: Commit `1457edaa` (Task 1)
- [x] FOUND: Commit `ab97c03a` (Task 2)
