---
phase: 37-outer-planets-tahun-3-kssr-curricula
plan: 02
subsystem: content
tags:
  - kssr-tahun-3
  - mdx
  - uranus
  - neptune
  - rbt
  - psv
  - prompt-engineering
  - vitest
status: complete
requires:
  - 37-01
provides:
  - CURR-OUT-03
  - CURR-OUT-04
  - CURR-OUT-05
affects:
  - planetary-curriculum
  - subject-lessons-stages
tech-stack:
  added: []
  patterns:
    - 7-stage interactive pedagogical pipeline (<Section> x 7)
    - Bilingual MDX symmetry (ms/en)
    - Hardware & algorithm prompt specification
    - Multimodal mixed-media aesthetic prompt engineering
key-files:
  created:
    - src/content/kids/ms/12-3-rbt-algoritma-litar-elektrik.mdx
    - src/content/kids/en/12-3-rbt-algoritma-litar-elektrik.mdx
    - src/content/kids/ms/13-3-psv-media-campuran-corak.mdx
    - src/content/kids/en/13-3-psv-media-campuran-corak.mdx
  modified:
    - src/__tests__/kids/subject-lessons-stages.test.ts
decisions:
  - "Grounded Uranus 12.3 RBT lesson in Retrograde Cloud Belt (Jalur Awan Retrograd) emphasizing sequential algorithms (Start->Input->Process->Decision->End) and complete series circuits (dry cell, switch, wiring, motor/buzzer) with polarity verification."
  - "Grounded Neptune 13.3 PSV lesson in Scooter Cirrus Clouds (Awan Sirus Pantas) emphasizing mixed media tactile materials (collage, photomontage, poster paint) and visual rhythm/balance principles."
  - "Scaled subject-lessons-stages test suite to full registry of 24 subject lessons (144 total checks) all green."
metrics:
  duration: 6m
  completed_date: "2026-11-23"
actuals:
  tokens: 44000
  tasks: 3
  commits: 3
  plan_head_before: e71f6efcb27749b9e369c9e7da9f883ab5379999
  plan_head_after: c941e3d09a88eb8d7f76ebf61a1501c3855ff4df
---

# Phase 37 Plan 02: Uranus RBT 12.3 & Neptun PSV 13.3 Summary

Authored complete 7-stage interactive Tahun 3 KSSR lessons for Uranus (12.3 - RBT: Algoritma & Litar Elektrik) and Neptune (13.3 - PSV: Media Campuran & Corak) in Bahasa Melayu and English, and registered both in the test harness bringing the test suite to 144 checks across 24 lessons.

## What Was Delivered

1. **Test Harness Scaling (144 checks across 24 lessons)**
   - Added `"12-3-rbt-algoritma-litar-elektrik"` and `"13-3-psv-media-campuran-corak"` to `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts`.
   - Verified that all 24 lessons across both `ms` and `en` (144 checks) pass disk existence, 7 `<Section>` count, and `<LevelComplete>` target assertions.

2. **Uranus RBT 12.3 Lesson (Retrograde Cloud Belt / Jalur Awan Retrograd)**
   - Files: `src/content/kids/ms/12-3-rbt-algoritma-litar-elektrik.mdx`, `src/content/kids/en/12-3-rbt-algoritma-litar-elektrik.mdx`.
   - Content: Algoritma, Pseudokod, Simbol Carta Alir (Mula/Tamat, Proses, Input/Output), and Komponen Asas Elektrik/Elektronik (sel kering, suis, wayar penyambung, motor elektrik, pembaz/buzzer).
   - Interactive widgets:
     - `WordPredictor`: Selecting electric buzzer as the acoustic warning transducer.
     - `PromptVsMistake`: Contrasting step-by-step flowchart logic against ambiguous concurrent command.
     - `DragDropPrompt`: Assembling Year 3 D&T prompt formula ([Peranan Jurutera Robotik] + [Pseudokod Algoritma] + [Komponen Litar Lengkap] + [Keluaran Output Teruji]).
     - `PromptDoctor`: Healing broken circuit prompt by adding power source, push switch, fan-blade motor, and polarity verification.
     - `LevelComplete`: Awarding 3 stars for `12-3-rbt-algoritma-litar-elektrik`.

3. **Neptune PSV 13.3 Lesson (Scooter Cirrus Clouds / Awan Sirus Pantas)**
   - Files: `src/content/kids/ms/13-3-psv-media-campuran-corak.mdx`, `src/content/kids/en/13-3-psv-media-campuran-corak.mdx`.
   - Content: Menggambar Menggunakan Media Campuran (Kolaj - tampalan bahan tekstur, Montaj - cantuman imej foto bertema) and Corak Irama Visual (irama dan pergerakan, imbangan simetri).
   - Interactive widgets:
     - `WordPredictor`: Identifying photomontage (montaj foto bertema) technique.
     - `PromptVsMistake`: Contrasting tangible mixed-media prompt (poster paint, rough paper collage, photomontage) against generic cartoon ocean prompt.
     - `DragDropPrompt`: Assembling mixed-media prompt formula ([Peranan Artis Media Campuran] + [Tema Angkasa Lautan] + [Gabungan Teknik Kolaj & Montaj] + [Prinsip Irama & Imbangan Visual]).
     - `PromptDoctor`: Healing plain pattern prompt into planned cosmic wave pattern with crayon resist, rough paper collage, and undulating rhythm.
     - `LevelComplete`: Awarding 3 stars for `13-3-psv-media-campuran-corak`.

## Verification & Compliance

- **Vitest Suite**: `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` passed 144/144 tests.
- **Vocabulary Guard**: `node scripts/check-ms-vocabulary.js` scanned 43 Malay MDX files with 0 errors (no `bodil`, `bedtime`, `superhero`, bare `level`, or English residuals).
- **TypeScript**: `npx tsc --noEmit` exited cleanly with 0 errors.

## Commits

- `fbbafc52`: `test(37-02): register Uranus 12.3 and Neptun 13.3 in subject-lessons-stages test suite`
- `8d5df080`: `feat(37-02): author Uranus RBT 12.3 lesson in MS and EN`
- `c941e3d0`: `feat(37-02): author Neptun PSV 13.3 lesson in MS and EN`

## Deviations from Plan

None - plan executed exactly as specified.

## Self-Check: PASSED
- FOUND: src/__tests__/kids/subject-lessons-stages.test.ts
- FOUND: src/content/kids/ms/12-3-rbt-algoritma-litar-elektrik.mdx
- FOUND: src/content/kids/en/12-3-rbt-algoritma-litar-elektrik.mdx
- FOUND: src/content/kids/ms/13-3-psv-media-campuran-corak.mdx
- FOUND: src/content/kids/en/13-3-psv-media-campuran-corak.mdx
- FOUND: commit fbbafc52
- FOUND: commit 8d5df080
- FOUND: commit c941e3d0
