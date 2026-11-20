# Milestone v1.6 Requirements: Tahun 2 Curriculum Expansion & Bilingual Voiceover Narration

## Overview
Expand Sekolah Prompt-Fu with KSSR Year 2 (Tahun 2) prompt-learning curricula across all 8 celestial worlds (4 inner, 4 outer), integrated with a lightweight, client-side Web Speech voiceover narration system tailored for young readers with Bahasa Melayu as the primary voice, followed by English.

## Requirements

### Web Speech Voiceover Audio Engine
- [x] **VOICE-01**: Client-side Web Speech Synthesis voice service with kid-friendly pitch (1.15–1.2) and cadence (0.85–0.95), prioritizing Bahasa Melayu (`ms-MY`, `ms`, `id-ID`) voice discovery with graceful fallback, followed by English (`en-US`, `en-GB`).
- [x] **VOICE-02**: Interactive Peromfu speech-bubble read-aloud button on lesson `<Section>` stages with visual active speaking state, stop/replay capability, and screen-reader status announcements.
- [x] **VOICE-03**: Global voice narration toggle and volume/mute controls in `KidsHeader` persisting to `localStorage` alongside existing background music settings.

### Inner Planets Tahun 2 KSSR Curriculum
- [ ] **CURR-IN-01**: User can play Tahun 2 interactive prompt lesson for Bulan (BM: Kata Nama Am, Kata Nama Khas & Frasa Tepat / Specific Detail Prompting) across 7 canonical stages with rich widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `LevelComplete`).
- [ ] **CURR-IN-02**: User can play Tahun 2 interactive prompt lesson for Marikh (English: Descriptive Adjectives & Sensory Prompts / Vivid World-Building) across 7 canonical stages with rich widgets.
- [ ] **CURR-IN-03**: User can play Tahun 2 interactive prompt lesson for Zuhrah (Matematik: Operasi Tambah, Tolak & Masalah Berayat / Mathematical Word Problem Prompts) across 7 canonical stages with rich widgets.
- [ ] **CURR-IN-04**: User can play Tahun 2 interactive prompt lesson for Utarid (Pendidikan Moral: Tanggungjawab Diri & Hormat-Menghormati / Empathetic Persona Prompts) across 7 canonical stages with rich widgets.

### Outer Planets Tahun 2 KSSR Curriculum
- [ ] **CURR-OUT-01**: User can play Tahun 2 interactive prompt lesson for Musytari (Sains: Campuran, Bahan & Sifat Fizikal / Scientific Property Comparison Prompts) across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-02**: User can play Tahun 2 interactive prompt lesson for Zuhal (Sejarah: Sekolah Saya & Lambang Kemegahan / Historical Fact Verification Prompts) across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-03**: User can play Tahun 2 interactive prompt lesson for Uranus (RBT: Reka Bentuk Fungsi & Penyelesaian Masalah / Functional Invention Prompts) across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-04**: User can play Tahun 2 interactive prompt lesson for Neptun (PSV: Corak, Rekaan & Harmoni Visual / Pattern & Texture Generation Prompts) across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-05**: All 8 new lessons are symmetrically authored in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) with zero silent fallbacks and strict compliance with `scripts/check-malay-vocab.js`.

### Planetary HUD & Navigation Integration
- [ ] **NAV-01**: Feature 2 (Tahun 2 geological landmark) across all 8 celestial bodies in `planetary-hud.tsx` is wired with active mission launch buttons leading directly to the newly authored lessons with `?origin=planets` tracking.
- [ ] **NAV-02**: New levels (6.2, 7.2, 8.2, 9.2, 10.2, 11.2, 12.2, 13.2) registered in `levels.ts`, `level-content.ts`, and `section-titles.ts`, expanding total application level count from 27 to 35 with accurate header counters.

### Quality, Verification & Performance
- [ ] **VERIF-01**: Unit and integration test suites cover speech engine, voice UI, and all 8 new lessons across all 7 stages with 100% test pass rate.
- [ ] **VERIF-02**: `npm run verify` certifies TypeScript (0 errors), ESLint (0 errors), vocabulary checks (scanned across all 35 MDX files), import closure across all modules, and 100% static production build export (`out/`).

## Future Requirements
- **FUTR-01**: Author Year 3 to Year 6 (Tahun 3–6) and Capstone Boss curriculum lessons for all 8 celestial subject worlds.
- **FUTR-02**: Interactive 3D planetary flybys and cosmic flight transition animations.
- **FUTR-03**: Pre-recorded studio voice character audio clips for Peromfu celebrations.

## Out of Scope
- Modifying existing Earth (1.1–5.4) foundational lessons.
- Real-time online multi-player or server-side user accounts.
- Paid cloud TTS APIs requiring secret keys (100% client-side Web Speech Synthesis).

## Traceability
- **VOICE-01**: Phase 30
- **VOICE-02**: Phase 30
- **VOICE-03**: Phase 30
- **CURR-IN-01**: Phase 31
- **CURR-IN-02**: Phase 31
- **CURR-IN-03**: Phase 31
- **CURR-IN-04**: Phase 31
- **CURR-OUT-01**: Phase 32
- **CURR-OUT-02**: Phase 32
- **CURR-OUT-03**: Phase 32
- **CURR-OUT-04**: Phase 32
- **CURR-OUT-05**: Phase 31, Phase 32
- **NAV-01**: Phase 33
- **NAV-02**: Phase 33
- **VERIF-01**: Phase 34
- **VERIF-02**: Phase 34
