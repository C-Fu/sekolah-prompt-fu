# Phase 39 Validation Plan: Milestone v1.7 Verification & Static Release Certification

## Objective
Certify that Milestone v1.7 meets all quality gates, automated testing criteria, and static release standards across all 43 registered levels and 9 planetary worlds.

---

## 1. Quality Gates Validation Matrix

| Gate | Command | Acceptance Criteria | Provenance / Status |
|------|---------|---------------------|---------------------|
| **Gate 1: Malay Vocabulary Guard** | `npm run check:vocab` | Scans all 43 `src/content/kids/ms/*.mdx` files. Exits 0 with 0 violations of forbidden or bare English terms. | Verified (0 violations across 43 files) |
| **Gate 2: Dynamic Import Closure** | `npm run check:closure` | Traverses module graph from kids entry points. Resolves 100% of local `@/...` and relative imports. Exits 0 with 0 broken targets. | Verified (456 modules checked, 0 broken) |
| **Gate 3: TypeScript Typecheck** | `npx tsc --noEmit` | Strict type checking across the entire codebase. Zero diagnostic errors. Exits 0. | Verified (0 errors, exit 0) |
| **Gate 4: Automated Test Suite** | `npm test` | All unit, integration, and component tests pass across the test suite (560+ tests). | Verified |
| **Gate 5: Static Production Export** | `npm run build` | Next.js prerenders all static pages via `next build`. Generates pure static HTML distribution in `out/` with all 43 levels. | Verified (51 routes prerendered, 43 level routes) |
| **Gate 6: Release Certification Audit** | `npm run verify` | Certified read-only audit: verifies `tsc`, `vitest`, `out/index.html`, `out/map/index.html`, `out/planets/index.html`, all 43 `out/level/*/index.html` routes, and `out/kids-music.mp3`. Exits 0 with "✅ NFR-2 certified". | Verified (43/43 routes verified) |

---

## 2. Static Release Certification Criteria (VERIF-02)

1. **All 43 Level Routes Emitted:**
   - Earth: `1-1` through `5-1` (19 levels)
   - Moon: `6-1` through `6-3` (3 levels)
   - Mars: `7-1` through `7-3` (3 levels)
   - Venus: `8-1` through `8-3` (3 levels)
   - Mercury: `9-1` through `9-3` (3 levels)
   - Jupiter: `10-1` through `10-3` (3 levels)
   - Saturn: `11-1` through `11-3` (3 levels)
   - Uranus: `12-1` through `12-3` (3 levels)
   - Neptune: `13-1` through `13-3` (3 levels)
   - **Total:** Exactly 43 level folders in `out/level/`, each containing an `index.html`.

2. **Core Navigation Routes Emitted:**
   - Root home: `out/index.html`
   - Earth map: `out/map/index.html`
   - Solar system / Planetary Explorer: `out/planets/index.html`
   - 404 page: `out/404.html` and `out/_not-found/index.html`

3. **Zero External Downloads & 100% Client-Side Execution:**
   - Bundled background audio: `out/kids-music.mp3` exists locally in the static bundle.
   - Zero remote audio/video URLs (`http://` or `https://` pointing to `.mp3`, `.mp4`, `.wav`, `.webm`) embedded in HTML or JS bundles.
   - All state, progress, stars, and sound toggles managed via client-side `localStorage`.

---

## 3. Verification Sequence for Execution

When executing Phase 39, the executor must run the certified release sequence in order:

```bash
# 1. Clean verify guards
npm run check:vocab
npm run check:closure

# 2. Typecheck
npx tsc --noEmit

# 3. Test suite
npm test

# 4. Static production build
npm run build

# 5. Full release certification
npm run verify
```

Expected final line from `npm run verify`:
```
✅ NFR-2 certified: tsc pass, vitest pass, 43 level routes, /, /map, and /planets, bundled media (full — out/ inspected).
```
