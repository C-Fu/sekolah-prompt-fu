# Phase 36: Inner Planets Tahun 3 KSSR Curricula - Validation

## Validation Strategy
Automated verification commands for Phase 36:
1. `npm test src/__tests__/kids/subject-lessons-stages.test.ts` - Vitest test suite ensuring all 8 newly authored MDX files across inner planets conform to 7 canonical stages and valid `<LevelComplete>` widgets.
2. `npm run check:vocab` - Strict Malay vocabulary compliance check across all Malay lesson files in `src/content/kids/ms/`.
3. `npx tsc --noEmit` - TypeScript compilation check.

## Validation Commands
```bash
npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts
npm run check:vocab
npx tsc --noEmit
```
