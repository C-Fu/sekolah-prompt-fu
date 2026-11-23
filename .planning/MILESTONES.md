# Milestones

## v1.7 v1.7 (Shipped: 2026-11-24)

**Phases completed:** 5 phases, 9 plans, 0 tasks

**Key accomplishments:**
- (none recorded)

---

## v1.6 Tahun 2 Curriculum Expansion & Bilingual Voiceover Narration (Shipped: 2026-11-22)

**Phases completed:** 5 phases (Phases 30–34), 9 plans, 18 tasks  
**Code Changes:** 159 files changed, 10,523 insertions(+), 6,629 deletions(-)

**Key accomplishments:**
- **Web Speech Audio Engine & Narration UI:** Client-side speech synthesis service calibrated for young readers (pitch 1.15, rate 0.88), prioritizing Bahasa Melayu (`ms-MY`, `ms`) voice discovery with silent visual fallback, module-level GC retention Set, 20% background music volume ducking, pulsating speaking aura on Peromfu avatar, and global `KidsHeader` voice narration toggle persisted in `localStorage`.
- **Inner Planets Tahun 2 KSSR Curricula:** Authored 4 complete 7-stage interactive lessons in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) for Bulan (BM: Kata Adjektif & Kembangan Ayat), Marikh (English: Daily Routines & Chronological Connectors), Zuhrah (Matematik: Darab, Bahagi & RM100), and Utarid (Pendidikan Moral: Keharmonian Keluarga & Warga Emas) with interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `LevelComplete`).
- **Outer Planets Tahun 2 KSSR Curricula:** Authored 4 complete 7-stage interactive lessons in both BM and EN for Musytari (Sains: Pemerhatian Deria & Tumbesaran), Zuhal (Sejarah: Sejarah Sekolah & Komuniti), Uranus (RBT: Alatan Tangan & Cantuman), and Neptun (PSV: Warna Sekunder & Jalinan) with 100% clean spoken dialogue strings and 0 Malay vocabulary violations.
- **Planetary HUD Feature 2 Wiring & Level Routing:** Activated Feature 2 across all 8 celestial bodies in `planetary-hud.tsx` with "Tahun 2 / Year 2" visual badges and active mission launching, registered 8 new levels (6.2–13.2) expanding application from 27 to 35 total levels, and implemented bidirectional `?origin=planets&world=[slug]` query preservation.
- **Milestone Verification & Static Release Certification:** 36 test files and 494/494 unit/integration tests passing (100% green). Prerendered 100% static export across 43 pages and all 35 static level routes (`out/level/[slug]/index.html`), certified by `verify-project.js`.

---

## v1.5 Outer Planets Curriculum Expansion (KSSR Sains, Sejarah, RBT, PSV) (Shipped: 2026-11-20)

**Phases completed:** 6 phases (Phases 24–29), 12 plans, 25 tasks  
**Code Changes:** 53 files changed, 7,532 insertions(+), 95 deletions(-)

**Key accomplishments:**
- **Outer Planets Subject Architecture:** Canonical mapping of outer solar system worlds to KSSR subjects: Jupiter = Sains (Science), Saturn = Sejarah (History), Uranus = Reka Bentuk & Teknologi (RBT), and Neptune = Pendidikan Seni Visual (PSV), with backward-compatible normalization.
- **Geological & Atmospheric Cartography:** Populated 28 authentic geological/atmospheric features across Jupiter, Saturn, Uranus, and Neptune (total 63 features across the solar system) with spherical coordinates and depth/elevation profiles; Features 1–6 mapped to KSSR Standards 1–6, and Feature 7 designated as Capstone Boss with distinctive gold badge styling.
- **Year 1 Interactive Curriculum Authoring:** Authored 4 complete Year 1 (Tahun 1) interactive pilot lessons across 7 canonical stages with rich prompt widgets (`WordPredictor`, `PromptVsMistake`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `LevelComplete`) in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) with zero English residual in Malay files.
- **Atmospheric Theming & Dynamic Backgrounds:** Bespoke atmospheric sky, dust, clouds, and storms in `PlanetBackground` for Jupiter (Great Red Spot haze), Saturn (Golden Ring haze), Uranus (Cyan Procedural Mist), and Neptune (Deep Azure Winds).
- **Curriculum Routing & Mission Activation:** Telemetry HUD mission launch buttons wired directly to newly authored levels (10.1, 11.1, 12.1, 13.1), expanding application curriculum from 23 to 27 total levels.
- **Milestone Release Certification:** 32 test files and 393/393 unit/integration tests passing. Prerendered 100% static export across all 35 routes and 27 static level routes (`out/planets/index.html`).

---

## v1.4 Planetary Assets, Data, Solar System Explorer Expansion & Allo Typography (Shipped: 2026-11-17)

**Phases completed:** 6 phases (Phases 18–23), 6 plans, 16 tasks  
**Code Changes:** 141 files changed, 1,340 insertions(+), 87 deletions(-)

**Key accomplishments:**
- **High-Resolution Equirectangular Texture Pipeline:** Integrated high-fidelity planetary surface textures from `how-big-is-big` (Mercury, Venus surface, Mars, Jupiter, Saturn, Neptune) with CC BY 4.0 Solar System Scope attribution in `ATTRIBUTION.md`. Managed texture resolutions and compression via ffmpeg to strictly honor the < 800 KB total texture budget. Procedural atmosphere shader for Uranus.
- **Planetary Schema & Astronomical Telemetry:** Augmented `Planet` interface with physical radii in km, distances from Sun in AU/km, and scientific telemetry. Registered all 9 Solar System bodies while preserving 100% of the 35 authentic geological features across the 5 core KSSR curriculum planets. Added human-reviewed bilingual observation facts.
- **3D Solar System & Planetary Cartography:** Upgraded Three.js scenes to render Mercury, Venus, Earth-Moon, Mars, Jupiter, Saturn, Uranus, and Neptune with accurate relative orbits. Modeled realistic, lightweight 26.7°-inclined ring geometry for Saturn in both Solar System overview and Cartography modes.
- **Telemetry HUD & Future Curriculum Placeholders:** Enhanced `PlanetaryHud` with telemetry metrics and primary observation facts. Outer planets display an educational "Akan Datang / Coming Soon" badge indicating future subject curriculum releases.
- **Universal Allo Typography Integration:** Self-hosted Josh Puckett's `allo-font` variable webfonts in `public/fonts/allo/` and integrated them universally across all layout, headings, buttons, HUD, widgets, and MDX prose. Tuned friendly roundness (`ROND: 50`) and optical sizing for a playful, cheerful, cheeky yet mature look for kids and adult educators. Completely removed external Google Fonts for 100% offline static compatibility.
- **Milestone Release Certification:** 32 test files and 354/354 unit/integration tests green. Zero TypeScript and ESLint errors. Clean Malay vocabulary guard on 23 MDX files. Module closure verified across 412 modules. Prerendered 100% static export across all 31 routes (`out/planets/index.html`).

---

## v1.3 Kid-Friendly UX, Game Feel & Visual Polish (Shipped: 2026-11-17)

**Phases completed:** 4 phases (Phases 14–17), 23 plans, 42 tasks  
**Code Changes:** 173 files changed, 15,150 insertions(+), 1,456 deletions(-)

**Key accomplishments:**
- **Journey Clarity & Shared Bilingual Language:** Universal `KidsHeader` providing unambiguous home navigation, language switching, and audio controls across all game modes (Story, Coding, Scratchpad); equal destination choice on Title screen with two-step welcome flow and explicit route labels; contextual section titles and ordinal progress indicators across all 23 lessons with zero silent locale fallback; bidirectional origin tracking returning cadets back to their originating hub (Earth Map vs. Planetary Explorer).
- **Mobile-First Responsive Accessibility:** Guaranteed full operability from narrow 320px mobile viewports up to desktop without horizontal overflow or clipped controls; touch targets strictly conforming to WCAG 2.5.5 minimums (≥ 44×44px); distinct high-contrast two-tone focus outline (3px white, 3px dark ring) providing unambiguous keyboard focus indicators; full keyboard navigation and screen-reader `role="status"` live announcements across all activity types.
- **Proportional, Reduced-Motion-Safe Game Feel:** Tactile micro-press feedback, responsive drop animations, and starburst effects on progress changes; full OS and browser `prefers-reduced-motion: reduce` compliance using the unified `useReducedMotion` hook and CSS fallbacks; non-blocking celebratory victory sequence with multi-cue sensory feedback (visual badges, sound cues, text alternatives).
- **Visual Consistency & Release Certification:** Harmonized typography scale, pixel-art border styling, and planet palette tokens across all 5 celestial worlds; clean `npm run verify` pass: TypeScript zero errors, ESLint zero errors, import closure verified across 406 modules, Malay vocabulary verified across 23 lessons, and 100% static export inspection across all 31 routes.

---

## v1.2 3D Planetary Hub, Subject Cartography & Rocket Return (Shipped: 2026-11-09)

**Phases completed:** 5 phases (Phases 09–13), 11 plans, 23 tasks  
**Code Changes:** 122 files changed, 14,050 insertions(+), 974 deletions(-)

**Key accomplishments:**
- **Planetary Cartographic Alignment:** Symmetrically mapped 5 celestial worlds to core subjects (Earth = Prompting Academy, Moon = BM, Mars = English, Venus = Matematik, Mercury = Moral) and established 35 authentic geological features (Tahun 1–6 + Capstone Boss "Cabaran Unggul") with spherical coordinate math (`latLonToVector3`).
- **3D Solar System & Planetary Explorer (Three.js):** Integrated SSR-safe Three.js canvas, bundled 7 equirectangular NASA textures (< 750 KB total) with CC-BY-4.0 attribution, interactive solar system view with OrbitControls drag disambiguation, deep planet cartography with pulsing beacon pins, and glassmorphic telemetry HUD.
- **Game Flow & Grand Rocket Launch:** Implemented Title Screen dual entry paths (`/map` vs `/planets`), retro pixel rocket sprite, and full-screen 3.. 2.. 1.. BLAST OFF! countdown animation triggered on Earth graduation (`5-4-graduation-day`) transitioning cadets to `/planets`.
- **Dynamic Celestial Theming:** Reactive `PlanetBackground` component adapting ambient sky, dust, clouds, and stars per planet, with accent-tinted lesson navigation borders.
- **7-Stage Interactive Subject Curriculum:** Authored all 4 primary subject lessons across at least 7 structured `<Section>` stages with rich interactive widgets (`WordPredictor`, `DragDropPrompt`, `MagicWords`, `PromptDoctor`, `StepByStep`) and `<LevelComplete>` celebration.
- **NFR-2 Quality & Route Certification:** Added explicit inspection for `out/planets/index.html` to `scripts/verify-project.js`, eliminated all ESLint errors (0 errors), passed Malay vocabulary guard on 23 MDX files, verified 406 modules in import closure, and certified 245/245 tests green with 100% static export.

---

## v1.1 Rebrand, Tech Debt, & KSSR Tahun 1 Integration (Shipped: 2026-11-07)

**Phases completed:** 4 phases (Phases 5-8), 8 plans, 16 tasks

**Key accomplishments:**
- Replaced legacy `prompts.chat` Open Graph social preview (`public/og.png`, `src/app/opengraph-image.png`, `src/app/twitter-image.png`) with a high-resolution custom Sekolah Prompt-Fu banner featuring Peromfu the robot, pixel styling, and dual-language tags.
- Repaired `scripts/check-kids-import-closure.js` to target promoted root routes and wired closure check and vocabulary check (`npm run check:closure`, `npm run check:vocab`) directly into `package.json` scripts and GitHub Actions CI.
- Consolidated supported locales into a canonical single source of truth in `src/lib/i18n/config.ts`, eliminating list drift across config and settings modal, and purged dead code/assets.
- Added a kid-friendly dual toggle button `[ BM | EN ]` directly on `KidsHeader` (both desktop and mobile dropdown views) for 1-click language switching.
- Established the Malaysian KSSR Semakan & KBAT prompt-learning framework, mapping primary subjects to celestial planets (Moon=BM, Earth=Sains, Mars=Matematik, Venus=English, Mercury=Moral) and 30 geological regions to Standards 1-6.
- Authored and wired 5 pilot interactive prompt-learning levels in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) covering BM, Sains, Matematik, English, and Pendidikan Moral, verified with zero silent English fallback and full static export certification across all 24 routes.

---

## v1.0 Kids Prompting Game Standalone & GitHub Pages (Shipped: 2026-11-07)

**Phases completed:** 5 phases, 27 plans, 51 tasks

**Key accomplishments:**
- Kids entry now renders through an auth-free, request-independent root shell.
- Pruned npm manifest/lockfile to a kids-only surface (1492 -> 826 packages), deleted community prompt datasets.
- Removed non-kids book MDX corpus and editor data (565 files, ~215k lines).
- Kids game promoted to application root (/, /map, /level/[slug]), music bundled locally, and 100% static export built for GitHub Pages.
- Full Bahasa Melayu localization across all 19 original interactive MDX levels.
- Committed Node-stdlib `scripts/verify-project.js` that certifies TypeScript, Vitest, and inspects `out/`.
