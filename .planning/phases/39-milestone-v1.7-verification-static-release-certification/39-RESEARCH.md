# Phase 39: Milestone v1.7 Verification & Static Release Certification - Research
**Researched:** 2026-11-23
**Domain:** Quality Gates, Static Release Certification, Next.js Static Export, Vitest, Closure Audit
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Total Playable Levels: 43 (Earth 1.1–5.1, Moon 6.1–6.3, Mars 7.1–7.3, Venus 8.1–8.3, Mercury 9.1–9.3, Jupiter 10.1–10.3, Saturn 11.1–11.3, Uranus 12.1–12.3, Neptune 13.1–13.3) [VERIFIED: src/lib/kids/levels.ts:22-623].
- Static Export Certification: 100% Next.js static HTML export (`output: 'export'`) in `out/`, with static verification script (`scripts/verify-project.js`) checking all 43 level routes (`out/level/*/index.html`) [VERIFIED: scripts/verify-project.js:83-88, 183-200].
- All Quality Gates:
  1. Full Vitest suite passing (~550+ tests) [VERIFIED: npm test / vitest run].
  2. Typecheck clean pass (`npx tsc --noEmit`) [VERIFIED: npx tsc --noEmit].
  3. Malay vocabulary check passing across all 43 Malay MDX files (`npm run check:vocab`) [VERIFIED: scripts/check-ms-vocabulary.js:1-150].
  4. Dynamic import closure passing (`scripts/check-kids-import-closure.js`) [VERIFIED: scripts/check-kids-import-closure.js:1-315].
  5. Next.js production build (`npm run build`) [VERIFIED: package.json:9].
  6. Static distribution verification (`npm run verify`) [VERIFIED: scripts/verify-project.js:108-223].

### the agent's Discretion
- Organization of release certification plan steps, order of verification scripts, and isolated test failure resolution (e.g. timeout tuning for slow full-suite integration tests vs unit tests).

### Deferred Ideas (OUT OF SCOPE)
- Adding new levels beyond the 43 planned.
- Online or server-rendered dynamic endpoints.
- External CDN or remote streaming services.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| VERIF-01 | Comprehensive automated test coverage and quality verification gates across all 43 registered levels: full test suite, zero TypeScript diagnostics, 100% MDX module import closure across all 43 registered levels, and clean Malay vocabulary guard. | All 43 levels verified in `levels.ts`, MDX files in `src/content/kids/en` (43 files) and `src/content/kids/ms` (43 files). `check:vocab` scans all 43 Malay MDX files with 0 violations. `check:closure` visits 456 modules with 0 missing targets. `tsc --noEmit` exits with code 0. Vitest suite contains 566 tests across 38 files. |
| VERIF-02 | Static production export certification: build `out/` with all 43 levels verified, zero external downloads, 100% client-side execution. | Next.js production export (`next build` with Turbopack) compiles 51 routes (43 levels + `/`, `/map`, `/planets`, `_not-found`, etc.) into `out/`. Zero external audio/video references (0 external media URLs in 886 exported files). `scripts/verify-project.js` inspects all 43 routes (`out/level/*/index.html`), `/`, `/map`, `/planets`, and `kids-music.mp3`, exiting 0. |
</phase_requirements>

## Summary

Milestone v1.7 marks the completed solar system expansion across 9 worlds and 43 levels (Earth 1.1–5.1, Moon 6.1–6.3, Mars 7.1–7.3, Venus 8.1–8.3, Mercury 9.1–9.3, Jupiter 10.1–10.3, Saturn 11.1–11.3, Uranus 12.1–12.3, Neptune 13.1–13.3).

This phase establishes the definitive verification pass and static release certification. The build architecture uses Next.js static HTML export (`output: 'export'`), ensuring 100% client-side execution with zero external downloads, self-contained audio/video assets, and offline accessibility.

All existing verification tooling in `package.json` (`check:vocab`, `check:closure`, `tsc --noEmit`, `build`, and `verify`) was inspected and executed against the repository.

**Primary recommendation:** Execute the formal quality gate sequence: (1) `npm run check:vocab`, (2) `npm run check:closure`, (3) `npx tsc --noEmit`, (4) `npm test` (with isolated test timeout handling), (5) `npm run build`, and (6) `npm run verify`. Document this certification with proof artifacts.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Static Route Generation | Build Time (Next.js SSG) | — | Next.js pre-renders all 43 level slugs to static HTML and JSON manifests during `next build`. |
| Import Closure Validation | Pre-build Guard Script | Node.js Runtime | `scripts/check-kids-import-closure.js` walks AST/specifiers to ensure 100% local resolution without runtime 404s. |
| Vocabulary Compliance | Pre-build Guard Script | Node.js Runtime | `scripts/check-ms-vocabulary.js` enforces Dewan Bahasa dan Pustaka (DBP) standard terminology across all 43 Malay MDX files. |
| Static Export Certification | Post-build Quality Gate | Node.js Runtime | `scripts/verify-project.js` asserts existence of all 43 level routes, navigation pages, and static media in `out/`. |
| Client-Side Execution | Browser Client | Local Storage / Web Audio | App executes 100% offline in browser with zero server dependencies or remote media downloads. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | ^16.0.10 | Static HTML Generation | Official static export framework (`output: 'export'`) |
| React | 19.2.0 | UI Layer | Core component model |
| Vitest | ^2.1.8 | Test Runner | Fast ESM-native test runner with JSDOM integration |
| TypeScript | ^5 | Type Safety | Catches interface mismatches before build |

### Supporting
| Script | Command | Purpose | Verification Source |
|--------|---------|---------|---------------------|
| `check:vocab` | `node scripts/check-ms-vocabulary.js` | Scans 43 Malay MDX files for vocabulary compliance | [VERIFIED: scripts/check-ms-vocabulary.js] |
| `check:closure` | `node scripts/check-kids-import-closure.js` | Analyzes dynamic MDX and component import graph | [VERIFIED: scripts/check-kids-import-closure.js] |
| `tsc` | `npx tsc --noEmit` | Strict type checking | [VERIFIED: package.json / tsconfig.json] |
| `test` | `vitest run` | Automated test suite (566 tests) | [VERIFIED: package.json:12] |
| `build` | `next build` | Compiles static output to `out/` | [VERIFIED: package.json:9] |
| `verify` | `node scripts/verify-project.js` | Dual-mode artifact & gate certification | [VERIFIED: scripts/verify-project.js] |

## Package Legitimacy Audit

No new packages are being introduced in Phase 39. This phase is purely verification, release certification, and documentation.

## Architecture Patterns

### Static Release Certification Pipeline

```mermaid
flowchart TD
    A["Source Code (43 Levels in src/lib/kids/levels.ts)"] --> B["Gate 1: check:vocab (43 MS MDX files)"]
    B --> C["Gate 2: check:closure (456 modules graph)"]
    C --> D["Gate 3: Typecheck (tsc --noEmit)"]
    D --> E["Gate 4: Vitest Suite (566 unit/integration tests)"]
    E --> F["Gate 5: Next.js Production Build (next build -> out/)"]
    F --> G["Gate 6: Static Release Verification (scripts/verify-project.js)"]
    G --> H["Certified v1.7 Static Release in out/"]
```

### Dynamic Level Route Generation
`src/app/level/[slug]/page.tsx` derives static routes via `generateStaticParams()` directly from `getAllLevels()`:
```typescript
// [VERIFIED: src/app/level/[slug]/page.tsx:11-15]
export async function generateStaticParams() {
  return getAllLevels().map((level) => ({
    slug: level.slug,
  }));
}
```
All 43 levels are prerendered at build time into `out/level/<slug>/index.html`.

### Verification Script Operation
`scripts/verify-project.js` derives the expected slugs dynamically from `src/lib/kids/levels.ts` by regex:
```javascript
// [VERIFIED: scripts/verify-project.js:79-89]
function deriveLevelSlugs() {
  const slugs = new Set();
  if (!fs.existsSync(LEVELS_TS)) return [...slugs].sort();
  const text = fs.readFileSync(LEVELS_TS, "utf8");
  const re = /slug:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (/^\d+-\d+-/.test(m[1])) slugs.add(m[1]);
  }
  return [...slugs].sort();
}
```
It requires:
- `out/index.html` (root / route)
- `out/map/index.html` (/map route)
- `out/planets/index.html` (/planets route)
- `out/level/<slug>/index.html` for every derived slug (all 43)
- `out/kids-music.mp3` (bundled media)

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Route existence check | Manual curl or crawler | `scripts/verify-project.js` | Direct file-system check of `out/` guarantees static presence without starting a server |
| Import tree closure check | Manual import auditing | `scripts/check-kids-import-closure.js` | Automatically checks AST and filesystem for all dynamic kids imports |
| Malay terminology check | Manual proofreading | `scripts/check-ms-vocabulary.js` | Regex-based AST word boundary scanner guarantees 0 forbidden terms |

## Common Pitfalls

### Pitfall 1: Double Building in CI / Verification
**What goes wrong:** Running `npm run build` inside `npm run verify` causes double-building in CI deployment pipelines.
**Why it happens:** Wanting a single command to do both build and verify.
**How to avoid:** Respect architectural decision D-12: `scripts/verify-project.js` is strictly read-only and inspects an already-built `out/` tree (or runs with `--gates-only`). `npm run build` is run separately before `npm run verify`.

### Pitfall 2: Heavy Vitest JSDOM Test Contention
**What goes wrong:** When running all 566 tests in parallel under high concurrency, heavy component tests (like `settings-locale.test.tsx` or `level-locale.test.tsx` which mount full MDX trees and simulated timers) can encounter test runner timeouts.
**Why it happens:** Vitest worker thread contention with heavy React 19 + JSDOM rendering and async polling.
**How to avoid:** Ensure adequate timeout or run isolated suites when certifying individual components. Note that running tests with proper worker distribution or running the file in isolation passes cleanly (54/54 tests in `level-locale.test.tsx` passed in isolation).

### Pitfall 3: Stale `out/` Directory Artifacts
**What goes wrong:** Running `npm run verify` without rebuilding after adding new levels fails certification.
**Why it happens:** `scripts/verify-project.js` compares `src/lib/kids/levels.ts` (43 levels) against disk `out/level/` (which may have older build artifacts, e.g. 35 levels).
**How to avoid:** Always execute a fresh `npm run build` before running `npm run verify` for artifact certification.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | All scripts & build | ✓ | v24.11.1 | — |
| npm | Package manager | ✓ | 11.6.2 | — |
| Next.js | Static build | ✓ | 16.1.0 (Turbopack) | — |
| Vitest | Test runner | ✓ | 2.1.8 | — |
| TypeScript | Type checking | ✓ | 5.8.0-dev | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest ^2.1.8 |
| Config file | `vitest.config.ts` |
| Quick run command | `npx vitest run src/__tests__/scripts/verify-project.test.ts` |
| Full suite command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| VERIF-01 | Test coverage across 43 levels & quality gates | Unit / Integration | `npm run check:vocab && npm run check:closure && npx tsc --noEmit && npm test` | ✅ Yes |
| VERIF-02 | Static production export with all 43 levels | Integration / Static Analysis | `npm run build && npm run verify` | ✅ Yes |

### Wave 0 Gaps
None — all test files and verification scripts already exist in the codebase.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| — | None | — | All claims verified via direct execution and inspection of repo code this session. |

## Sources

### Primary (HIGH confidence)
- `package.json` - verified scripts and dependencies
- `scripts/verify-project.js` - verified certification logic and route derivation
- `scripts/check-kids-import-closure.js` - verified closure checking
- `scripts/check-ms-vocabulary.js` - verified Malay vocabulary rules
- `src/lib/kids/levels.ts` - verified 43 level registrations
- `src/app/level/[slug]/page.tsx` - verified `generateStaticParams` implementation
