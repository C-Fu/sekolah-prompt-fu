# Phase 38 Validation Contract: Planetary HUD Feature 3 Activation, Level Registry & Origin Routing

## Objective
Validate the end-to-end integration of Phase 38:
1. Feature 3 activation and mission routing across all 8 planets.
2. Level registries expansion from 35 to 43 playable levels across `levels.ts`, `level-content.ts`, and `section-titles.ts`.
3. Year 3 badge rendering in `PlanetaryHud`.
4. Bidirectional cosmic warp transition wiring in `PlanetaryExplorer` and level completion return flow.
5. Zero regressions across the full 560+ test suite and `npm run check:vocab`.

---

## 1. Automated Test Coverage Matrix

| Test Suite | File | Validated Invariants |
|---|---|---|
| **Levels Registry** | `src/__tests__/kids/levels.test.ts` | - `getTotalLevels()` returns 43.<br>- `getAllLevels()` length is 43 with 43 unique slugs.<br>- `getEarthLevels()` remains strictly 19.<br>- Worlds 6 through 13 each contain exactly 3 levels (1, 2, 3).<br>- Sequential progression sequence spans all 43 levels from 1.1 to 13.3.<br>- Level index matches sequential 0-based index for all 43 slugs. |
| **Section Titles Registry** | `src/__tests__/kids/section-titles.test.ts` | - `ALL_43_LESSON_SLUGS` contains all 43 registered slugs.<br>- Every slug has defined `en` and `ms` title arrays matching MDX section counts.<br>- For levels 6.3-13.3, exactly 7 sections are registered in both `en` and `ms`. |
| **Level Locale & Static Generation** | `src/__tests__/kids/level-locale.test.tsx` | - `generateStaticParams` yields all 43 slugs.<br>- Effective locale 'ms' resolves for all 43 registered slugs.<br>- Compiled MDX component resolves dynamically for `6-3` through `13-3` in both locales. |
| **Planetary HUD Feature 3** | `src/__tests__/kids/planetary-hud.test.tsx` | - Feature 3 (`features[2]`) on all 8 celestial bodies has `hasMission: true` and matches expected Year 3 slugs.<br>- `resolveMissionRoute` resolves `/level/{slug}` for Feature 3 on all 8 bodies.<br>- `PlanetaryHud` renders active Start Mission button with `data-testid="year-3-badge"` displaying "Year 3" (EN) / "Tahun 3" (MS).<br>- Launch mission callback fires with Feature 3 object when clicked. |
| **Planetary Explorer Warp Wiring** | `src/__tests__/kids/planetary-explorer.test.tsx` | - Launching mission sets `CosmicWarpOverlay` open with `direction="departure"`, destination name, and destination accent color.<br>- Completing/skipping warp overlay calls `router.push` with destination URL containing `?origin=planets&world={worldId}`.<br>- When mounting with `?origin=planets&world={worldId}&warp=arrival`, arrival warp overlay is triggered with `direction="arrival"`. |
| **Level Complete Origin Return** | `src/__tests__/kids/level-complete-origin.test.tsx` | - When `origin === "planets"`, return buttons route to `/planets?world={world}&warp=arrival`.<br>- Preserves sanitized world slug and does not allow open redirects. |
| **Vocabulary Guard** | `scripts/check-ms-vocabulary.js` | - `npm run check:vocab` scans all 43 Malay MDX files and exits 0 with zero forbidden terms. |

---

## 2. Invariant Specifications

### Invariant 1: Level Catalog Cardinality & Shape
- `getTotalLevels() === 43`
- `getAllLevels().length === 43`
- `earthWorlds.length === 5`
- `getEarthLevels().length === 19`
- For each $w \in [6, 13]$: `getWorldByNumber(w).levels.length === 3`
- For each $w \in [6, 13]$: `getWorldByNumber(w).levels.map(l => l.levelNumber) === [1, 2, 3]`

### Invariant 2: Hotspot Feature 3 Activation
For each planet $P \in \text{PLANET\_WORLDS}$ where $P.\text{id} \neq \text{'earth-prompting'}$:
- $P.\text{features}[2].\text{featureNumber} === 3$
- $P.\text{features}[2].\text{year} === 3$
- $P.\text{features}[2].\text{hasMission} === \text{true}$
- $P.\text{features}[2].\text{missionSlug}$ is a valid non-empty string registered in `getAllLevels()`.

### Invariant 3: Warp & Origin Parameter Safety
- Departure route: `/level/${slug}?origin=planets&world=${encodeURIComponent(planetId)}`
- Return route: `/planets?world=${encodeURIComponent(planetId)}&warp=arrival`
- Any unknown origin string parsed via `parseLessonOrigin()` strictly falls back to `"map"`.

---

## 3. Wave Execution Gate Commands

```bash
# Quick Unit Check: Registries & HUD
npx vitest run src/__tests__/kids/levels.test.ts \
  src/__tests__/kids/section-titles.test.ts \
  src/__tests__/kids/planetary-hud.test.tsx

# Component & Integration Check: Locale, Explorer, Warp
npx vitest run src/__tests__/kids/level-locale.test.tsx \
  src/__tests__/kids/planetary-explorer.test.tsx \
  src/__tests__/kids/level-complete-origin.test.tsx

# Static Vocabulary Guard
npm run check:vocab

# Full Project Test Suite
npm test
```
