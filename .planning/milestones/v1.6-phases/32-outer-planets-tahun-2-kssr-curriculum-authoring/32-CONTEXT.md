# Phase 32: Outer Planets Tahun 2 KSSR Curriculum Authoring - Context

## Overview
Phase 32 authors 4 complete Year 2 (Tahun 2) interactive KSSR prompt-learning lessons for the outer celestial worlds: Musytari/Jupiter (Sains), Zuhal/Saturn (Sejarah), Uranus (RBT), and Neptun/Neptune (PSV), fully localized in Bahasa Melayu and English across 7 canonical stages.

## Implementation Decisions

### 1. Lesson Slugs & Thematic Mapping
- **Musytari (Jupiter - Sains / Oval BA - Red Spot Jr.):**
  - Slug: `10-2-sains-deria-tumbesaran`
  - Focus: Sensory Observation & Growth (Pemerhatian Deria & Tumbesaran Fizikal).
  - Prompt Concept: Multi-attribute sensory prompting and comparative growth observation (comparing animal/plant life cycles and physical changes over time).
- **Zuhal (Saturn - Sejarah / Cassini Division):**
  - Slug: `11-2-sejarah-sekolah-komuniti`
  - Focus: School & Community Heritage (Sejarah Sekolah & Komuniti Setempat).
  - Prompt Concept: Comparative historical prompting (contrasting then vs now, identifying founders, traditions, and verified factual evidence).
- **Uranus (RBT / Northern Bright Cap):**
  - Slug: `12-2-rbt-alatan-cantuman`
  - Focus: Basic Hand Tools & Structural Joining (Alatan Tangan & Kaedah Cantuman).
  - Prompt Concept: Component & assembly prompting (specifying materials, correct tools, safety constraints, and step-by-step joint fastening).
- **Neptun (Neptune - PSV / Small Dark Spot - Wizard's Eye):**
  - Slug: `13-2-psv-warna-sekunder-jalinan`
  - Focus: Secondary Colors & Surface Textures (Warna Sekunder & Jalinan Sentuh).
  - Prompt Concept: Visual descriptive prompting (combining primary colors to generate secondary hues, describing tactile surface patterns, and contrasting smooth vs rough textures).

### 2. Pedagogical Architecture & Prompt Superpower
- **Core Superpower:** Multi-attribute and Comparative Prompting (guiding AI to compare two items along specific attributes, enforce structured multi-clause constraints, and contrast stages/properties clearly).
- **7 Canonical Stages per Lesson:**
  - Stage 1: Taklimat Misi / Mission Briefing (Peromfu planetary geological landmark setup).
  - Stage 2: Kosa Kata & Konsep / Vocabulary (`WordPredictor` / core curriculum concepts).
  - Stage 3: Diagnosis Arahan / Analysis (`PromptDoctor` or `PromptVsMistake` identifying vague vs precise comparative prompts).
  - Stage 4: Susun Arahan / Assembly (`DragDropPrompt` chaining multi-clause instructions with comparison markers).
  - Stage 5: Ujian Simulasi / Application (Generating AI outputs with instant visual feedback).
  - Stage 6: Semakan Pintar / Reflection (Reviewing multi-attribute constraints and safety checks).
  - Stage 7: Kejayaan / Victory (`LevelComplete` celebration with planetary badge and stars).

### 3. Interactive Widgets & Quality Gates
- Balanced widget suite: `WordPredictor`, `PromptDoctor`, `PromptVsMistake`, `DragDropPrompt`, `MagicWords`, `CharacterGuide` (with Phase 30's speech synthesis read-aloud buttons), and `LevelComplete`.
- Dialogue strings formatted cleanly for Web Speech Synthesis without raw markdown or unescaped emojis.
- Zero English residuals in Malay files, validated via `scripts/check-ms-vocabulary.js`.

## Deferred Ideas
None.
