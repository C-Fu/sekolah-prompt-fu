# Plan 40-01 Summary: Planetary Cartography & HUD Activation (Features 4–6)

**Phase**: 40
**Plan**: 01
**Status**: Completed
**Requirements Addressed**: CARTO-01, CARTO-02, CARTO-03

## Accomplishments
1. **Planetary Schema (`src/lib/kids/planets.ts`)**:
   - Activated Features 4, 5, and 6 (`hasMission: true`) across all 8 celestial bodies (Moon, Mars, Venus, Mercury, Jupiter, Saturn, Uranus, Neptune).
   - Assigned authentic `missionSlug` paths corresponding to the upcoming curriculum levels (e.g. `6-4-bm-ayat-majmuk-peribahasa`, `9-4-moral-tanggungjawab-komuniti`, etc.).
   - Kept Feature 7 strictly reserved as the Capstone Boss (`hasMission: false`).

2. **Telemetry HUD (`src/components/kids/planets/planetary-hud.tsx`)**:
   - Added distinctive visual badges:
     - Feature 4: "Tahun 4 / Year 4" (Cyan badge, `data-testid="year-4-badge"`)
     - Feature 5: "Tahun 5 / Year 5" (Purple badge, `data-testid="year-5-badge"`)
     - Feature 6: "Tahun 6 / Year 6" (Rose badge, `data-testid="year-6-badge"`)
   - Ensured mission launch button is enabled and triggers `onLaunchMission` across Features 4, 5, and 6.

3. **Testing & Quality Assurance**:
   - Updated and added unit tests in `src/__tests__/kids/planetary-hud.test.tsx`, validating Feature 4, 5, and 6 activation and badge rendering across all 8 bodies.
   - All 20 test suites in `planetary-hud.test.tsx` pass 100% green.
   - Import closure verified (456 modules).
   - Malay vocabulary guard clean pass across 43 MDX files.
