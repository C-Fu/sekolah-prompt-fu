# Architecture Patterns & Integration: KSSR Primary Curriculum (Tahun 4–6) & Celestial Cartography

**Domain:** Gamified KSSR Primary Education Web App (Next.js 16 Static Export + Three.js 3D Cartography)  
**Researched:** 2026-11-25  
**Scope:** Scaling 8 celestial subject worlds with 24 new lessons (Tahun 4, 5, 6), Feature 4–6 planetary HUD activation, static registries, and data flow architecture.

---

## Executive Architectural Summary

Sekolah Prompt-Fu operates as a **100% static, client-side, zero-database application** (`output: 'export'`) hosted on GitHub Pages. The curriculum scales along two orthogonal dimensions:
1. **Vertical Celestial Bodies (Worlds 6–13):** 8 primary school subjects (Bulan/BM, Marikh/English, Zuhrah/Matematik, Utarid/Moral, Musytari/Sains, Zuhal/Sejarah, Uranus/RBT, Neptun/PSV).
2. **Horizontal Academic Years (Tahun 1–6):** 6 progressive primary education levels plus Feature 7 Capstone Boss ("Cabaran Unggul").

Expanding the curriculum to Tahun 4, 5, and 6 introduces **24 new lesson units** (8 subjects × 3 years), scaling the lesson registry from **43 lessons** (19 Earth + 24 Tahun 1–3) to **67 total lessons** (each authored symmetrically in Bahasa Melayu and English, totaling 48 new MDX files).

This architectural blueprint outlines how the 24 new lessons integrate into existing subsystems without regressions, documents the data flow, specifies all modified and new files, and establishes an optimal phase-by-phase build order.

---

## 1. System Structure & Component Boundaries

```
                             ┌───────────────────────────────────────┐
                             │       User Navigates /planets         │
                             └──────────────────┬────────────────────┘
                                                │
                                                ▼
                             ┌───────────────────────────────────────┐
                             │    PlanetaryExplorer Orchestrator     │
                             │ (Solar System Orbit ↔ Cartography)    │
                             └──────────┬─────────────────┬──────────┘
                                        │                 │
                Raycasts Mesh Pin       │                 │ Clicks Province Sidebar Button
                                        ▼                 ▼
                             ┌───────────────────────────────────────┐
                             │    Three.js Cartography Scene         │
                             │       & Planetary HUD                 │
                             │  (Features 1–3 Active, 4–6 TO BE ADDED)│
                             └──────────────────┬────────────────────┘
                                                │
                                                │ User clicks "Launch Mission 🚀"
                                                ▼
                             ┌───────────────────────────────────────┐
                             │    Cosmic Warp Transition Engine      │
                             │  (Three.js Starfield + Web Audio SFX) │
                             └──────────────────┬────────────────────┘
                                                │ router.push(`/level/${slug}?origin=planets&world=${planetId}`)
                                                ▼
                             ┌───────────────────────────────────────┐
                             │        /level/[slug] Page             │
                             └──────────────────┬────────────────────┘
                                                │
                       ┌────────────────────────┴────────────────────────┐
                       ▼                                                 ▼
        ┌─────────────────────────────┐                   ┌─────────────────────────────┐
        │     Client MDX Loader       │                   │    Lesson Layout & Engine   │
        │ (`src/lib/kids/level-       │                   │  - Section Title Registry   │
        │   content.ts` via dynamic   │                   │  - Audio & Speech Synthesis │
        │   static imports)           │                   │  - LocalStorage Progress    │
        └─────────────────────────────┘                   └─────────────────────────────┘
```

### Component Boundaries & Responsibilities

| Component / Subsystem | Path / Location | Responsibility | Communicates With |
|-----------------------|-----------------|----------------|-------------------|
| **Planetary Schema & Geo Features** | `src/lib/kids/planets.ts` | Defines the 8 subject worlds and their 7 geological features each. Controls `hasMission`, `missionSlug`, coordinates, badges, and colors. | `planetary-hud.tsx`, `planetary-explorer.tsx`, `planet-cartography-scene.ts` |
| **Static Level Registry** | `src/lib/kids/levels.ts` | Canonical list of worlds (1–13) and registered level objects (`slug`, `titleKey`, `concepts`, `world`, `levelNumber`). Derived by verification scripts and static build generator. | `app/level/[slug]/page.tsx`, `scripts/verify-project.js`, `progress.ts` |
| **MDX Dynamic Content Loader** | `src/lib/kids/level-content.ts` | Statically analyzable client module with discrete lazy `import()` mappings for every `(locale, slug)` pair. Safeguards boundary with zero silent fallbacks. | `app/level/[slug]/page.tsx`, MDX compiler |
| **Section Title Registry** | `src/lib/kids/section-titles.ts` | Explicit, ordered BM and EN titles for each of the 7 stages/sections within MDX lessons. Powers stage indicators and voiceover narration. | `level-content-view.tsx`, `speech.ts`, stage breadcrumbs |
| **Planetary HUD & Mission Launcher** | `src/components/kids/planets/planetary-hud.tsx` | Glassmorphic overlay displaying telemetry, year badges (Tahun 1–6), coordinates, and Launch Mission CTA. | `planetary-explorer.tsx`, `planets.ts`, `next-intl` |
| **Lesson Origin & Return Navigation** | `src/lib/kids/lesson-origin.ts` | Preserves query parameters (`?origin=planets&world=...`) so lesson completion returns child to the exact celestial body. | `planetary-explorer.tsx`, `level-nav.tsx`, `level-complete.tsx` |

---

## 2. Integration Points: Existing Subsystems vs. 24 New Lessons

### A. Level Naming & Slug Convention
All new lessons follow the established canonical slug format:
```
{worldNumber}-{yearNumber}-{subjectKey}-{pedagogicalTopic}
```
Where:
- `worldNumber`: 6 (Bulan/BM), 7 (Marikh/English), 8 (Zuhrah/Matematik), 9 (Utarid/Moral), 10 (Musytari/Sains), 11 (Zuhal/Sejarah), 12 (Uranus/RBT), 13 (Neptun/PSV).
- `yearNumber`: 4 (Tahun 4), 5 (Tahun 5), 6 (Tahun 6).

| World | Celestial Body | Subject | Tahun 4 Slug (`*.4`) | Tahun 5 Slug (`*.5`) | Tahun 6 Slug (`*.6`) |
|-------|----------------|---------|----------------------|----------------------|----------------------|
| **World 6** | Bulan (Moon) | Bahasa Melayu | `6-4-bm-tatabahasa-peribahasa-kreatif` | `6-5-bm-wacana-penulisan-deskriptif` | `6-6-bm-kbat-ulasan-kritis` |
| **World 7** | Marikh (Mars) | English | `7-4-english-complex-narratives` | `7-5-english-opinion-persuasion` | `7-6-english-kbat-synthesis-debate` |
| **World 8** | Zuhrah (Venus) | Matematik | `8-4-matematik-perpuluhan-peratus` | `8-5-matematik-kordinat-nisbah` | `8-6-matematik-kbat-pengurusan-data` |
| **World 9** | Utarid (Mercury) | Pendidikan Moral | `9-4-moral-keberanian-kejujuran` | `9-5-moral-menghormati-hak-individu` | `9-6-moral-kbat-etika-global` |
| **World 10** | Musytari (Jupiter) | Sains | `10-4-sains-sifat-cahaya-tenaga` | `10-5-sains-elektronik-kitaran-air` | `10-6-sains-kbat-daya-mikroorganisma` |
| **World 11** | Zuhal (Saturn) | Sejarah | `11-4-sejarah-zaman-air-batu` | `11-5-sejarah-kedaulatan-negeri` | `11-6-sejarah-kbat-kemakmuran-negara` |
| **World 12** | Uranus | RBT | `12-4-rbt-reka-bentuk-pengaturcaraan` | `12-5-rbt-tenaga-boleh-baharu` | `12-6-rbt-kbat-projek-mekatronik` |
| **World 13** | Neptun | PSV | `13-4-psv-seni-catan-imbangan` | `13-5-psv-rekaan-grafik-arca` | `13-6-psv-kbat-apresiasi-seni-kreatif` |

---

### B. Registry Scaling Architecture

#### 1. `src/lib/kids/planets.ts`
Currently, Features 1, 2, and 3 have `hasMission: true` with defined `missionSlug` entries. Features 4, 5, and 6 have `hasMission: false` without `missionSlug`.
- **Change Required:**
  - For all 8 celestial bodies (Moon, Mars, Venus, Mercury, Jupiter, Saturn, Uranus, Neptune), flip:
    - Feature 4 (`featureNumber: 4`, `year: 4`): Set `hasMission: true`, attach corresponding `missionSlug: "<world>-4-..."`.
    - Feature 5 (`featureNumber: 5`, `year: 5`): Set `hasMission: true`, attach corresponding `missionSlug: "<world>-5-..."`.
    - Feature 6 (`featureNumber: 6`, `year: 6`): Set `hasMission: true`, attach corresponding `missionSlug: "<world>-6-..."`.
  - Feature 7 remains `hasMission: false` (reserved for Capstone Boss / Cabaran Unggul).

#### 2. `src/lib/kids/levels.ts`
Worlds 6 through 13 currently contain 3 level entries each (`levelNumber: 1`, `2`, `3`).
- **Change Required:**
  - Append 3 new level objects to each of Worlds 6 through 13 (`levelNumber: 4`, `5`, `6`).
  - Total level count escalates from **43** to **67** (19 Earth + 48 Planetary).
  - Update `getAllLevels()` return set automatically.

#### 3. `src/lib/kids/level-content.ts`
- **Change Required:**
  - Define 48 new discrete lazy import declarations for each locale (`L_en__6_4_...`, `L_ms__6_4_...`).
  - Wire all 48 new keys into both `loaders.en` and `loaders.ms` tables.
  - Zero modifications to the resolution algorithm: strict module check, English fallback only if requested non-default locale is missing, throwing if English fallback is absent.

#### 4. `src/lib/kids/section-titles.ts`
- **Change Required:**
  - Add 24 new dictionary entries under `ALL_LESSON_SECTION_TITLES`.
  - Each entry provides 7 exact strings for `en` and 7 exact strings for `ms` matching the 7 `<Section>` headers within the lesson MDX.

---

### C. Planetary HUD & Navigation Activation

#### 1. Planetary HUD Badge Display (`src/components/kids/planets/planetary-hud.tsx`)
Currently, `planetary-hud.tsx` contains styling conditions for years 2 and 3:
```tsx
activeFeature.isFinalBoss
  ? 'bg-amber-500/25 text-amber-300 border border-amber-500/40 font-bold'
  : activeFeature.year === 3
  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
  : activeFeature.year === 2
  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40 font-bold'
  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
```
And on the Mission Launch button:
```tsx
{activeFeature.year === 2 && (...)}
{activeFeature.year === 3 && (...)}
```
- **Changes Required:**
  - Generalize or extend year badge colors for Tahun 4, 5, 6:
    - **Tahun 4:** Indigo/Blue theme (`bg-blue-500/20 text-blue-300 border-blue-400/40`)
    - **Tahun 5:** Purple/Violet theme (`bg-purple-500/20 text-purple-300 border-purple-400/40`)
    - **Tahun 6:** Rose/Crimson theme (`bg-rose-500/20 text-rose-300 border-rose-400/40`)
  - Update `messages/en.json` and `messages/ms.json` if additional year label formatting is required (existing `t('yearBadge', { year: activeFeature.year })` dynamically supports `{year}`).
  - Add Launch Mission button sub-badges for Tahun 4, 5, 6 with matching test IDs (`year-4-badge`, `year-5-badge`, `year-6-badge`).

#### 2. Mission Launching & Cosmic Warp Transition
In `planetary-explorer.tsx`, mission launching calls:
```ts
const destRoute = resolveMissionRoute(activePlanet.id, feature);
const targetUrl = attachOriginToRoute(destRoute, 'planets', activePlanet.id);
```
Since `resolveMissionRoute` in `planets.ts` first checks:
```ts
if (feature?.missionSlug) {
  return `/level/${feature.missionSlug}`;
}
```
Setting `missionSlug` on Features 4, 5, and 6 instantly enables dynamic mission routing and warp launching without changing the core explorer routing mechanism.

---

### D. Quality Gates & Certification Scaling

| Gate / Verification Script | Behavior with 67 Lessons | Action Required |
|----------------------------|--------------------------|-----------------|
| `scripts/verify-project.js` | Dynamically derives slugs from `src/lib/kids/levels.ts`. Checks `out/level/${slug}/index.html` for all derived slugs. | Automatically verifies all 67 routes upon `npm run build`. |
| `scripts/check-kids-import-closure.js` | Scans root imports and ensures all referenced lesson components and assets are closed. | Must verify all 48 new MDX files do not import unapproved external libraries. |
| `scripts/check-ms-vocabulary.js` | Strict Malay vocabulary check across all `src/content/kids/ms/*.mdx` files against glossary terms. | All 24 new Malay MDX lessons must comply with the approved KSSR terminology. |
| `npm run test` (Vitest) | Runs unit tests across HUD, planets schema, and level registries. | Add tests for Feature 4–6 activation and year 4–6 badge rendering. |

---

## 3. Data Flow Architecture

The data flow remains strictly unidirectional and client-bound:

```
[User Action]
      │
      ▼
[PlanetaryHud: Click Feature 4/5/6] ──► Sets activeFeature in PlanetaryExplorer state
      │
      ▼
[Click "Launch Mission 🚀"]
      │
      ▼
[resolveMissionRoute(planetId, feature)] ──► Extracts feature.missionSlug
      │
      ▼
[attachOriginToRoute(route, 'planets', planetId)] ──► Constructs `/level/<slug>?origin=planets&world=<planetId>`
      │
      ▼
[CosmicWarpOverlay] ──► Procedural Web Audio warp sound + 3D Three.js warp starfield (1.2s or skip)
      │
      ▼
[router.push(targetUrl)] ──► Loads Next.js SSG page `/level/[slug]`
      │
      ├──────────────────────────────────────────────┐
      ▼                                              ▼
[loadLevelContent(locale, slug)]           [useLessonProgress(slug)]
      │                                              │
      ▼                                              ▼
[Discrete Lazy MDX Import]                 [Hydrates stars & completed sections from localStorage]
      │                                              │
      ▼                                              ▼
[Renders 7 Canonical <Section> Stages]     [Renders Step Indicators with section-titles.ts]
      │
      ▼
[User Completes Stage 7 / Capstone Task]
      │
      ▼
[LevelComplete Celebration Modal]
      │
      ▼
[Click "Return to Celestial World 🚀"] ──► Reads query param `origin=planets&world=<planetId>`
      │
      ▼
[Navigates back to /planets with activePlanetId intact]
```

---

## 4. Detailed File Modification Inventory

### Modified Files (Infrastructure & Registries)
1. `src/lib/kids/planets.ts`
   - Activate `hasMission: true` and specify `missionSlug` for `featureNumber` 4, 5, 6 across Moon, Mars, Venus, Mercury, Jupiter, Saturn, Uranus, Neptune (24 features total).
2. `src/lib/kids/levels.ts`
   - Add 24 level objects to Worlds 6–13 (3 per world).
3. `src/lib/kids/level-content.ts`
   - Add 48 dynamic imports (`L_en__*` and `L_ms__*`) and map them into the `loaders` record.
4. `src/lib/kids/section-titles.ts`
   - Add 24 lesson title configurations with 7 stages each for both `en` and `ms`.
5. `src/components/kids/planets/planetary-hud.tsx`
   - Add year 4, 5, and 6 visual badge styling, telemetry tag handling, and test IDs.
6. `messages/en.json` & `messages/ms.json`
   - Add localization strings for any new UI telemetry keys or level-specific badges if needed.
7. `src/__tests__/kids/planetary-hud.test.tsx` & `src/__tests__/kids/planets.test.ts`
   - Update tests to assert 6 active missions per planet (Features 1–6) and verify Tahun 4–6 badge rendering.

### New Files (MDX Curriculum Content)
A total of **48 MDX files** (24 in `src/content/kids/ms/` and 24 in `src/content/kids/en/`):
- `src/content/kids/ms/6-4-bm-*.mdx` to `13-6-psv-*.mdx` (24 files)
- `src/content/kids/en/6-4-bm-*.mdx` to `13-6-psv-*.mdx` (24 files)

---

## 5. Optimal Build & Phase Ordering Strategy

To avoid cognitive overload, guarantee continuous test passing, and maintain clean atomic PRs/commits, the implementation should be grouped into **logical, dependency-ordered phases**:

```
┌────────────────────────────────────────────────────────────────────────┐
│ Phase A: Architecture & HUD Activation (Features 4, 5, 6)              │
│ - Update planets.ts schema, planetary-hud.tsx badges & tests           │
│ - Verification: Vitest passes, HUD reflects active Tahun 4-6 features  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ Phase B: Tahun 4 Curriculum Expansion (8 Lessons, 16 MDX Files)        │
│ - Author BM & EN lessons for Worlds 6–13 (Tahun 4)                     │
│ - Wire into levels.ts, level-content.ts, section-titles.ts             │
│ - Verification: Vocab check passes, closure check passes, tests pass   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ Phase C: Tahun 5 Curriculum Expansion (8 Lessons, 16 MDX Files)        │
│ - Author BM & EN lessons for Worlds 6–13 (Tahun 5)                     │
│ - Wire into levels.ts, level-content.ts, section-titles.ts             │
│ - Verification: Vocab check passes, closure check passes, tests pass   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ Phase D: Tahun 6 Curriculum Expansion (8 Lessons, 16 MDX Files)        │
│ - Author BM & EN lessons for Worlds 6–13 (Tahun 6 - UPSR/KBAT Mastery) │
│ - Wire into levels.ts, level-content.ts, section-titles.ts             │
│ - Verification: Vocab check passes, closure check passes, tests pass   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ Phase E: Full Static Export & Milestone Release Certification          │
│ - Run verify-project.js across all 67 static routes                    │
│ - Full regression audit: speech synthesis, cosmic warp, mobile layout  │
└────────────────────────────────────────────────────────────────────────┘
```

### Phase Rationale
- **Phase A First:** Unblocks navigation and sets the visual contract in `planetary-hud.tsx`. Validates HUD styling for Years 4, 5, and 6 before authoring high volumes of MDX.
- **Year-by-Year Slicing (Phases B, C, D):** Rather than grouping by subject (which leaves years partially implemented across worlds), grouping by **Academic Year (Tahun 4, then 5, then 6)** ensures consistent pedagogical complexity progression. Tahun 4 introduces complex structured prompt engineering; Tahun 5 introduces multi-variable constraints and role-play; Tahun 6 culminates in high-order thinking skills (KBAT), critical evaluation, and synthesis.
- **Phase E Final Certification:** Validates `out/` static build generation for all 67 level routes and executes `npm run verify` as the ultimate release gate.

---

## 6. Architectural Risk Assessment & Mitigations

| Risk / Pitfall | Impact | Mitigation Strategy |
|----------------|--------|---------------------|
| **MDX Bundle Size & Memory Spikes** | Next.js SSG build crashing or exceeding memory limits with 67 static level routes and 134 MDX imports. | `src/lib/kids/level-content.ts` utilizes discrete lazy `import()` functions per `(locale, slug)`. The client bundle splits each MDX file individually. Keep embedded assets lightweight. |
| **Silent Missing Content Fallbacks** | A child requesting Malay seeing untranslated English or blank screen without errors. | `loadLevelContent` strictly validates against `supportedLocales` and throws explicit errors if required content is missing. Verified by `npm run check:closure`. |
| **Malay Vocabulary Non-Compliance** | Inconsistent Indonesian or non-KSSR terminology creeping into lessons. | Run `npm run check:vocab` on all 24 new `src/content/kids/ms/*.mdx` files during each phase. |
| **Planetary HUD Overflow on Mobile (320px–375px)** | Telemetry card or province list overflowing the screen when 6 active features are selectable. | Province sidebar in `planetary-hud.tsx` already features `max-h-40 sm:max-h-52 md:max-h-80 overflow-y-auto` and unclamped scroll-safe cards. Confirm responsive touch targets (`>=44px`) remain unobstructed. |
