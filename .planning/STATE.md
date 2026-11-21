---
gsd_state_version: "1.0"
milestone: v1.6
milestone_name: Tahun 2 Curriculum Expansion & Bilingual Voiceover Narration
current_phase: 32
current_phase_name: Outer Planets Tahun 2 KSSR Curriculum Authoring
current_plan: 2
status: in_progress
stopped_at: Completed 32-02-PLAN.md
last_updated: "2026-11-21T03:47:12.661Z"
last_activity: 2026-11-21
last_activity_desc: Completed 32-01 (Musytari and Zuhal Tahun 2 lessons across 7 canonical stages)
state_head: 67770119ced4222fcecf1d957684e07a16777bd9
progress:
  total_phases: 5
  completed_phases: 2
  total_plans: 6
  completed_plans: 6
  percent: 40
---

# Project State

## Project Reference

See: `.planning/PROJECT.md` (updated 2026-11-20)

**Core value:** A lightweight, standalone, gamified kids app for learning prompt engineering — pure client-side, 100% static (GitHub Pages), with full Bahasa Melayu support and KSSR/KBAT alignment.  
**Current status:** Milestone v1.5 is 100% complete, verified, and certified for release!

## Performance Metrics

**Milestone v1.5 Summary:**
- Phase 24: Outer Planets Subject Architecture & Telemetry (Completed - 2/2 plans)
- Phase 25: Geological Cartography & Provincial Provinces (Completed - 2/2 plans)
- Phase 26: Jupiter (Sains) & Saturn (Sejarah) Year 1 Curriculum (Completed - 2/2 plans)
- Phase 27: Uranus (RBT) & Neptune (PSV) Year 1 Curriculum (Completed - 2/2 plans)
- Phase 28: Atmospheric Theming, Navigation & Routing Integration (Completed - 3/3 plans)
- Phase 29: Milestone Verification & Static Release Certification (Completed - 1/1 plan)

**Per-Plan Metrics:**

| Plan | Duration | Tasks | Files |
|------|----------|-------|-------|
| Phase 24 P01 | 3m | 2 tasks | 3 files |
| Phase 24 P02 | 7m | 2 tasks | 7 files |
| Phase 25 P01 | 4m | 2 tasks | 1 file |
| Phase 25 P02 | 3m | 2 tasks | 2 files |
| Phase 26 P01 | 5m | 2 tasks | 3 files |
| Phase 26 P02 | 4m | 2 tasks | 3 files |
| Phase 27 P01 | 3m | 2 tasks | 3 files |
| Phase 27 P02 | 4m | 2 tasks | 3 files |
| Phase 28 P01 | 3m | 2 tasks | 2 files |
| Phase 28 P02 | 5m | 3 tasks | 7 files |
| Phase 28 P03 | 8m | 2 tasks | 4 files |
| Phase 29 P01 | 4m | 2 tasks | 1 file |
| Phase 30 P01 | 15m | 2 tasks | 6 files |
| Phase 30 P02 | 15m | 3 tasks | 10 files |
| Phase 31 P01 | 4m | 2 tasks | 5 files |
| Phase 31 P02 | 5m | 3 tasks | 5 files |
| Phase 32 P01 | 6m | 2 tasks | 5 files |
| Phase 32 P02 | 6m | 2 tasks | 5 files |

## Deferred Items

| Category | Item | Status | Deferred At | Milestone |
|----------|------|--------|-------------|-----------|
| Usability research | CLAR-04 child/educator sessions, subject to access and consent | Deferred | v1.3 scope | v1.3 |
| Accessibility | A11Y-05 in-app text-size control unless testing establishes need | Deferred | v1.3 scope | v1.3 |
| Curriculum expansion | Tahun 2–6 lessons for all 8 celestial worlds | Deferred | v1.5 scope | v1.5 |

## Session Continuity

**Resume file:** None

Last session: 2026-11-21T03:47:12.324Z
Stopped at: Completed 32-02-PLAN.md
Next action: Proceed to Phase 32 Plan 02 (Uranus RBT and Neptun PSV Tahun 2 lessons).

## Current Position

Phase: 32 — Outer Planets Tahun 2 KSSR Curriculum Authoring
Current Plan: 2
Total Plans in Phase: 2
Status: In progress (Plan 1 completed, ready for Plan 2)
Last activity: 2026-11-21 — Completed 32-01 (Musytari and Zuhal Tahun 2 lessons)


## Decisions

- [Phase 24]: Migrated outer planets to canonical KSSR subjects with backward-compatible normalization.
- [Phase 25]: Populated 28 authentic geological/atmospheric features across Jupiter, Saturn, Uranus, and Neptune (total 63 features).
- [Phase 26]: Authored 10-1-sains-benda-hidup and 11-1-sejarah-garis-masa in BM and EN.
- [Phase 27]: Authored 12-1-rbt-bentuk-asas and 13-1-psv-warna-imaginasi in BM and EN.
- [Phase 28]: Integrated bespoke atmospheres in PlanetBackground for Jupiter, Saturn, Uranus, Neptune.
- [Phase 28]: Registered levels 10.1, 11.1, 12.1, 13.1, scaling app levels from 23 to 27.
- [Phase 28]: Wired HUD Feature 1 mission launching to new pilot lessons with ?origin=planets query param.
- [Phase 29]: Certified 100% static production release across 27 levels with zero TypeScript diagnostics, full closure, and Malay vocabulary guard clean pass.
- [Phase 30]: D-01: Enforce strict ms-MY/ms voice discovery for Malay locale, refusing id-ID or en fallback and activating isVisualOnly: true for silent reading highlight.
- [Phase 30]: D-02 / D-03: Calibrate default acoustic parameters to pitch 1.15 and rate 0.88 for kid-friendly pacing.
- [Phase 30]: D-07: Retain active SpeechSynthesisUtterance instances in a module-level Set to prevent premature Chromium GC cuts.
- [Phase 30]: D-09: Store global voice preference under localStorage key kids-voice-enabled defaulting to true with safe boolean parsing.
- [Phase 30]: D-10: Coordinate 20% background music volume ducking during speech via SpeechProvider and MusicProvider without mutating persisted volume in localStorage.
- [Phase 30]: D-04 / D-06: Provide accessible speaker buttons with localized action names across Peromfu speech bubbles, story panels, and stage headers.
- [Phase 30]: D-05: Render an animated pulsating sound-wave aura around Peromfu avatar during active narration.
- [Phase 30]: D-07 / D-08: Halt active speech immediately upon section navigation or component unmount to prevent audio collision.
- [Phase 30]: D-09: Embed pixel-art VoiceButton into KidsHeader desktop navbar and mobile dropdown menu.
- [Phase 31]: Ground Bulan Tahun 2 BM lesson in The Imbrium Basin and Montes Apenninus focusing on Kata Adjektif and Kembangan Ayat
- [Phase 31]: Ground Marikh Tahun 2 English lesson in Valles Marineris focusing on Daily Routines and Chronological Connectors
- [Phase 31]: Ground Zuhrah Tahun 2 Matematik lesson in Atalanta Planitia focusing on Darab Asas, Bahagi Perkongsian Sama Rata, and Ringgit Malaysia up to RM100 with mathematical constraint prompting
- [Phase 31]: Ground Utarid Tahun 2 Pendidikan Moral lesson in Rembrandt Basin focusing on Keharmonian Keluarga, Tanggungjawab Diri, and Menghormati Warga Emas with empathetic persona and polite constraints
- [Phase 31]: Maintain clean dialogue in Panel components for smooth Web Speech synthesis
- [Phase 32]: Ground Musytari Tahun 2 Sains lesson in Oval BA (Red Spot Jr.) focusing on Pemerhatian Deria, Tumbesaran Fizikal, and Multi-Attribute Comparative Prompting
- [Phase 32]: Ground Zuhal Tahun 2 Sejarah lesson in Cassini Division focusing on Sejarah Sekolah, Warisan Komuniti, Archival Evidence, and Then vs Now Comparative Prompting
- [Phase 32]: Maintain clean spoken dialogue strings in Panel components for smooth Web Speech synthesis
- [Phase 32]: Ground Uranus Tahun 2 RBT lesson in Northern Bright Cap focusing on Alatan Tangan, Kaedah Cantuman, and Assembly Constraint Prompting
- [Phase 32]: Ground Neptun Tahun 2 PSV lesson in Small Dark Spot (Wizard's Eye) focusing on Warna Sekunder, Jalinan Sentuh & Tampak, and Visual Descriptive Prompting
