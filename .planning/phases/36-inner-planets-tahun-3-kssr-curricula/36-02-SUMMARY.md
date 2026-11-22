---
phase: 36-inner-planets-tahun-3-kssr-curricula
plan: 02
subsystem: content
tags:
  - kssr
  - tahun-3
  - matematik
  - pendidikan-moral
  - zuhrah
  - utarid
  - venus
  - mercury
requires:
  - 36-01
provides:
  - 8-3-matematik-darab-bajet
  - 9-3-moral-kerjasama-komuniti
affects:
  - kids-curriculum
  - inner-planets
tech-stack:
  added: []
  patterns:
    - 7-stage interactive pedagogical structure
    - Mathematical constraints with multi-digit partitioning
    - Empathetic leadership persona and respectful collaboration constraints
key-files:
  created:
    - src/content/kids/ms/8-3-matematik-darab-bajet.mdx
    - src/content/kids/en/8-3-matematik-darab-bajet.mdx
    - src/content/kids/ms/9-3-moral-kerjasama-komuniti.mdx
    - src/content/kids/en/9-3-moral-kerjasama-komuniti.mdx
  modified:
    - src/__tests__/kids/subject-lessons-stages.test.ts
decisions:
  - Grounded Zuhrah 8.3 in Aphrodite Terra (high-altitude basalt plateau research station) focusing on KSSR Year 3 Operasi Darab multi-digit multiplication (15 x RM120) and budget ceilings under RM10,000.
  - Grounded Utarid 9.3 in Beethoven Basin (multi-ring impact crater) focusing on KSSR Year 3 Menghormati Warga Sekolah and Kerjasama Komuniti with empathetic student leadership personas.
metrics:
  duration: 10m
  completed_date: "2026-11-22"
status: complete
actuals:
  tokens: 7058
  tasks: 3
  commits: 3
  plan_head_before: 830e207dba9f948791c9ab62aa466412d43e85aa
  plan_head_after: 4dd2cb72f48eac2a2b81eda90846704b7d7ba733
---

# Phase 36 Plan 02: Zuhrah (Matematik 8.3) and Utarid (Pendidikan Moral 9.3) Lesson Authoring Summary

Authoring of 7-stage interactive Tahun 3 KSSR curriculum lessons for Zuhrah (Venus 8.3 - Matematik) and Utarid (Mercury 9.3 - Pendidikan Moral) in Bahasa Melayu and English, integrated into the planetary progression framework.

## Key Changes

1. **Test Harness Expansion (`src/__tests__/kids/subject-lessons-stages.test.ts`)**:
   - Registered `8-3-matematik-darab-bajet` and `9-3-moral-kerjasama-komuniti` in `SUBJECT_SLUGS`.
   - Expanded vitest assertions to 120 total test cases across 20 lessons (all passing).

2. **Zuhrah (Venus 8.3) Matematik Lesson**:
   - Created `src/content/kids/ms/8-3-matematik-darab-bajet.mdx` and `src/content/kids/en/8-3-matematik-darab-bajet.mdx`.
   - Narrative setting: Aphrodite Terra (Benua Khatulistiwa / Equatorial Highland).
   - Pedagogical mechanics: KSSR Year 3 Operasi Darab (pendaraban 2-digit x 3-digit) and Bajet Kewangan bawah RM10,000.
   - Interactive stages: StepByStep (15 x RM120 = RM1,800 decomposed), DragDropPrompt (4-part budget constraint formula), PromptVsMistake (itemized procurement vs vague guessing), PromptDoctor (healing broken battery procurement prompt across 3 issues), and LevelComplete awarding 3 stars for `8-3-matematik-darab-bajet`.

3. **Utarid (Mercury 9.3) Pendidikan Moral Lesson**:
   - Created `src/content/kids/ms/9-3-moral-kerjasama-komuniti.mdx` and `src/content/kids/en/9-3-moral-kerjasama-komuniti.mdx`.
   - Narrative setting: Beethoven Basin (Lembah Beethoven).
   - Pedagogical mechanics: KSSR Year 3 Menghormati Warga Sekolah and Kerjasama Komuniti (Unit "Saya dan Sekolah").
   - Interactive stages: WordPredictor (selecting *santun* / *courteous* tone), DragDropPrompt (4-part collaborative student leadership formula), PromptVsMistake (inclusive community teamwork vs authoritarian commands), PromptDoctor (healing aggressive gotong-royong commands across 3 issues), and LevelComplete awarding 3 stars for `9-3-moral-kerjasama-komuniti`.

## Verification Results

- `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`: 120/120 tests passed.
- `node scripts/check-ms-vocabulary.js`: 39/39 files scanned, 0 errors, 0 English residuals.
- `npx tsc --noEmit`: 0 TypeScript diagnostic errors.

## Deviations from Plan

None - plan executed exactly as written.

## Self-Check: PASSED
- [x] `src/__tests__/kids/subject-lessons-stages.test.ts` exists and contains registered slugs
- [x] `src/content/kids/ms/8-3-matematik-darab-bajet.mdx` exists and passes checks
- [x] `src/content/kids/en/8-3-matematik-darab-bajet.mdx` exists and passes checks
- [x] `src/content/kids/ms/9-3-moral-kerjasama-komuniti.mdx` exists and passes checks
- [x] `src/content/kids/en/9-3-moral-kerjasama-komuniti.mdx` exists and passes checks
- [x] Commit `726a6652` verified in HEAD history
- [x] Commit `a777af92` verified in HEAD history
- [x] Commit `4dd2cb72` verified in HEAD history
