# Phase 40 Context: Planetary Cartography & HUD Activation (Features 4–6)

**Phase**: 40
**Name**: Planetary Cartography & HUD Activation (Features 4–6)
**Milestone**: v1.8
**Date**: 2026-11-30

---

## Objective
Activate Features 4, 5, and 6 across all 8 celestial bodies in `src/lib/kids/planets.ts` and `src/components/kids/planets/planetary-hud.tsx` with authentic visual badges and mission launching.

## Scope & Implementation Details
1. **Planetary Schema (`src/lib/kids/planets.ts`)**:
   - For all 8 planets (Moon, Mars, Venus, Mercury, Jupiter, Saturn, Uranus, Neptune), flip `hasMission: true` for Features 4, 5, and 6.
   - Assign authentic `missionSlug` corresponding to the upcoming curriculum levels (levels [worldId].4, [worldId].5, [worldId].6).
   - Leave Feature 7 reserved with `isCapstone: true` / `hasMission: false` (or placeholder for Capstone Boss).

2. **Telemetry HUD (`src/components/kids/planets/planetary-hud.tsx`)**:
   - Add Year badge rendering support for:
     - Feature 4: "Tahun 4 / Year 4" (Indigo/Blue badge, test ID `year-4-badge`)
     - Feature 5: "Tahun 5 / Year 5" (Purple/Violet badge, test ID `year-5-badge`)
     - Feature 6: "Tahun 6 / Year 6" (Rose/Crimson badge, test ID `year-6-badge`)
   - Ensure the mission launch button is enabled and clickable for Features 4, 5, and 6.
   - Maintain bidirectional origin tracking query `?origin=planets&world=[slug]` and 3D cosmic warp flight transitions on launch.

3. **Verification**:
   - Unit tests covering HUD rendering of Features 4, 5, and 6 with their respective badges and click handlers.
   - Zero TypeScript diagnostics.
