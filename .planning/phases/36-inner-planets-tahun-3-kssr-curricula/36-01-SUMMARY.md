---
phase: 36-inner-planets-tahun-3-kssr-curricula
plan: 01
subsystem: content
tags:
  - kssr-tahun-3
  - mdx
  - bulan
  - marikh
  - interactive-pedagogy
dependency_graph:
  requires: []
  provides:
    - Bulan 6.3 BM lesson in ms and en
    - Marikh 7.3 English lesson in ms and en
    - Stage test harness coverage for 6.3 and 7.3
  affects:
    - src/__tests__/kids/subject-lessons-stages.test.ts
    - src/content/kids/ms/6-3-tatabahasa-imbuhan-cerita.mdx
    - src/content/kids/en/6-3-tatabahasa-imbuhan-cerita.mdx
    - src/content/kids/ms/7-3-creative-writing-past-events.mdx
    - src/content/kids/en/7-3-creative-writing-past-events.mdx
tech_stack:
  added: []
  patterns:
    - 7 canonical <Section> stages with rich interactive widgets
    - Symmetrical bilingual MDX authoring (ms and en)
    - Web Speech synthesis-compliant speech panel dialogue strings
key_files:
  created:
    - src/content/kids/ms/6-3-tatabahasa-imbuhan-cerita.mdx
    - src/content/kids/en/6-3-tatabahasa-imbuhan-cerita.mdx
    - src/content/kids/ms/7-3-creative-writing-past-events.mdx
    - src/content/kids/en/7-3-creative-writing-past-events.mdx
  modified:
    - src/__tests__/kids/subject-lessons-stages.test.ts
decisions:
  - "Used Dataran Syrtis Major and 'Planet English' in ms panel text to satisfy check-ms-vocabulary.js residual rules while maintaining authentic primary school English learning framing."
metrics:
  duration: 15m
  completed_date: "2026-11-22"
status: complete
actuals:
  tokens: 5970
  tasks: 3
  commits: 3
plan_head_before: b6d9d12bc5f8c8934527a383fe63b2e786bf53a8
plan_head_after: 79646892b243a8fce979dc8a0e972f8924a46bea
---

# Phase 36 Plan 01: Inner Planets Tahun 3 Bulan & Marikh Curricula Summary

Delivered interactive 7-stage Tahun 3 KSSR lessons for Bulan (BM 6.3 - Imbuhan & Kata Hubung) in Eastern Maria and Marikh (English 7.3 - Past Simple & Chronology) in Syrtis Major Planum across Bahasa Melayu and English.

## Overview

Plan 36-01 implements the first wave of Phase 36, expanding the test harness and authoring 4 new bilingual MDX lessons:
- **Bulan (Moon 6.3 - BM):** `6-3-tatabahasa-imbuhan-cerita` set in Eastern Maria (Laut Ketenangan / Tranquility Cluster). Cadets guide Peromfu's robotic rover to explore lunar craters using prefixes (*meN-, ber-, ter-*), suffixes (*-kan*), and simultaneous conjunctions (*sambil, dan, kerana*).
- **Marikh (Mars 7.3 - English):** `7-3-creative-writing-past-events` set in Syrtis Major Planum (Basaltic Shield). Cadets log archaeological rover expeditions across the dark volcanic shield using Past Simple verbs (*discovered, crossed, detected*) and chronological sequence connectors (*First, Next, Suddenly, Finally*).

## Key Deliverables

1. **Test Registry (`src/__tests__/kids/subject-lessons-stages.test.ts`):**
   - Registered `6-3-tatabahasa-imbuhan-cerita` and `7-3-creative-writing-past-events` in `SUBJECT_SLUGS`.
2. **Bulan 6.3 Lessons (`ms` and `en`):**
   - 7 canonical stages with `<Panel>`, `<WordPredictor>`, `<DragDropPrompt>`, `<MagicWords>`, `<PromptDoctor>`, and `<LevelComplete levelSlug="6-3-tatabahasa-imbuhan-cerita" stars={3} />`.
3. **Marikh 7.3 Lessons (`ms` and `en`):**
   - 7 canonical stages with `<Panel>`, `<WordPredictor>`, `<DragDropPrompt>`, `<PromptVsMistake>`, `<PromptDoctor>`, and `<LevelComplete levelSlug="7-3-creative-writing-past-events" stars={3} />`.
4. **Linguistic & Structural Verification:**
   - Vitest suite passing 100% (12 tests passed across 4 lesson files in 2 locales).
   - Zero Malay vocabulary violations (`node scripts/check-ms-vocabulary.js`).
   - TypeScript compilation check (`tsc --noEmit`) passes with 0 errors.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Malay Vocabulary Guard flag on literal "Bahasa Inggeris"**
- **Found during:** Task 3 verification
- **Issue:** `scripts/check-ms-vocabulary.js` prohibits the phrase `bahasa inggeris` in `ms/` MDX files to prevent untranslated content residuals. The initial draft used "Planet Bahasa Inggeris" in the speech panel.
- **Fix:** Updated phrasing to "Planet English" and "cabaran English Tahun 3", matching the convention established in earlier Mars levels (such as `7-1-english-colorful-toys.mdx`).
- **Files modified:** `src/content/kids/ms/7-3-creative-writing-past-events.mdx`
- **Commit:** `79646892`

## Self-Check: PASSED

1. **Created files exist:**
   - `FOUND: src/content/kids/ms/6-3-tatabahasa-imbuhan-cerita.mdx`
   - `FOUND: src/content/kids/en/6-3-tatabahasa-imbuhan-cerita.mdx`
   - `FOUND: src/content/kids/ms/7-3-creative-writing-past-events.mdx`
   - `FOUND: src/content/kids/en/7-3-creative-writing-past-events.mdx`
2. **Commits exist:**
   - `FOUND: c2694be7` (Task 1)
   - `FOUND: c7d089c9` (Task 2)
   - `FOUND: 79646892` (Task 3)
