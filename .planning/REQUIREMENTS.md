# Milestone v1.7 Requirements: Tahun 3 Curriculum Expansion & Cosmic Flight Transitions

## Overview
Expand Sekolah Prompt-Fu with KSSR Year 3 (Tahun 3) prompt-learning curricula across all 8 celestial worlds, integrated with a bidirectional 3D Three.js cosmic warp flight transition overlay and procedural Web Audio API sound effects.

## Requirements

### 3D Cosmic Warp Flight Engine & Procedural Audio
- [x] **WARP-01**: User experiences a bidirectional fullscreen Three.js cosmic warp flight transition overlay (`CosmicWarpOverlay`) featuring starfield acceleration, camera FOV expansion (dolly zoom 50° to 105°), destination planet color tinting, and arrival deceleration when launching missions from planetary cartography (`onLaunchMission`) and returning to orbit.
- [x] **WARP-02**: User hears real-time procedural Web Audio API sound effects (`src/lib/kids/sound.ts`) synthesizing warp charge, thruster rumble, and hyperdrive whoosh with 0 KB audio downloads, strictly ducking background music to 20% and canceling active speech synthesis.
- [x] **WARP-03**: User can immediately skip the warp animation at any time via a prominent visible "Langkau / Skip" button (minimum 44×44px hit target) or `Escape` key, and users with `prefers-reduced-motion` bypass 3D star streaks completely in favor of an instant crossfade.

### Inner Planets Tahun 3 KSSR Curriculum
- [x] **CURR-IN-01**: User can play Tahun 3 interactive prompt lesson for Bulan (BM: Imbuhan, Kata Hubung & Kembangan Cerita / Connecting Compound Prompt Directives) set in Eastern Maria across 7 canonical stages with rich widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `LevelComplete`).
- [x] **CURR-IN-02**: User can play Tahun 3 interactive prompt lesson for Marikh (English: Past Simple & Chronological Sequencing / Multi-Step Narrative Prompts) set in Syrtis Major Planum across 7 canonical stages with rich widgets.
- [ ] **CURR-IN-03**: User can play Tahun 3 interactive prompt lesson for Zuhrah (Matematik: Operasi Darab & Bajet Kewangan <RM10,000 / Budgetary Constraint Prompts) set in Aphrodite Terra across 7 canonical stages with rich widgets.
- [ ] **CURR-IN-04**: User can play Tahun 3 interactive prompt lesson for Utarid (Pendidikan Moral: Menghormati Warga Sekolah & Kerjasama Komuniti / Empathy & Social Roleplay Prompts) set in Beethoven Basin across 7 canonical stages with rich widgets.

### Outer Planets Tahun 3 KSSR Curriculum
- [ ] **CURR-OUT-01**: User can play Tahun 3 interactive prompt lesson for Musytari (Sains: Tabiat Pemakanan Haiwan & Struktur Gigi / Classification & Comparative Schema Prompts) set in North Temperate Belt across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-02**: User can play Tahun 3 interactive prompt lesson for Zuhal (Sejarah: Sejarah Kawasan Setempat & Tokoh Pemimpin / Historical Roleplay & Anti-anachronism Constraints) set in Encke Gap Horizon across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-03**: User can play Tahun 3 interactive prompt lesson for Uranus (RBT: Algoritma, Carta Alir & Litar Elektrik / Step-by-Step Logic & Debugging Prompts) set in Retrograde Cloud Belt across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-04**: User can play Tahun 3 interactive prompt lesson for Neptun (PSV: Media Campuran, Kolaj & Montaj / Multimodal Aesthetic Prompts & Critique) set in Scooter Cirrus Clouds across 7 canonical stages with rich widgets.
- [ ] **CURR-OUT-05**: All 8 new lessons are symmetrically authored in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) with zero silent fallbacks and strict compliance with `scripts/check-ms-vocabulary.js`.

### Planetary HUD & Level Routing
- [x] **NAV-01**: Feature 3 (Tahun 3 geological landmark) across all 8 celestial bodies in `planetary-hud.tsx` is wired with active mission launch buttons, destination-tinted flight triggers, and "Tahun 3 / Year 3" visual badges.
- [x] **NAV-02**: New levels (6.3, 7.3, 8.3, 9.3, 10.3, 11.3, 12.3, 13.3) registered in `levels.ts`, `level-content.ts`, and `section-titles.ts`, expanding total application level count from 35 to 43 with bidirectional origin tracking (`?origin=planets&world=[slug]`).

### Quality, Verification & Performance
- [x] **VERIF-01**: Unit and integration test suites cover cosmic warp engine, procedural sound synthesis, HUD routing, and all 8 new lessons across all 7 stages with 100% test pass rate (~550+ tests).
- [x] **VERIF-02**: `npm run verify` certifies TypeScript (0 errors), ESLint (0 errors), vocabulary checks (scanned across all 43 MDX files), import closure across all modules, and 100% static production build export (`out/`).

## Future Requirements
- **FUTR-01**: Author Year 4 to Year 6 (Tahun 4–6) curriculum lessons for all 8 celestial subject worlds.
- **FUTR-02**: Feature 7 Capstone Boss ("Cabaran Unggul") interactive challenge arenas on all worlds.
- **FUTR-03**: Planetary Cadet Passport & Trophy Room displaying earned badges.

## Out of Scope
- Pre-rendered MP4/WebM video cutscenes (strictly code-driven Three.js overlay).
- Static MP3/WAV audio files for sound effects (strictly native Web Audio API synthesis).
- Real-time online multi-player or server-side user accounts.
- Paid cloud TTS/LLM APIs requiring secret keys.

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| WARP-01 | Phase 35 | Complete |
| WARP-02 | Phase 35 | Complete |
| WARP-03 | Phase 35 | Complete |
| CURR-IN-01 | Phase 36 | Complete |
| CURR-IN-02 | Phase 36 | Complete |
| CURR-IN-03 | Phase 36 | Pending |
| CURR-IN-04 | Phase 36 | Pending |
| CURR-OUT-01 | Phase 37 | Pending |
| CURR-OUT-02 | Phase 37 | Pending |
| CURR-OUT-03 | Phase 37 | Pending |
| CURR-OUT-04 | Phase 37 | Pending |
| CURR-OUT-05 | Phase 36, Phase 37 | Pending |
| NAV-01 | Phase 38 | Complete |
| NAV-02 | Phase 38 | Complete |
| VERIF-01 | Phase 39 | Complete |
| VERIF-02 | Phase 39 | Complete |
