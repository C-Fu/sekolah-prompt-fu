---
phase: 38-planetary-hud-feature-3-activation-level-registry-origin-routing
plan: 02
subsystem: planetary-cartography
tags:
  - planetary-hud
  - cosmic-warp
  - year-3-badge
  - origin-routing
  - level-complete
dependency_graph:
  requires:
    - 38-01
  provides:
    - planetary-hud-year-3-badge
    - cosmic-warp-planetary-explorer
    - bidirectional-origin-routing-arrival-warp
  affects:
    - planetary-cartography-hud
    - level-navigation
tech_stack:
  added: []
  patterns:
    - Cosmic flight warp overlay departure/arrival integration
    - Origin query param tracking with arrival crossfade (?origin=planets&world=[worldId]&warp=arrival)
    - Emerald styling badge for Year 3 mission features in PlanetaryHud
key_files:
  created: []
  modified:
    - src/components/kids/planets/planetary-hud.tsx
    - src/components/kids/planets/planetary-explorer.tsx
    - src/components/kids/elements/level-complete.tsx
    - src/__tests__/kids/planetary-hud.test.tsx
    - src/__tests__/kids/planetary-explorer.test.tsx
    - src/__tests__/kids/level-complete-origin.test.tsx
decisions:
  - "Render data-testid='year-3-badge' on PlanetaryHud mission button with localized text ('Year 3' / 'Tahun 3') and emerald badge styling."
  - "Wire CosmicWarpOverlay into PlanetaryExplorer: departure warp on mission launch before router navigation, and arrival warp on mount when URL contains warp=arrival."
  - "Update LevelComplete to append warp=arrival when returning to cartography from planets origin."
metrics:
  duration: 15m
  completed_date: "2026-11-23"
status: complete
actuals:
  tokens: 6382
  tasks: 3
  commits: 3
plan_head_before: ba707af3308e16db1625d252ec6eedb59964ce2a
plan_head_after: ab925b58b0b1720c20a5239f4f83f054e1160563
---

# Phase 38 Plan 02: Planetary HUD Year 3 Badge, Cosmic Warp Transitions & Origin Routing Summary

Integrated Year 3 badge rendering in PlanetaryHud, wired bidirectional CosmicWarpOverlay transitions in PlanetaryExplorer and LevelComplete, and expanded comprehensive test coverage across HUD, Explorer, and LevelComplete.

## Key Changes

### 1. PlanetaryHud Year 3 Mission Badge (NAV-01)
- Updated `PlanetaryHud` (`src/components/kids/planets/planetary-hud.tsx`) to render `data-testid="year-3-badge"` on the mission launch button when `activeFeature.year === 3`.
- Added localized badge text: "Year 3" in English and "Tahun 3" in Bahasa Melayu with emerald theme badge styling (`text-emerald-300 border-emerald-400/50`).
- Updated telemetry card header pill badge to support `year === 3` emerald styling.

### 2. Cosmic Warp & Origin Routing Integration (NAV-02)
- Integrated `CosmicWarpOverlay` into `PlanetaryExplorer` (`src/components/kids/planets/planetary-explorer.tsx`):
  - On mission launch, triggers departure flight warp animation (`direction="departure"`) with planet accent color and feature name before pushing route to `/level/[slug]?origin=planets&world=[worldId]`.
  - On mount or cartography navigation with `warp=arrival`, activates arrival warp overlay (`direction="arrival"`) crossfading smoothly onto celestial body and removes the `warp` query param from history.
- Updated `LevelComplete` (`src/components/kids/elements/level-complete.tsx`) so that returning cadets with `origin === "planets"` route to `/planets?world=[worldId]&warp=arrival`.

### 3. Comprehensive Unit & Integration Testing
- `src/__tests__/kids/planetary-hud.test.tsx`:
  - Added test suite for Full 8-Planet Feature 3 Mission Activation, asserting `data-testid="year-3-badge"` localized text ("Year 3" / "Tahun 3"), `hasMission: true`, and launch button click handling across all 8 celestial bodies.
  - Updated placeholder test assertion to check features 4-7.
- `src/__tests__/kids/planetary-explorer.test.tsx`:
  - Asserted departure warp overlay activation on Feature 3 mission launch before navigating to Year 3 lesson.
  - Asserted arrival warp overlay activation on mount with `?origin=planets&world=moon-bm&warp=arrival`.
- `src/__tests__/kids/level-complete-origin.test.tsx`:
  - Asserted return links format `/planets?warp=arrival` or `/planets?world=[worldId]&warp=arrival` when returning from planets origin.

## Verification

- Automated test execution:
  - `npx vitest run src/__tests__/kids/planetary-hud.test.tsx src/__tests__/kids/planetary-explorer.test.tsx src/__tests__/kids/level-complete-origin.test.tsx` -> 46 passed across 3 test files.
  - `npm run check:vocab` -> 0 violations, Bahasa Melayu vocabulary guard clean.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Three.js WebGLRenderer instantiation error handling in CosmicWarpOverlay**
- **Found during:** Task 2 & Task 3 test execution
- **Issue:** Mock `threeMockState.shouldThrow = true` in WebGL fallback tests threw inside `CosmicWarpOverlay` when `new THREE.WebGLRenderer` was invoked unhandled.
- **Fix:** Added try/catch around `new THREE.WebGLRenderer` in `CosmicWarpOverlay` to gracefully fallback to bypass timer if WebGL fails.
- **Files modified:** `src/components/kids/transitions/cosmic-warp-overlay.tsx`
- **Commit:** Included in Task 2 commit `95ddf604`

## Self-Check: PASSED

- Created files exist: N/A (all modifications to existing components and test suites)
- Key modified files:
  - `src/components/kids/planets/planetary-hud.tsx` (FOUND)
  - `src/components/kids/planets/planetary-explorer.tsx` (FOUND)
  - `src/components/kids/elements/level-complete.tsx` (FOUND)
- Commits exist in history:
  - `68644df8`: feat(38-02): render localized Year 3 badge in PlanetaryHud (FOUND)
  - `95ddf604`: feat(38-02): wire CosmicWarpOverlay into PlanetaryExplorer and LevelComplete (FOUND)
  - `ab925b58`: test(38-02): expand tests for Year 3 badge, warp transitions, and origin routing (FOUND)
