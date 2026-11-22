---
phase: "33"
slug: "planetary-hud-feature-2-wiring-level-routing"
status: draft
nyquist_compliant: true
wave_0_complete: true
created: "2026-11-22"
---

# Phase 33 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest (v2.1.9) |
| **Config file** | vitest.config.ts |
| **Quick run command** | `npx vitest run src/__tests__/kids/section-titles.test.ts src/__tests__/kids/planetary-hud.test.tsx` |
| **Full suite command** | `npm test && node scripts/check-ms-vocabulary.js && node scripts/check-kids-import-closure.js` |
| **Estimated runtime** | ~8 seconds |

---

## Sampling Rate

- **After every task commit:** Run quick command: `npx vitest run src/__tests__/kids/section-titles.test.ts src/__tests__/kids/planetary-hud.test.tsx`
- **After every plan wave:** Run full suite: `npm test && node scripts/check-ms-vocabulary.js && node scripts/check-kids-import-closure.js`
- **Before `/gsd-verify-work`:** Full suite green with 0 errors, 100% test pass rate
- **Max feedback latency:** 10 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 33-01-01 | 01 | 1 | NAV-02 | — | Validated level registry expansion | unit | `npx vitest run src/__tests__/kids/levels.test.ts` | ❌ Wave 0 | ⬜ pending |
| 33-01-02 | 01 | 1 | NAV-02 | — | Closed dynamic import closure & static params | integration | `npx vitest run src/__tests__/kids/level-locale.test.tsx` | ✅ | ⬜ pending |
| 33-01-03 | 01 | 1 | NAV-02 | — | Exact 7-stage title parity across 35 MDX files | unit | `npx vitest run src/__tests__/kids/section-titles.test.ts` | ✅ | ⬜ pending |
| 33-02-01 | 02 | 2 | NAV-01 | T-11-03 | Closed internal route allowlist with query validation | unit | `npx vitest run src/__tests__/kids/planets.test.ts src/__tests__/kids/lesson-origin.test.ts` | ✅ | ⬜ pending |
| 33-02-02 | 02 | 2 | NAV-01 | — | Feature 2 button active & Year 2 badge rendered | unit | `npx vitest run src/__tests__/kids/planetary-hud.test.tsx` | ✅ | ⬜ pending |
| 33-02-03 | 02 | 2 | NAV-01, NAV-02 | — | Bidirectional origin & world restoration | integration | `npx vitest run src/__tests__/kids/planetary-explorer.test.tsx src/__tests__/kids/level-complete-origin.test.tsx` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/__tests__/kids/levels.test.ts` — New dedicated unit test file testing `getAllLevels()`, Option A sequential progression, `getAdjacentLevels()`, `getLevelBySlug()`, `getTotalLevels() === 35`, and header counter parity.

---

## Manual-Only Verifications

All phase behaviors have automated verification.

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references (`src/__tests__/kids/levels.test.ts`)
- [x] No watch-mode flags
- [x] Feedback latency < 10s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** approved 2026-11-22
