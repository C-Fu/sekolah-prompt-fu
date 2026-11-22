# Phase 34: Milestone Verification & Static Release Certification - Validation

## Validation Strategy
Automated verification gates:
1. `npx tsc --noEmit` - TypeScript type checking.
2. `npm test` - Vitest test suite across 36 test files.
3. `npm run check:closure` - Kids module import closure across 35 lessons.
4. `npm run check:vocab` - Strict Malay vocabulary compliance across 35 lessons.
5. `npm run build` - Next.js static production export (`output: 'export'`).
6. `npm run verify` - NFR-2 full artifact certification.

## Validation Commands
```bash
npm run check:closure
npm run check:vocab
npm run verify
```
