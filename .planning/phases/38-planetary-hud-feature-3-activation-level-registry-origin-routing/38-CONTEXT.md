# Phase 38 Context: Planetary HUD Feature 3 Activation, Level Registry & Origin Routing

## Executive Overview
Phase 38 integrates all 8 newly authored Tahun 3 (Year 3) lessons into the Sekolah Prompt-Fu application navigation, static level registries, and cartography HUD:
1. **Planetary Feature 3 Activation (`src/lib/kids/planets.ts`):**
   - Enable `hasMission: true` and assign `missionSlug` on `featureNumber: 3` across all 8 planets:
     - Bulan (Moon): `6-3-tatabahasa-imbuhan-cerita` (Eastern Maria)
     - Marikh (Mars): `7-3-creative-writing-past-events` (Syrtis Major Planum)
     - Zuhrah (Venus): `8-3-matematik-darab-bajet` (Aphrodite Terra)
     - Utarid (Mercury): `9-3-moral-kerjasama-komuniti` (Beethoven Basin)
     - Musytari (Jupiter): `10-3-sains-haiwan-gigi-tumbuhan` (North Temperate Belt)
     - Zuhal (Saturn): `11-3-sejarah-kawasan-pemimpin` (Encke Gap Horizon)
     - Uranus: `12-3-rbt-algoritma-litar-elektrik` (Retrograde Cloud Belt)
     - Neptun (Neptune): `13-3-psv-media-campuran-corak` (Scooter Cirrus Clouds)
2. **Static Level Registries Scaling (35 -> 43 levels):**
   - `src/lib/kids/levels.ts`: Append 8 level metadata objects (6.3 through 13.3), scaling registered levels from 35 to 43.
   - `src/lib/kids/level-content.ts`: Add lazy imports for the 8 new lessons in `ms` and `en` (16 dynamic import loaders).
   - `src/lib/kids/section-titles.ts`: Add canonical Malaysian and English section titles for all 7 stages across the 8 lessons (56 stage titles).
3. **Planetary HUD Mission Launch & Cosmic Flight Integration (`src/components/kids/cartography/planetary-hud.tsx`):**
   - Display "Tahun 3 / Year 3" mission badge and launch trigger on Feature 3 when selected.
   - Wire mission launch to trigger `CosmicWarpOverlay` warp animation before routing to `/kids/level/[slug]?origin=planets&world=[worldSlug]`.
4. **Bidirectional Origin & Return Routing (`src/components/kids/level/level-complete.tsx` / `return-to-cartography`):**
   - When exiting or completing a mission launched from cartography, preserve `origin=planets` and return to the specific planet view with smooth arrival warp/crossfade.

---

## Requirements Mapping
- **NAV-01:** Wire Feature 3 on all 8 celestial bodies in cartography to launch newly authored Year 3 missions, registering levels 6.3–13.3 in static lookup registries, scaling total levels from 35 to 43.
- **NAV-02:** Bidirectional transition wiring: departure warp on `onLaunchMission` from Planetary HUD, arrival warp/crossfade on returning from level complete or level back button to cartography.
