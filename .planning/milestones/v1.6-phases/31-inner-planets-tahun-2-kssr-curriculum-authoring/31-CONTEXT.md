# Phase 31: Inner Planets Tahun 2 KSSR Curriculum Authoring - Context

## Overview
Phase 31 authors 4 complete Year 2 (Tahun 2) interactive KSSR prompt-learning lessons for the inner celestial worlds: Bulan (BM), Marikh (English), Zuhrah (Matematik), and Utarid (Pendidikan Moral), fully localized in Bahasa Melayu and English across 7 canonical stages.

## Implementation Decisions

### 1. Lesson Slugs & Thematic Mapping
- **Bulan (Moon - BM / The Imbrium Basin):**
  - Slug: `6-2-tatabahasa-kata-adjektif`
  - Focus: Kata Adjektif (sifat, warna, bentuk, pancaindera) & Kembangan Ayat.
  - Prompt Concept: Adding descriptive sensory details and specific adjectives to expand simple prompts into vivid AI instructions.
- **Marikh (Mars - English / Valles Marineris):**
  - Slug: `7-2-creative-writing-routines`
  - Focus: Daily Routines, Family Hobbies, and Time Sequence Connectors.
  - Prompt Concept: Chronological prompt chaining (first, next, then, finally) to guide structured storytelling.
- **Zuhrah (Venus - Matematik / Atalanta Planitia):**
  - Slug: `8-2-matematik-darab-bahagi`
  - Focus: Darab Asas, Bahagi Perkongsian Sama Rata, and Ringgit Malaysia up to RM100.
  - Prompt Concept: Step-by-step mathematical decomposition and numerical constraints in prompts.
- **Utarid (Mercury - Moral / Rembrandt Basin):**
  - Slug: `9-2-moral-keharmonian-keluarga`
  - Focus: Keharmonian Keluarga, Tanggungjawab Diri & Menghormati Warga Emas.
  - Prompt Concept: Empathetic persona constraints, polite tone guidance, and ethical AI assistance.

### 2. Pedagogical Architecture & Prompt Superpower
- **Core Superpower:** Step-by-step constraint prompting (specifying context, who, what, when, format boundaries, and negative constraints: "jangan sebut / do not include").
- **7 Canonical Stages per Lesson:**
  - Stage 1: Pengenalan / Briefing (Peromfu mission setup in planetary geological region).
  - Stage 2: Konsep Asas / Discovery (`WordPredictor` / vocabulary & grammar foundation).
  - Stage 3: Perbandingan / Analysis (`PromptDoctor` or `PromptVsMistake` diagnosing vague prompts).
  - Stage 4: Praktis / Assembly (`DragDropPrompt` assembling structured multi-part instructions).
  - Stage 5: Cabaran / Application (Interactive prompt generation with instant simulated AI feedback).
  - Stage 6: Refleksi / Mastery Check (Reviewing prompt constraints and checking guidelines).
  - Stage 7: Sambutan / Victory (`LevelComplete` celebration with star rewards and planetary badge).

### 3. Interactive Widgets & Audio Compatibility
- Balanced widget integration across all 7 stages using existing proven components: `WordPredictor`, `PromptDoctor`, `PromptVsMistake`, `DragDropPrompt`, `MagicWords`, `CharacterGuide` (with read-aloud buttons enabled via Phase 30's `useSpeech`), and `LevelComplete`.
- All text and dialogue nodes must be clean of unescaped markdown/emojis in raw strings so Phase 30's Web Speech engine reads them naturally.
- Zero English residuals in Malay files, validated via `scripts/check-malay-vocab.js`.

## Deferred Ideas
None.
