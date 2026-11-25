# Technology Stack: Milestone v1.8 (Complete KSSR Primary Curriculum Tahun 4–6 & Celestial Cartography)

**Project:** Sekolah Prompt-Fu  
**Milestone:** v1.8 (Complete KSSR Primary Curriculum Tahun 4–6 & Celestial Cartography)  
**Researched:** 2026-11-25  
**Overall Verdict:** **ZERO new external dependencies.** All 24 new lessons (48 bilingual MDX files), static route expansion (scaling from 43 to 67 routes), and Features 4–6 cartography activations are implemented using existing project infrastructure, dynamic import loaders, and verification gates.

---

## Executive Recommendation

For Milestone v1.8, **no new npm packages or runtime dependencies are required.**

1. **Static Export Scalability:** Next.js static export (`output: 'export'`) scales smoothly from 43 to 67 static level routes (`out/level/[slug]/index.html`). Dynamic lazy loading via `src/lib/kids/level-content.ts` splits each MDX lesson into isolated client chunks, keeping initial bundle size minimal and avoiding memory overflow during build.
2. **Pedagogical & Content Authoring Pipeline:** 24 new lessons (Tahun 4, 5, 6 across 8 worlds = 48 MDX files in `src/content/kids/ms/` and `src/content/kids/en/`) use established interactive widgets (`<Section>`, `<LevelComplete>`, `WordPredictor`, `DragDropPrompt`, `MagicWords`, `PromptDoctor`).
3. **Planetary Cartography & HUD:** Features 4, 5, and 6 are activated across all 8 celestial bodies in `src/lib/kids/planets.ts` and `src/components/kids/planets/planetary-hud.tsx`, maintaining Feature 7 reserved for the Capstone Boss.
4. **Verification & Quality Assurance:** `npm run check:closure`, `npm run check:vocab`, and `npm run verify` (`scripts/verify-project.js`) ensure 100% static export integrity, zero TypeScript/ESLint regressions, and zero Malay vocabulary violations.

---

## Core Framework & Infrastructure

| Technology | Current Version | Role in v1.8 | Notes |
|------------|-----------------|--------------|-------|
| Next.js | 15.1.3 | Static Site Generation (`output: 'export'`) | Handles 67 prerendered static routes |
| React | 19.0.0 | UI Component Architecture | Interactive client-side widgets |
| Three.js | ^0.187.0 | 3D Solar System & Planetary Cartography | Renders Features 4–6 on all 8 celestial spheres |
| Tailwind CSS | ^3.4.1 | Styling & Responsive Layout | Allo typography and planet palettes |
| MDX Pipeline | @next/mdx ^15.1.3 | Interactive Lesson Content | 48 new bilingual MDX files |
| Web Speech API | Native Browser | Bilingual Voiceover Narration | Reads aloud dialogue and prompt instructions |
| Web Audio API | Native Browser | SFX & Audio Engine | Sound feedback for interactive widgets |

---

## Verification Pipeline & Quality Gates

- `npm run check:closure` (Module import closure across all levels)
- `npm run check:vocab` (Bilingual Malay vocabulary guard)
- `npm run test` (Vitest test suite)
- `npm run build` (`next build` static export to `out/`)
- `node scripts/verify-project.js` (Route & asset certification)
