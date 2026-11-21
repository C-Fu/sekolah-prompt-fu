---
phase: "32"
slug: "outer-planets-tahun-2-kssr-curriculum-authoring"
status: draft
nyquist_compliant: true
wave_0_complete: true
created: "2026-11-21"
---

# Phase 32 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest |
| **Config file** | vitest.config.ts |
| **Quick run command** | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` |
| **Full suite command** | `npm test && node scripts/check-ms-vocabulary.js` |
| **Estimated runtime** | ~6 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`
- **After every plan wave:** Run `npm test && node scripts/check-ms-vocabulary.js`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 10 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 32-01-01 | 01 | 1 | CURR-OUT-01 | — | N/A | unit | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "10-2-sains-deria-tumbesaran"` | ✅ | ⬜ pending |
| 32-01-02 | 01 | 1 | CURR-OUT-02 | — | N/A | unit | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "11-2-sejarah-sekolah-komuniti"` | ✅ | ⬜ pending |
| 32-02-01 | 02 | 2 | CURR-OUT-03 | — | N/A | unit | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "12-2-rbt-alatan-cantuman"` | ✅ | ⬜ pending |
| 32-02-02 | 02 | 2 | CURR-OUT-04, CURR-OUT-05 | — | N/A | unit | `node scripts/check-ms-vocabulary.js && npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements.

---

## Manual-Only Verifications

All phase behaviors have automated verification.

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 10s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** approved 2026-11-21
