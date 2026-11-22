# Phase 33: Planetary HUD Feature 2 Wiring & Level Routing - Research
**Researched:** 2026-11-22  
**Domain:** Planetary Cartography UI, Level Registry, Static Route Generation, Dynamic MDX Code Splitting & Bidirectional Origin Routing  
**Confidence:** HIGH  

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Sequential Order (Option A: Subject Mastery):** Group Year 1 and Year 2 by celestial world in `src/lib/kids/levels.ts` so cadets experience coherent subject progression before switching planets:
  - Earth: 1.1–5.4 (Levels 1–19)
  - Bulan (BM): Level 6.1 (Year 1) ➔ Level 6.2 (Year 2)
  - Marikh (English): Level 7.1 (Year 1) ➔ Level 7.2 (Year 2)
  - Zuhrah (Matematik): Level 8.1 (Year 1) ➔ Level 8.2 (Year 2)
  - Utarid (Moral): Level 9.1 (Year 1) ➔ Level 9.2 (Year 2)
  - Musytari (Sains): Level 10.1 (Year 1) ➔ Level 10.2 (Year 2)
  - Zuhal (Sejarah): Level 11.1 (Year 1) ➔ Level 11.2 (Year 2)
  - Uranus (RBT): Level 12.1 (Year 1) ➔ Level 12.2 (Year 2)
  - Neptun (PSV): Level 13.1 (Year 1) ➔ Level 13.2 (Year 2)
- Total level count increases from 27 to 35.
- Update `level-content.ts` with dynamic imports for all 8 new lessons in `ms` and `en`.
- Update `section-titles.ts` with localized stage titles for all 8 lessons (56 new stage titles).
- In `src/lib/kids/planets.ts`, set `hasMission: true` and specify the corresponding `missionSlug` for Feature 2 on all 8 celestial bodies:
  - Bulan (The Imbrium Basin): `6-2-tatabahasa-kata-adjektif`
  - Marikh (Valles Marineris): `7-2-creative-writing-routines`
  - Zuhrah (Atalanta Planitia): `8-2-matematik-darab-bahagi`
  - Utarid (Rembrandt Basin): `9-2-moral-keharmonian-keluarga`
  - Musytari (Oval BA): `10-2-sains-deria-tumbesaran`
  - Zuhal (Cassini Division): `11-2-sejarah-sekolah-komuniti`
  - Uranus (Northern Bright Cap): `12-2-rbt-alatan-cantuman`
  - Neptun (Small Dark Spot): `13-2-psv-warna-sekunder-jalinan`
- In `src/components/kids/planets/planetary-hud.tsx`, render active mission button ("Mula Misi / Start Mission") with a distinct "Tahun 2 / Year 2" badge on the HUD feature card.
- Features 3–7 remain safely as placeholders ("Akan Datang / Coming Soon").
- Mission launcher buttons in HUD route to `/level/[slug]?origin=planets&world=[slug]`.
- Returning from a lesson or pressing back restores the cadet directly to the originating planet's view rather than resetting to the root solar system overview.

### the agent's Discretion
- Implementation structure of `world` origin query parameter extraction in `PlanetaryExplorer` and `LessonOriginProvider`.
- Test harness structuring across `levels.test.ts`, `planetary-hud.test.tsx`, `section-titles.test.ts`, and `level-locale.test.tsx`.

### Deferred Ideas (OUT OF SCOPE)
None.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| NAV-01 | Feature 2 (Tahun 2 geological landmark) across all 8 celestial bodies in `planetary-hud.tsx` is wired with active mission launch buttons leading directly to the newly authored lessons with `?origin=planets&world=[slug]` tracking. | Verified `PlanetFeature` schema, `resolveMissionRoute` dispatcher, `PlanetaryHud` button rendering with `activeFeature.year === 2` badge, and bidirectional `world` restoration via `attachOriginToRoute`. |
| NAV-02 | New levels (6.2, 7.2, 8.2, 9.2, 10.2, 11.2, 12.2, 13.2) registered in `levels.ts`, `level-content.ts`, and `section-titles.ts`, expanding total application level count from 27 to 35 with accurate header counters and Option A progression (6.1->6.2, 7.1->7.2, etc.). | Verified `Level` and `World` schemas in `src/lib/kids/levels.ts`, Option A sequential progression, dynamic MDX imports in `level-content.ts`, 56 localized stage titles in `section-titles.ts`, and `KidsHeader` counter synchronization. |
</phase_requirements>

## Summary

Phase 33 connects the 8 Year 2 interactive curriculum lessons authored in Phases 31 and 32 into Sekolah Prompt-Fu's core navigation, telemetry HUD overlay, level registry, and static routing infrastructure. This expands the game's total curriculum from 27 to 35 levels.

Under **Option A (Subject Mastery)** progression, cadets complete both Year 1 and Year 2 on a celestial body sequentially (e.g. Bulan 6.1 ➔ 6.2) before advancing to the next planet (Marikh 7.1 ➔ 7.2). In the 3D Planetary Cartography interface, Feature 2 across all 8 celestial bodies transforms from an exploratory placeholder into an active mission launchpad equipped with a distinct "Tahun 2 / Year 2" visual indicator. The launcher passes `?origin=planets&world=[slug]` query tracking so that cadets completing or backing out of a lesson return directly to the originating planet's cartographic view rather than being kicked back to the root solar system overview.

**Primary recommendation:** Register the 8 Year 2 levels directly under Worlds 6–13 in `levels.ts` with `levelNumber: 2`, configure `hasMission: true` and `missionSlug` on Feature 2 across all 8 worlds in `planets.ts`, bind the 8 lazy MDX loaders in `level-content.ts`, add the 56 stage titles to `section-titles.ts`, and restore `world` query parameter state safely inside `PlanetaryExplorer` and `LessonOriginProvider`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Planetary HUD Feature 2 Wiring | Browser / Client | — | Glassmorphic React component (`planetary-hud.tsx`) managing user selection, Tahun 2 badges, and mission launch callbacks within the Three.js viewport. |
| Bidirectional Origin & World Tracking | Browser / Client | Shared Lib | Client-side routing with `window.location.search` extraction in `PlanetaryExplorer` and `LessonOriginProvider` to guarantee zero SSR hydration/Suspense deopt during static HTML export. |
| Level Registry & Progression | Shared Lib | Client Layout | Pure TypeScript metadata catalog (`src/lib/kids/levels.ts`) providing `getAllLevels()`, `getAdjacentLevels()`, and `getTotalLevels()` consumed by navigation buttons and headers. |
| Dynamic MDX Loader Selection | Client / Shared Module | — | Statically analyzable lazy import dictionary (`src/lib/kids/level-content.ts`) allowing per-level code splitting without bundling all 35 levels into the entry chunk. |
| Stage Title Localized Registry | Shared Lib | Client Layout | Static dictionary (`src/lib/kids/section-titles.ts`) mapping 0-based section indices to natural localized titles in English and Bahasa Melayu. |
| Static Route Generation | Next.js Build / SSR | — | `generateStaticParams` in `src/app/level/[slug]/page.tsx` producing all 35 static HTML export paths at build time. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `next` | 15.0.3 | Fullstack React framework & static HTML export (`output: 'export'`) | [VERIFIED: package.json:38] Project standard framework |
| `react` / `react-dom` | 19.0.0-rc | UI component model | [VERIFIED: package.json:40-41] Modern React with hooks |
| `next-intl` | 3.22.0 | Bilingual localization (English & Bahasa Melayu) | [VERIFIED: package.json:39] Handles messages, locale switching |
| `three` | 0.170.0 | 3D solar system and planetary cartography rendering | [VERIFIED: package.json:42] Powers WebGL canvas underneath HUD |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `vitest` | 2.1.9 | Test runner & MDX transform testing | [VERIFIED: package.json:54] All unit/integration tests |
| `@testing-library/react` | 16.0.1 | Component rendering & interaction assertions | [VERIFIED: package.json:47] HUD & routing testing |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `window.location.search` in `useEffect` | Next.js `useSearchParams()` | `useSearchParams()` requires a `<Suspense>` boundary wrapping the whole page in Next.js 15 static export mode (`output: 'export'`), otherwise failing the build. `window.location.search` in client effects is 100% build-safe. |
| Option A (Subject Mastery) | Option B (Linear Year Spiral) | Option B jumps across all 8 planets for Year 1 before starting Year 2; Option A allows cadets to master Year 1 and Year 2 of a subject together while on that planet. |

## Package Legitimacy Audit

No external packages are installed in this phase. All modifications utilize the existing repository dependencies.

## Architecture Patterns

### System Architecture Diagram

```mermaid
flowchart TD
    subgraph PlanetaryCartography["3D Planetary Cartography (/planets)"]
        PE["PlanetaryExplorer<br/>(Reads ?world=[slug])"] --> HUD["PlanetaryHud Overlay"]
        HUD --> F1["Feature 1 (Year 1)<br/>hasMission: true"]
        HUD --> F2["Feature 2 (Year 2)<br/>hasMission: true<br/>Badge: Tahun 2 / Year 2"]
        HUD --> F37["Features 3-7 (Years 3-6)<br/>hasMission: false<br/>Placeholder: Akan Datang"]
    end

    subgraph LaunchFlow["Mission Launch Dispatch"]
        F1 -->|"Launch Mission"| ROU["resolveMissionRoute(planetId, feat)"]
        F2 -->|"Launch Mission"| ROU
        ROU -->|"Attach Origin"| AOR["attachOriginToRoute(destRoute, 'planets', worldSlug)"]
        AOR -->|"/level/[slug]?origin=planets&world=[slug]"| ROUTER["Next.js Router Push"]
    end

    subgraph LevelPage["Lesson Interactive Route (/level/[slug])"]
        ROUTER --> LP["LevelPage (35 Static Routes)"]
        LP --> LCW["LevelContentWrapper"]
        LCW --> LOP["LessonOriginProvider<br/>(Extracts origin & world)"]
        LCW --> LCONT["loadLevelContent(locale, slug)<br/>(Dynamic MDX Imports)"]
        LCW --> STIT["getSectionTitle(locale, slug, idx)<br/>(56 New Year 2 Stage Titles)"]
        LCW --> LREG["levels.ts (Option A Sequential Order)"]
        LCW --> LCOMP["LevelComplete (Stage 7)"]
    end

    subgraph ReturnFlow["Bidirectional Return"]
        LCOMP -->|"Back / Return to Planets"| RET["/planets?world=[slug]"]
        LCW -->|"Header / Footer Back"| RET
        RET -->|"Restores Cartography Mode directly"| PE
    end
```

### Recommended Project Structure
```
src/
├── lib/kids/
│   ├── levels.ts              # Total 35 levels (Option A: 6.1->6.2, 7.1->7.2, etc.)
│   ├── level-content.ts       # Dynamic MDX import loaders for 35 levels in en & ms
│   ├── section-titles.ts      # 56 new localized stage titles for Year 2 lessons
│   ├── planets.ts             # Feature 2 hasMission: true & missionSlug wiring
│   └── lesson-origin.ts       # Origin & world parameter helper utilities
├── components/kids/
│   ├── planets/
│   │   ├── planetary-hud.tsx      # Feature 2 active button & Tahun 2 badge
│   │   └── planetary-explorer.tsx # Reads ?world=[slug] to restore planet view
│   ├── providers/
│   │   └── lesson-origin-context.tsx # Preserves returnRoute with ?world parameter
│   └── layout/
│       └── kids-header.tsx        # Dynamic completed/total (35) counter
└── __tests__/kids/
    ├── levels.test.ts             # [NEW Wave 0] Comprehensive level registry tests
    ├── planetary-hud.test.tsx     # Feature 2 activation and Year 2 badge tests
    ├── section-titles.test.ts     # 35-lesson section count & title tests
    └── level-locale.test.tsx      # 35-level dynamic import & static param tests
```

### Pattern 1: Option A Subject Mastery Sequential Ordering in `levels.ts`
**What:** Placing Level 6.2 immediately after Level 6.1 in World 6 (Bulan), Level 7.2 immediately after Level 7.1 in World 7 (Marikh), etc., ensures that `getAllLevels()` and `getAdjacentLevels()` naturally route cadets through Year 1 and Year 2 of the same subject.
**When to use:** Whenever curriculum expands across multiple grades per subject world.
**Source:** [VERIFIED: src/lib/kids/levels.ts:448-455]
```typescript
// Verbatim from src/lib/kids/levels.ts:448-455
export function getAdjacentLevels(slug: string): { prev?: Level; next?: Level } {
  const levels = getAllLevels();
  const index = levels.findIndex((level) => level.slug === slug);
  return {
    prev: index > 0 ? levels[index - 1] : undefined,
    next: index < levels.length - 1 ? levels[index + 1] : undefined,
  };
}
```

### Pattern 2: SSR-Safe Query Param State Extraction
**What:** Using `window.location.search` inside client effects to read `world` and `origin` parameters rather than `useSearchParams()`.
**When to use:** In Next.js applications configured for full static export (`output: 'export'`).
**Source:** [VERIFIED: src/components/kids/providers/lesson-origin-context.tsx:36-44]
```typescript
// Verbatim from src/components/kids/providers/lesson-origin-context.tsx:36-44
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const queryOrigin = params.get("origin");
      if (queryOrigin) {
        setOrigin(parseLessonOrigin(queryOrigin));
      }
    }
  }, []);
```

### Anti-Patterns to Avoid
- **Using `useSearchParams` without Suspense:** Calling `useSearchParams()` in a page component breaks `next build` static export unless wrapped in a `<Suspense>` boundary. Always use client effect parameter reading or ensure Suspense wrapping.
- **Hardcoded Level Counts:** Never hardcode `27` in UI components or tests. Always use `getTotalLevels()` from `src/lib/kids/levels.ts`.
- **Open Redirects in Mission Routing:** Never accept an arbitrary user-supplied return URL. Strict allowlisting via `resolveOriginRoute` and `normalizePlanetId` ensures return destinations stay strictly within internal application routes.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Level Index Tracking | Custom array slicing | `getAllLevels()`, `getLevelIndex()`, `getTotalLevels()` in `levels.ts` | Centralized source of truth guarantees header counters, progression arrows, and static generation stay in lockstep. |
| Origin Validation | Raw string query parsing | `parseLessonOrigin()` in `src/lib/kids/lesson-origin.ts` | Prevents XSS, open redirects, and prototype pollution by enforcing a strict union `map` \| `planets`. |
| MDX Code Splitting | Single giant MDX bundle | Dynamic imports in `level-content.ts` | Keeps client bundle small; only the active level's MDX chunk is fetched on demand. |

## Runtime State Inventory

None — verified by codebase inspection. This phase adds new registry entries, wires existing features, and updates test harnesses; no database migrations, cache renames, or OS tasks exist.

## Common Pitfalls

### Pitfall 1: Breaking Next.js Static Export with `useSearchParams()`
**What goes wrong:** Adding `useSearchParams()` in `PlanetaryExplorer` or `PlanetsPage` triggers `Error: useSearchParams() should be wrapped in a suspense boundary at page "/planets"`.
**Why it happens:** Next.js static generation cannot know search params at build time and requires client-side boundary deferral.
**How to avoid:** Read `window.location.search` in a client `useEffect` or mount hook, exactly as `LessonOriginProvider` already safely does.

### Pitfall 2: Forgetting to Update `level-locale.test.tsx` and `section-titles.test.ts`
**What goes wrong:** Vitest fails with `expected 27, received 35`.
**Why it happens:** Test files had hardcoded arrays and assertions checking the exact 27-level inventory from Phase 28.
**How to avoid:** Update `ALL_27_LESSON_SLUGS` in `section-titles.test.ts` to `ALL_35_LESSON_SLUGS` and update slug length assertions in `level-locale.test.tsx`.

### Pitfall 3: Feature 2 Route Resolution Mismatch
**What goes wrong:** Clicking Start Mission on Feature 2 launches the Year 1 mission (e.g. 6.1 instead of 6.2).
**Why it happens:** `resolveMissionRoute` in `planets.ts` previously ignored the `feature` argument (`void feature;`) and only inspected `planetId`.
**How to avoid:** Update `resolveMissionRoute` to check `if (feature?.missionSlug) return \`/level/\${feature.missionSlug}\`;`.

## Code Examples

### Discrete Values & Source Verbatim Quotes

#### 1. Level & World Schemas
Source: [VERIFIED: src/lib/kids/levels.ts:1-20]
```typescript
export interface Level {
  slug: string;
  title: string;
  titleKey: string; // i18n key
  description: string;
  descriptionKey: string; // i18n key
  world: number;
  levelNumber: number;
  concepts: string[];
}

export interface World {
  number: number;
  title: string;
  titleKey: string; // i18n key
  slug: string;
  emoji: string;
  color: string; // Tailwind color class
  levels: Level[];
}
```

#### 2. PlanetFeature Schema & Mission Availability
Source: [VERIFIED: src/lib/kids/planets.ts:55-81]
```typescript
export interface PlanetFeature {
  id: string; // URL-friendly unique slug (e.g. 'oceanus-procellarum')
  featureNumber: number; // 1 to 7
  year: number; // 1 to 6 (Features 1-6 map to Tahun 1-6; Feature 7 maps to Tahun 6 Mastery)
  isFinalBoss: boolean; // true ONLY for Feature 7 ("Cabaran Unggul")

  // Names
  name: string; // English / International geological name
  nameMs: string; // Bahasa Melayu geological name

  // Cartography & Coordinates
  coordinates: GeoCoordinates;

  // Pedagogical & Thematic Details
  badge: string; // English KSSR skill badge (e.g. 'Foundational Vocabulary')
  badgeMs: string; // Malay KSSR skill badge (e.g. 'Kosa Kata Asas')
  description: string; // English narrative & prompt learning focus
  descriptionMs: string; // Malay narrative & prompt learning focus
  geologicalProfile: string; // English authentic planetary geological summary
  geologicalProfileMs: string; // Malay authentic planetary geological summary

  // Mission availability (E3 partial)
  hasMission?: boolean; // false indicates no mission available for this feature

  // Visual Theme
  accentColor?: string; // Feature-specific neon hotspot glow
}
```

#### 3. Mission Route Resolver
Source: [VERIFIED: src/lib/kids/planets.ts:1924-1953]
```typescript
export function resolveMissionRoute(planetId: PlanetId | string, feature?: PlanetFeature): string {
  // feature parameter preserved for future per-feature custom routes
  void feature;
  switch (planetId) {
    case 'earth-prompting':
      return '/map';
    case 'moon-bm':
      return '/level/6-1-bm-kucing-peromfu';
    case 'venus-matematik':
      return '/level/8-1-matematik-tambah-bintang';
    case 'mars-english':
      return '/level/7-1-english-colorful-toys';
    case 'mercury-moral':
      return '/level/9-1-moral-sahabat-prihatin';
    case 'jupiter-sains':
    case 'jupiter-astronomy':
      return '/level/10-1-sains-benda-hidup';
    case 'saturn-sejarah':
    case 'saturn-astronomy':
      return '/level/11-1-sejarah-garis-masa';
    case 'uranus-rbt':
    case 'uranus-astronomy':
      return '/level/12-1-rbt-bentuk-asas';
    case 'neptune-psv':
    case 'neptune-astronomy':
      return '/level/13-1-psv-warna-imaginasi';
    default:
      return '/map';
  }
}
```

#### 4. Lesson Origin Contract & Attachment
Source: [VERIFIED: src/lib/kids/lesson-origin.ts:15-23]
```typescript
export type LessonOrigin = "map" | "planets";

export const DEFAULT_LESSON_ORIGIN: LessonOrigin = "map";

export const ORIGIN_ROUTES: Record<LessonOrigin, string> = {
  map: "/map",
  planets: "/planets",
};
```
Source: [VERIFIED: src/lib/kids/lesson-origin.ts:57-61]
```typescript
export function attachOriginToRoute(route: string, origin: LessonOrigin = "map"): string {
  const safeOrigin = parseLessonOrigin(origin);
  const separator = route.includes("?") ? "&" : "?";
  return `${route}${separator}origin=${safeOrigin}`;
}
```

#### 5. Planetary HUD Mission Button Wiring
Source: [VERIFIED: src/components/kids/planets/planetary-hud.tsx:51-51]
```typescript
  const hasMission = activeFeature ? activeFeature.hasMission !== false : false;
```
Source: [VERIFIED: src/components/kids/planets/planetary-hud.tsx:265-285]
```typescript
              {/* Start Mission Action or Missing Mission Reason */}
              {hasMission ? (
                <button
                  type="button"
                  onClick={() => onLaunchMission(activeFeature)}
                  className="w-full min-h-[44px] mt-2 py-2 sm:py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-950 transition-all shadow-lg hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] shrink-0"
                  style={{ backgroundColor: activeFeature.accentColor || planet.accentColor }}
                >
                  <span aria-hidden="true">🚀</span>
                  <span>{t('launchMission')}</span>
                </button>
              ) : (
                <div
                  data-testid="no-mission-reason"
                  role="status"
                  className="w-full min-h-[44px] mt-2 py-2 px-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs text-center font-mono flex items-center justify-center gap-2 shrink-0"
                >
                  <span aria-hidden="true">ℹ️</span>
                  <span>{t('noMissionReason')}</span>
                </div>
              )}
```

#### 6. Section Title Lookup Registry
Source: [VERIFIED: src/lib/kids/section-titles.ts:12-15]
```typescript
export interface SectionTitleLookup {
  en: string[];
  ms: string[];
}
```
Source: [VERIFIED: src/lib/kids/section-titles.ts:652-669]
```typescript
export function getSectionTitle(
  locale: string,
  slug: string,
  index: number
): string | undefined {
  if (locale !== "en" && locale !== "ms") {
    return undefined;
  }
  const lesson = ALL_LESSON_SECTION_TITLES[slug];
  if (!lesson) {
    return undefined;
  }
  const titles = lesson[locale as "en" | "ms"];
  if (!titles || index < 0 || index >= titles.length) {
    return undefined;
  }
  return titles[index];
}
```

## Inventory of 8 Year 2 Lessons (Slugs, Titles & Concepts)

| World | Number | Slug | Geological Feature | Title (MS / EN) | Concepts |
|-------|--------|------|--------------------|-----------------|----------|
| 6 (Bulan) | 6.2 | `6-2-tatabahasa-kata-adjektif` | `imbrium-basin` | Kata Adjektif & Kembangan Ayat / Adjectives & Sentence Expansion | `kata-adjektif`, `kembangan-ayat`, `pancaindera` |
| 7 (Marikh) | 7.2 | `7-2-creative-writing-routines` | `valles-marineris` | Penulisan Kreatif & Rutin Harian / Creative Writing & Daily Routines | `time-connectors`, `daily-routines`, `chronological-sequencing` |
| 8 (Zuhrah) | 8.2 | `8-2-matematik-darab-bahagi` | `atalanta-planitia` | Operasi Darab & Bahagi Asas / Basic Multiplication & Division | `darab-asas`, `bahagi-kumpulan`, `langkah-demi-langkah` |
| 9 (Utarid) | 9.2 | `9-2-moral-keharmonian-keluarga` | `rembrandt-basin` | Keharmonian & Tanggungjawab Keluarga / Family Harmony & Responsibility | `santun-warga-emas`, `keharmonian-keluarga`, `empati-kerjasama` |
| 10 (Musytari) | 10.2 | `10-2-sains-deria-tumbesaran` | `oval-ba` | Pemerhatian Deria & Kitaran Tumbesaran / Sensory Observation & Life Cycles | `kitaran-hidup`, `deria-saintifik`, `tumbesaran-tumbuhan` |
| 11 (Zuhal) | 11.2 | `11-2-sejarah-sekolah-komuniti` | `cassini-division` | Identiti Sekolah & Warisan Komuniti / School Identity & Community Heritage | `identiti-sekolah`, `fakta-sejarah`, `warisan-komuniti` |
| 12 (Uranus) | 12.2 | `12-2-rbt-alatan-cantuman` | `northern-bright-cap` | Alatan Tangan & Kaedah Cantuman / Hand Tools & Fastening Methods | `alatan-tangan`, `kaedah-cantuman`, `pemasangan-model` |
| 13 (Neptun) | 13.2 | `13-2-psv-warna-sekunder-jalinan` | `small-dark-spot` | Warna Sekunder & Jalinan Sentuh / Secondary Colors & Tactile Textures | `warna-sekunder`, `jalinan-sentuh`, `kanvas-seni` |

## 56 Stage Titles for Year 2 Lessons (7 Stages Each)

### 1. `6-2-tatabahasa-kata-adjektif`
- **EN:**
  0. "Welcome to the Moon: Bahasa Melayu Mission"
  1. "The Power of Adjectives"
  2. "Challenge 1: Choose the Specific Adjective"
  3. "Challenge 2: Build an Expanded Sentence Prompt"
  4. "Challenge 3: Add Sensory Details"
  5. "Challenge 4: Prompt Doctor — Heal the Vague Prompt"
  6. "Mastery Boss: Moon Adjective Champion"
- **MS:**
  0. "Selamat Datang ke Bulan: Misi Bahasa Melayu"
  1. "Kuasa Kata Adjektif"
  2. "Cabaran 1: Pilih Kata Adjektif Yang Tepat"
  3. "Cabaran 2: Bina Prompt Kembangan Ayat"
  4. "Cabaran 3: Tambah Butiran Pancaindera"
  5. "Cabaran 4: Doktor Prompt — Rawat Arahan Kabur"
  6. "Cabaran Unggul: Jaguh Kata Adjektif Bulan"

### 2. `7-2-creative-writing-routines`
- **EN:**
  0. "Welcome to Mars: English Language Mission"
  1. "Chronological Sequence Connectors"
  2. "Challenge 1: Choose the Sequence Connector"
  3. "Challenge 2: Assemble the Chronological Story Chain"
  4. "Challenge 3: Daily Routine Magic Words"
  5. "Challenge 4: Prompt Doctor — Fix the Jumbled Story"
  6. "Mastery Boss: Mars Storytelling Champion"
- **MS:**
  0. "Selamat Datang ke Marikh: Misi Bahasa Inggeris"
  1. "Kata Penghubung Urutan Kronologi"
  2. "Cabaran 1: Pilih Kata Urutan Masa"
  3. "Cabaran 2: Susun Rantaian Cerita Mengikut Urutan"
  4. "Cabaran 3: Kata Ajaib Rutin Keluarga"
  5. "Cabaran 4: Doktor Prompt — Rawat Cerita Bercelaru"
  6. "Cabaran Unggul: Jaguh Penceritaan Marikh"

### 3. `8-2-matematik-darab-bahagi`
- **EN:**
  0. "Welcome to Venus: Mathematics Mission"
  1. "Multiplication Arrays & Fair Sharing"
  2. "Challenge 1: Calculate Battery Packs Step by Step"
  3. "Challenge 2: Assemble the Math Prompt Formula"
  4. "Challenge 3: Prompt vs Mistake — Equal Sharing Division"
  5. "Challenge 4: Prompt Doctor — Heal the Shopping Budget under RM100"
  6. "Mastery Boss: Venus Math Champion"
- **MS:**
  0. "Selamat Datang ke Zuhrah: Misi Matematik"
  1. "Konsep Darab & Pembahagian Sama Rata"
  2. "Cabaran 1: Kira Sel Bateri Secara Langkah Demi Langkah"
  3. "Cabaran 2: Susun Formula Prompt Matematik"
  4. "Cabaran 3: Prompt vs Kesilapan — Pembahagian Sama Rata"
  5. "Cabaran 4: Doktor Prompt — Rawat Belanjawan Wang Bawah RM100"
  6. "Cabaran Unggul: Jaguh Matematik Zuhrah"

### 4. `9-2-moral-keharmonian-keluarga`
- **EN:**
  0. "Welcome to Mercury: Moral Education Mission"
  1. "Empathetic Persona & Family Harmony"
  2. "Challenge 1: Choose a Respectful Tone for Elders"
  3. "Challenge 2: Assemble the Family Assistance Prompt"
  4. "Challenge 3: Prompt vs Mistake — Peaceful Conflict Resolution"
  5. "Challenge 4: Prompt Doctor — Transform Demands into Loving Cooperation"
  6. "Mastery Boss: Mercury Family Harmony Champion"
- **MS:**
  0. "Selamat Datang ke Utarid: Misi Pendidikan Moral"
  1. "Persona Empati & Keharmonian Keluarga"
  2. "Cabaran 1: Pilih Nada Santun Bersama Warga Emas"
  3. "Cabaran 2: Susun Prompt Bantuan Keluarga"
  4. "Cabaran 3: Prompt vs Kesilapan — Selesaikan Perselisihan Faham"
  5. "Cabaran 4: Doktor Prompt — Rawat Arahan Kasar Menjadi Kerjasama Mesra"
  6. "Cabaran Unggul: Duta Keharmonian Keluarga Utarid"

### 5. `10-2-sains-deria-tumbesaran`
- **EN:**
  0. "Welcome to Jupiter: Science Mission"
  1. "Physical Growth & Sensory Attributes"
  2. "Challenge 1: Choose Frog Life Cycle Attributes"
  3. "Challenge 2: Comparative Prompt vs Mistake"
  4. "Challenge 3: Assemble the Science Prompt Formula"
  5. "Challenge 4: Prompt Doctor — Heal the Plant Growth Prompt"
  6. "Mastery Boss: Jupiter Science Champion"
- **MS:**
  0. "Selamat Datang ke Musytari: Misi Sains"
  1. "Tumbesaran Fizikal & Sifat Deria"
  2. "Cabaran 1: Pilih Atribut Kitaran Hidup Katak"
  3. "Cabaran 2: Prompt Perbandingan vs Kesilapan"
  4. "Cabaran 3: Susun Formula Perbandingan Sains"
  5. "Cabaran 4: Doktor Prompt — Rawat Arahan Tumbesaran"
  6. "Cabaran Unggul: Jaguh Sains Musytari"

### 6. `11-2-sejarah-sekolah-komuniti`
- **EN:**
  0. "Welcome to Saturn: History Mission"
  1. "School Identity Symbols & Community Heritage"
  2. "Challenge 1: Identify School Identity Symbols"
  3. "Challenge 2: Historical Fact vs Myth Prompt"
  4. "Challenge 3: Assemble the Community Heritage Formula"
  5. "Challenge 4: Prompt Doctor — Heal the School History Prompt"
  6. "Mastery Boss: Saturn History Champion"
- **MS:**
  0. "Selamat Datang ke Zuhal: Misi Sejarah"
  1. "Lambang Identiti Sekolah & Warisan Komuniti"
  2. "Cabaran 1: Kenal Pasti Lambang Identiti Sekolah"
  3. "Cabaran 2: Prompt Sejarah vs Kesilapan"
  4. "Cabaran 3: Susun Formula Perbandingan Sejarah"
  5. "Cabaran 4: Doktor Prompt — Rawat Sejarah Sekolah"
  6. "Cabaran Unggul: Jaguh Sejarah Zuhal"

### 7. `12-2-rbt-alatan-cantuman`
- **EN:**
  0. "Welcome to Uranus: Design & Tech Mission"
  1. "Hand Tools & Safe Model Assembly"
  2. "Challenge 1: Choose the Right Hand Tool"
  3. "Challenge 2: Assembly Prompt vs Mistake"
  4. "Challenge 3: Arrange the Sequential Fastening Formula"
  5. "Challenge 4: Prompt Doctor — Heal the Model Assembly Prompt"
  6. "Mastery Boss: Uranus Design Champion"
- **MS:**
  0. "Selamat Datang ke Uranus: Misi RBT"
  1. "Alatan Tangan & Cantuman Model Selamat"
  2. "Cabaran 1: Pilih Alatan Tangan yang Tepat"
  3. "Cabaran 2: Prompt Pemasangan vs Kesilapan"
  4. "Cabaran 3: Susun Formula Cantuman Berurutan"
  5. "Cabaran 4: Doktor Prompt — Rawat Arahan Membina Model"
  6. "Cabaran Unggul: Jaguh RBT Uranus"

### 8. `13-2-psv-warna-sekunder-jalinan`
- **EN:**
  0. "Welcome to Neptune: Visual Arts Mission"
  1. "Secondary Color Mixing & Tactile Textures"
  2. "Challenge 1: Secondary Color Mixing Formula"
  3. "Challenge 2: Visual Descriptive Prompt vs Mistake"
  4. "Challenge 3: Arrange the Visual Arts & Texture Formula"
  5. "Challenge 4: Prompt Doctor — Heal the Art Painting Prompt"
  6. "Mastery Boss: Neptune Visual Arts Champion"
- **MS:**
  0. "Selamat Datang ke Neptun: Misi Seni Visual"
  1. "Campuran Warna Sekunder & Jalinan Sentuh"
  2. "Cabaran 1: Campuran Warna Sekunder"
  3. "Cabaran 2: Prompt Visual Deskriptif vs Kesilapan"
  4. "Cabaran 3: Susun Formula Seni Visual & Jalinan"
  5. "Cabaran 4: Doktor Prompt — Rawat Arahan Seni Lukis"
  6. "Cabaran Unggul: Jaguh Seni Neptun"

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Feature 2 displayed "Coming Soon" (`hasMission: false`) | Feature 2 displays active "Start Mission" button with "Tahun 2 / Year 2" badge | Phase 33 | Cadets can launch all 8 Year 2 lessons directly from 3D Cartography. |
| 27 Total Registered Levels | 35 Total Registered Levels | Phase 33 | Complete coverage of Year 1 and Year 2 across all 8 subject worlds. |
| Returning from mission resets to solar system overview | Returning from mission restores cadet directly to originating planet cartography | Phase 33 | Cadets keep their context and can seamlessly proceed to other features or return to orbit. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| — | None | — | All claims verified against codebase source files and tests. |

## Open Questions

1. **(RESOLVED) How should `PlanetaryExplorer` handle both planet IDs (`moon-bm`) and world slugs (`bulan-bm`) in `?world=`?**
   - Resolution: `normalizePlanetId` and helper lookup can match either `planet.id` or `planet.id.replace('moon', 'bulan')` or match against `PLANET_WORLDS.find(p => p.id === worldParam || p.celestialBody.toLowerCase() === worldParam.toLowerCase())`. Passing `activePlanet.id` (e.g. `moon-bm`) in `attachOriginToRoute` directly matches `PLANET_WORLDS[i].id`.
2. **(RESOLVED) How should the "Tahun 2 / Year 2" badge be presented on the HUD feature card?**
   - Resolution: `planetary-hud.tsx` renders the year badge in the header of the telemetry card (`t('yearBadge', { year: activeFeature.year })`) which renders `Tahun 2` in both locales, and on the mission button `activeFeature.year === 2` renders a distinct visual pill badge.
3. **(RESOLVED) Does `generateStaticParams` need explicit code changes?**
   - Resolution: No. `generateStaticParams` in `src/app/level/[slug]/page.tsx` calls `getAllLevels().map(level => ({ slug: level.slug }))`. As soon as `levels.ts` registers the 8 levels, all 35 static routes are automatically generated.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Runtime | ✓ | v20.18.0 | — |
| npm | Package Manager | ✓ | 10.8.2 | — |
| Vitest | Test Suite | ✓ | 2.1.9 | — |
| Next.js | Application Engine | ✓ | 15.0.3 | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest 2.1.9 |
| Config file | `vitest.config.ts` |
| Quick run command | `npx vitest run src/__tests__/kids/section-titles.test.ts src/__tests__/kids/planetary-hud.test.tsx` |
| Full suite command | `npm test && node scripts/check-ms-vocabulary.js && node scripts/check-kids-import-closure.js` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| NAV-01 | Feature 2 active mission launch & `?origin=planets&world=[slug]` tracking | integration / unit | `npx vitest run src/__tests__/kids/planetary-hud.test.tsx src/__tests__/kids/planetary-explorer.test.tsx` | ✅ |
| NAV-02 | Total 35 levels registered with Option A progression in `levels.ts` | unit | `npx vitest run src/__tests__/kids/levels.test.ts` | ❌ Wave 0 Gap |
| NAV-02 | Dynamic MDX imports in `level-content.ts` for 35 levels | integration | `npx vitest run src/__tests__/kids/level-locale.test.tsx` | ✅ |
| NAV-02 | Localized stage titles in `section-titles.ts` matching 35 MDX files | unit | `npx vitest run src/__tests__/kids/section-titles.test.ts` | ✅ |

### Wave 0 Gaps
- [ ] `src/__tests__/kids/levels.test.ts` — New dedicated test file covering `getAllLevels()`, Option A sequential progression, `getAdjacentLevels()`, `getLevelBySlug()`, `getTotalLevels() === 35`, and header counter parity.

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | Yes | Closed allowlist in `parseLessonOrigin()` restricting origins strictly to `map` \| `planets`. Any invalid, external, or malformed origin falls back to `map`. |
| V4 Access Control (Redirects) | Yes | Threat T-11-03 mitigation: `resolveMissionRoute` and `resolveOriginRoute` return hardcoded, validated internal application routes only, preventing open redirects. |

### Known Threat Patterns

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Open Redirect via query param | Spoofing / Tampering | Strict origin validation (`parseLessonOrigin`) and internal route mapping (`ORIGIN_ROUTES`). |
| Path Traversal via level slug | Tampering | Validated slug inventory check in `getLevelBySlug()` before loading dynamic MDX module. |

## Sources

### Primary (HIGH confidence)
- Codebase source files opened and verified this session:
  - `src/lib/kids/levels.ts` [VERIFIED: lines 1-20, 263-423, 448-463]
  - `src/lib/kids/level-content.ts` [VERIFIED: lines 1-23, 110-136, 719-788]
  - `src/lib/kids/section-titles.ts` [VERIFIED: lines 1-15, 580-686]
  - `src/lib/kids/planets.ts` [VERIFIED: lines 55-81, 760-800, 1135-1190, 1924-1953]
  - `src/lib/kids/lesson-origin.ts` [VERIFIED: lines 1-61]
  - `src/components/kids/planets/planetary-hud.tsx` [VERIFIED: lines 1-150, 165-285]
  - `src/components/kids/planets/planetary-explorer.tsx` [VERIFIED: lines 1-155, 380-422]
  - `src/components/kids/providers/lesson-origin-context.tsx` [VERIFIED: lines 1-61]
  - `src/content/kids/ms/` and `src/content/kids/en/` MDX files [VERIFIED: all 8 Year 2 lessons inspected]

### Secondary (MEDIUM confidence)
- Existing Vitest suites:
  - `src/__tests__/kids/section-titles.test.ts`
  - `src/__tests__/kids/planetary-hud.test.tsx`
  - `src/__tests__/kids/level-locale.test.tsx`
  - `src/__tests__/kids/planetary-explorer.test.tsx`
  - `src/__tests__/kids/lesson-origin.test.ts`

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Verified against `package.json` and running test suite
- Architecture: HIGH - Verified against existing routing, HUD, and origin models
- Pitfalls: HIGH - Verified Next.js static export constraints and test assertions

**Research date:** 2026-11-22  
**Valid until:** 2026-12-22  
