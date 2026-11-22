# Phase 34: Milestone Verification & Static Release Certification - Research

## Verification Strategy & Findings

### 1. Static Export & Routing
- `scripts/verify-project.js` derives level slugs from `src/lib/kids/levels.ts` dynamically.
- Currently, 35 slugs are derived (27 original + 8 Tahun 2 levels: `6-2`, `7-2`, `8-2`, `9-2`, `10-2`, `11-2`, `12-2`, `13-2`).
- Next.js build (`npm run build`) generates 43 static pages into `out/`, including all 35 levels in `out/level/[slug]/index.html`.
- Full artifact verification passes with 0 failures: `tsc pass, vitest pass, 35 level routes, /, /map, and /planets, bundled media (full — out/ inspected)`.

### 2. Import Closure & Vocabulary Guards
- `scripts/check-kids-import-closure.js` visits 438 modules and validates that all 35 MDX files exist in both `ms` and `en` with zero unresolved module specifiers.
- `scripts/check-ms-vocabulary.js` validates all 35 Malay MDX files against forbidden token patterns (`bodil`, `bedtime`, `superhero`, bare `level`, English residuals), passing with 0 errors.

### 3. Speech Synthesis & Accessible Read-Aloud
- Unit tests in `speech-engine.test.ts`, `speech-ui.test.tsx`, and `speech-header.test.tsx` verify Web Speech API discovery, fallback behavior, volume ducking, and UI triggers.
- All tests pass 100% green without browser audio leaks.

## Open Questions (RESOLVED)
1. Are there any missing routes or dangling links in `out/`?
   - *RESOLVED:* All 35 level slugs and top-level pages (`/`, `/map`, `/planets`) are fully verified in `out/`.
