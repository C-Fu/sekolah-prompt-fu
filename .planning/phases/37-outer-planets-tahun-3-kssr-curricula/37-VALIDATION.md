# Phase 37: Outer Planets Tahun 3 KSSR Curricula - Validation

## Validation Strategy
Automated verification commands for Phase 37:
1. `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` — Vitest test suite ensuring all 8 newly authored MDX files across outer planets conform to 7 canonical stages and valid `<LevelComplete>` widgets (expanding from 120 to 144 test cases across 24 lessons).
2. `node scripts/check-ms-vocabulary.js` — Strict Malay vocabulary compliance check across all Malay lesson files in `src/content/kids/ms/`.
3. `npx tsc --noEmit` — TypeScript compilation check.

## Validation Commands
```bash
npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts
node scripts/check-ms-vocabulary.js
npx tsc --noEmit
```

## Success Gates
- [ ] All 4 slugs registered in `src/__tests__/kids/subject-lessons-stages.test.ts`:
  - `10-3-sains-haiwan-gigi-tumbuhan`
  - `11-3-sejarah-kawasan-pemimpin`
  - `12-3-rbt-algoritma-litar-elektrik`
  - `13-3-psv-media-campuran-corak`
- [ ] All 8 MDX files present on disk (4 in `src/content/kids/ms/`, 4 in `src/content/kids/en/`).
- [ ] Each lesson contains at least 7 distinct `<Section>` elements.
- [ ] Each lesson terminates with `<LevelComplete levelSlug="..." stars={3} />`.
- [ ] Zero Malay vocabulary violations detected by `scripts/check-ms-vocabulary.js`.
- [ ] Zero TypeScript compiler errors with `npx tsc --noEmit`.
