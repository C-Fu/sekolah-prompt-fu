# Requirements: Milestone v1.8

**Milestone:** v1.8 — Complete KSSR Primary Curriculum (Tahun 4–6) & Celestial Cartography  
**Status:** Approved  
**Updated:** 2026-11-25

---

## Milestone v1.8 Requirements

### 1. Planetary Cartography & HUD Activation (CARTO)
- [ ] **CARTO-01**: Activate Features 4, 5, and 6 across all 8 celestial bodies in `src/lib/kids/planets.ts` with `hasMission: true` and authentic `missionSlug` references.
- [ ] **CARTO-02**: Enhance `src/components/kids/planets/planetary-hud.tsx` to render Tahun 4, 5, and 6 badges with authentic styling and direct mission launching.
- [ ] **CARTO-03**: Preserve bidirectional `?origin=planets&world=[slug]` navigation and trigger 3D Cosmic Warp Flight transitions on mission launches and returns.

### 2. KSSR Tahun 4 Curriculum (THN4)
- [ ] **THN4-01**: Author 4 interactive KSSR Year 4 prompt lessons (7 stages) in BM and EN for Inner Planets (Bulan: BM, Marikh: English, Zuhrah: Matematik, Utarid: Pendidikan Moral).
- [ ] **THN4-02**: Author 4 interactive KSSR Year 4 prompt lessons (7 stages) in BM and EN for Outer Planets (Musytari: Sains, Zuhal: Sejarah, Uranus: RBT, Neptun: PSV).
- [ ] **THN4-03**: Register all 8 Tahun 4 lessons in `levels.ts`, `level-content.ts`, and `section-titles.ts` (levels 6.4 to 13.4), scaling total registered levels from 43 to 51.

### 3. KSSR Tahun 5 Curriculum (THN5)
- [ ] **THN5-01**: Author 4 interactive KSSR Year 5 prompt lessons (7 stages) in BM and EN for Inner Planets (Bulan: BM, Marikh: English, Zuhrah: Matematik, Utarid: Pendidikan Moral).
- [ ] **THN5-02**: Author 4 interactive KSSR Year 5 prompt lessons (7 stages) in BM and EN for Outer Planets (Musytari: Sains, Zuhal: Sejarah, Uranus: RBT, Neptun: PSV).
- [ ] **THN5-03**: Register all 8 Tahun 5 lessons in `levels.ts`, `level-content.ts`, and `section-titles.ts` (levels 6.5 to 13.5), scaling total registered levels from 51 to 59.

### 4. KSSR Tahun 6 Curriculum (THN6)
- [ ] **THN6-01**: Author 4 interactive KSSR Year 6 prompt lessons (7 stages) in BM and EN for Inner Planets (Bulan: BM, Marikh: English, Zuhrah: Matematik, Utarid: Pendidikan Moral) emphasizing KBAT prompt evaluation.
- [ ] **THN6-02**: Author 4 interactive KSSR Year 6 prompt lessons (7 stages) in BM and EN for Outer Planets (Musytari: Sains, Zuhal: Sejarah, Uranus: RBT, Neptun: PSV) emphasizing KBAT prompt synthesis and debugging.
- [ ] **THN6-03**: Register all 8 Tahun 6 lessons in `levels.ts`, `level-content.ts`, and `section-titles.ts` (levels 6.6 to 13.6), scaling total registered levels from 59 to 67.

### 5. Static Export & Quality Verification (VERIF)
- [ ] **VERIF-01**: Verify module import closure (`npm run check:closure`) and zero Malay vocabulary violations (`npm run check:vocab`) across all 48 newly authored MDX files.
- [ ] **VERIF-02**: Verify 100% green unit and integration test suite and certify prerendered static release export across all 67 level routes via `scripts/verify-project.js`.

---

## Future Requirements (Deferred)
- **CAPSTONE-01**: Feature 7 Capstone Boss ("Cabaran Unggul") interactive challenge arenas on each celestial world.
- **USAB-01**: Structured usability testing sessions with Malaysian primary educators and students.
- **A11Y-01**: Dynamic in-app font size scale preference control.

## Out of Scope
- Backend player authentication or cloud database sync.
- Real-time LLM API execution with live network costs.
- Non-Solar System astronomical bodies.

---

## Traceability Matrix

| Requirement | Phase | Status |
|-------------|-------|--------|
| CARTO-01 | Phase 40 | Pending |
| CARTO-02 | Phase 40 | Pending |
| CARTO-03 | Phase 40 | Pending |
| THN4-01 | Phase 41 | Pending |
| THN4-02 | Phase 42 | Pending |
| THN4-03 | Phase 42 | Pending |
| THN5-01 | Phase 43 | Pending |
| THN5-02 | Phase 43 | Pending |
| THN5-03 | Phase 43 | Pending |
| THN6-01 | Phase 44 | Pending |
| THN6-02 | Phase 44 | Pending |
| THN6-03 | Phase 44 | Pending |
| VERIF-01 | Phase 45 | Pending |
| VERIF-02 | Phase 45 | Pending |
