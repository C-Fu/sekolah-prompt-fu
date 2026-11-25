# Project Research Summary: Milestone v1.8

**Milestone:** v1.8 — Complete KSSR Primary Curriculum (Tahun 4–6) & Celestial Cartography  
**Status:** Completed  
**Synthesized:** 2026-11-25

---

## Key Findings

### 1. Stack & Infrastructure (STACK.md)
- **Zero New Dependencies:** All functionality builds on existing Next.js static export (`output: 'export'`), React 19, Three.js (`three`), and Web Audio/Speech APIs.
- **Route Scalability:** Scaling static level routes from 43 to 67 operates reliably within Node.js memory limits and bundle budgets using existing dynamic per-level lazy imports (`src/lib/kids/level-content.ts`).
- **Static Export Certification:** All 67 level routes prerender clean static HTML files to `out/level/[slug]/index.html`.

### 2. Pedagogical Features & Content Landscape (FEATURES.md)
- **24 New Interactive Lessons (48 MDX files in BM & EN):** Covers Tahun 4, Tahun 5, and Tahun 6 across all 8 celestial worlds:
  - **Bulan (BM):** Ayat Majmuk & Peribahasa (Thn 4), Penulisan Karangan & Wacana (Thn 5), Bahasa Kiasan & Tatabahasa Lanjutan (Thn 6).
  - **Marikh (English):** Past Continuous & Adverbs (Thn 4), Conditionals & Persuasive Writing (Thn 5), Idiomatic Expressions & Critical Analysis (Thn 6).
  - **Zuhrah (Matematik):** Pecahan & Perpuluhan (Thn 4), Peratus & Nisbah (Thn 5), Koordinat & Kebolehjadian (Thn 6).
  - **Utarid (Moral):** Hormat & Tanggungjawab Komuniti (Thn 4), Keadilan & Keberanian Moral (Thn 5), Integriti & Global Citizenship (Thn 6).
  - **Musytari (Sains):** Sifat Bahan & Fotosintesis (Thn 4), Tenaga & Sistem Suria (Thn 5), Mikroorganisma & Daya Geseran (Thn 6).
  - **Zuhal (Sejarah):** Zaman Prasejarah & Kerajaan Melayu Awal (Thn 4), Tokoh Terbilang & Kedaulatan (Thn 5), Pembentukan Malaysia & Kemakmuran (Thn 6).
  - **Uranus (RBT):** Pengaturcaraan Asas & Scratch (Thn 4), Reka Bentuk Elektrik & Akuaponik (Thn 5), Robotik & Pengaturcaraan Mikropengawal (Thn 6).
  - **Neptun (PSV):** Kolaj & Cetakan (Thn 4), Catan & Mobail (Thn 5), Arca Stabil & Seni Digital (Thn 6).
- **Interactive 7-Stage Architecture:** Retains canonical `<Section>` structure with interactive widgets (`WordPredictor`, `DragDropPrompt`, `MagicWords`, `PromptDoctor`, `<LevelComplete>`), ramping up to upper-primary KBAT prompt constraints.
- **Cartographic Landmark Mapping:** Activates Features 4, 5, and 6 across all 8 celestial bodies with authentic geographical coordinates. Feature 7 remains reserved as the Capstone Boss ("Cabaran Unggul").

### 3. Architecture & Integration (ARCHITECTURE.md)
- **Level Registry Expansion:** `src/lib/kids/levels.ts` expanded with levels `[worldId].4`, `[worldId].5`, and `[worldId].6` for Worlds 6 through 13.
- **Content Loaders & Section Titles:** Synchronized across `src/lib/kids/level-content.ts` and `src/lib/kids/section-titles.ts` with strict bilingual zero-silent-fallback safety.
- **HUD Telemetry Activation:** `src/components/kids/planets/planetary-hud.tsx` updated with Tahun 4 (Blue/Indigo), Tahun 5 (Purple/Violet), and Tahun 6 (Rose/Crimson) badge badges and direct mission launch buttons triggering 3D cosmic warp transitions.

### 4. Pitfalls & Prevention Strategies (PITFALLS.md)
- **Malay Vocabulary Guard Compliance:** Upper primary technical loanwords (e.g. "algoritma", "mikrofon", "sumber primer") must adhere strictly to verified DBP/KSSR spellings without triggering English residual blockers.
- **Registry Synchronization Cascades:** Maintain atomic registration across all 6 registry points to prevent hydration mismatches or `undefined` navigation exceptions.
- **Pacing & Text Density:** Maintain child-friendly conversational pacing; avoid wall-of-text reading passages by leveraging interactive prompt widgets and Peromfu voiceover narration.

---

## Implications for Roadmap

The 24 lessons and cartography activation should be structured into clear sequential waves:
1. **Infrastructure & Cartography:** Activate Features 4–6 in `planets.ts` and `planetary-hud.tsx`, adding level slots and HUD badges.
2. **Tahun 4 Expansion:** Author 8 KSSR Year 4 lessons (16 MDX files) for all 8 worlds; register and verify.
3. **Tahun 5 Expansion:** Author 8 KSSR Year 5 lessons (16 MDX files) for all 8 worlds; register and verify.
4. **Tahun 6 Expansion:** Author 8 KSSR Year 6 lessons (16 MDX files) for all 8 worlds; register and verify.
5. **Static Release Certification:** Run full verification suite across all 67 prerendered static routes in `out/`.

---

## Sources
- `src/lib/kids/planets.ts` (Geological coordinates and feature schema)
- `src/lib/kids/levels.ts` (Static level progression registry)
- `scripts/verify-project.js` (Release verification pipeline)
- Malaysian Ministry of Education (MOE) KSSR Semakan DSKP standards
