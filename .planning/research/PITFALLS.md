# Domain Pitfalls: KSSR Primary Curriculum (Tahun 4–6) & Celestial Cartography Scaling

**Domain:** High-Volume Bilingual MDX Authoring, Static Route Scaling, and Planetary Cartography Activation (Tahun 4–6 / 24 Lessons / 48 MDX Files)  
**Researched:** 2026-11-25  
**Overall Confidence:** HIGH (Verified against Next.js static export build contracts, MDX AST parser limits, Three.js 3D cartography math, Vitest test execution times, and automated Malay vocabulary / closure guards)

---

## Executive Overview

Scaling Sekolah Prompt-Fu to complete the upper primary KSSR curriculum (Tahun 4, 5, and 6) across all 8 celestial worlds requires authoring **24 new prompt-learning lessons** (8 worlds $\times$ 3 years) delivered as **48 individual MDX files** (24 in English `en`, 24 in Bahasa Melayu `ms`). This milestone scales total registered lesson routes from 43 to 67, activates Features 4, 5, and 6 across all planetary bodies, and integrates advanced upper-primary KBAT prompt-engineering competencies (data tables, step-by-step algorithms, historical debate framing, ethical constraints).

While lower-primary content (Tahun 1–3) focused on basic words, simple categorization, and single-turn prompt tweaks, Tahun 4–6 introduces systemic complexity:
1. **High-Volume MDX Parsing & Static Generation Bottlenecks:** Tripling the MDX asset surface tests Next.js static page compilation limits, memory usage during `next build`, and client dynamic chunk splitting.
2. **Pedagogical Shift to Upper Primary KBAT & Prompt Complexity:** Older students engage in complex multi-constraint prompting, which tempts authors into writing long passive reading passages or un-evaluatable open text inputs that break gamified progression.
3. **Rigid Registry & Type Synchronization Cascades:** Each new lesson must be synchronously registered across 6 separate TypeScript tables (`levels.ts`, `level-content.ts`, `section-titles.ts`, `planets.ts`, `en.json`, `ms.json`). A single missed entry breaks runtime hydration or throws unhandled `undefined` exceptions during 3D HUD inspection.
4. **Automated Malay Vocabulary Guard & Loanword Collision:** Upper primary subjects (Sains, RBT, Sejarah) introduce dozens of technical English loanwords (e.g., "algoritma", "reka bentuk", "mikrofon", "sumber primer", "sudut") which risk triggering CI guard rules or slipping into illicit English residuals.

---

## Critical Pitfalls

Mistakes that cause build failures, static export aborts, severe hydration mismatches, broken level progression, or CI quality gate blocks.

---

### Pitfall 1: Desynchronized Hexagonal Registration Cascade (The 6-Registry Desync)

**What goes wrong:**  
A developer authors a new lesson MDX file (e.g., `src/content/kids/en/10-4-sains-sistem-suria.mdx`), but the static build crashes with `Error: getAdjacentLevels returned undefined`, the 3D HUD shows a dead button, or navigating to `/level/10-4-sains-sistem-suria` throws a client-side 404.

**Why it happens:**  
Sekolah Prompt-Fu operates a zero-backend, 100% static architecture where level metadata is not stored in a dynamic database, but partitioned across **6 interconnected, rigid registries**:
1. `src/lib/kids/levels.ts`: Array definition in `worlds[worldIndex].levels` (defines slug, titleKey, descriptionKey, world, levelNumber, concepts).
2. `src/lib/kids/level-content.ts`: Dynamic import maps (`L_en__*` and `L_ms__*`) mapped in `levelContentMap.en` and `levelContentMap.ms`.
3. `src/lib/kids/section-titles.ts`: Canonical 7-stage section titles and descriptions for both `en` and `ms`.
4. `src/lib/kids/planets.ts`: Feature activation (`hasMission: true`, `missionSlug: "..."`) inside `PLANET_WORLDS[i].features`.
5. `messages/en.json`: UI i18n bundle keys (`kids.levels.<slug_key>.title` and `.description`).
6. `messages/ms.json`: Exact mirror of the i18n bundle keys in Bahasa Melayu.

Omitting any one of these 6 connections creates silent failures:
- Missing in `levels.ts`: `generateStaticParams()` ignores the route; `out/level/[slug]/index.html` is not generated.
- Missing in `level-content.ts`: Route builds, but clicking into the lesson produces an infinite spinner or crashes `LevelContentWrapper`.
- Missing in `section-titles.ts`: Progression bar dots render without tooltips or screen-reader labels, failing accessibility audits (`CLAR-02`).
- Missing in `planets.ts`: The planetary telemetry card displays `"No mission available for this region yet"` even though the MDX exists.
- Missing in `ms.json`: `npm run check:translations` fails in CI.

**Consequences:**  
- Broken GitHub Actions deployment (`npm run verify` fails).
- Static 404 errors on GitHub Pages.
- Navigation deadlock where a child completes a level but `getAdjacentLevels()` cannot find the next lesson, trapping them on the completion modal.

**Prevention:**  
1. **Automated Registration Checklist / Codegen Script:** Introduce a strict scaffolding script (`npm run scaffold:level <slug>`) or follow an atomic checklist test that asserts 1:1 symmetry across all 6 files before authoring content.
2. **Symmetry Unit Test Enforcement:** Add a parameterized test in `src/__tests__/kids/levels.test.ts` that asserts:
   ```typescript
   for (const level of getAllLevels()) {
     expect(levelContentMap.en[level.slug]).toBeDefined();
     expect(levelContentMap.ms[level.slug]).toBeDefined();
     expect(sectionTitles[level.slug]).toBeDefined();
     expect(findPlanetFeatureByMissionSlug(level.slug)).toBeDefined();
   }
   ```
3. **Phased Batching by Year:** Do not write all 24 lessons at once. Commit and verify Year 4 (8 lessons), then Year 5 (8 lessons), then Year 6 (8 lessons).

**Detection:**  
- Run `node scripts/check-kids-import-closure.js`. If any MDX file is orphaned, closure check reports an error.
- Run `npm test -- src/__tests__/kids/levels.test.ts` immediately after editing registries.

---

### Pitfall 2: Memory Exhaustion and Next.js Worker Timeout during Static Export (`out/`)

**What goes wrong:**  
Adding 48 MDX files brings the total MDX lesson count from 43 to 67 (plus other static pages = over 70 statically exported HTML pages). During `npm run build` (`next build && next export`), the static export process freezes, spikes Node.js memory beyond 2GB, or fails with:
`Worker process exited with code 137 (OOM / Out of Memory)` or `Export encountered errors on following paths: /level/[slug]`.

**Why it happens:**  
Next.js `@next/mdx` compiler compiles MDX files into JavaScript ASTs during static generation. If MDX components are imported eagerly or if large interactive data structures (e.g., simulation datasets, interactive widgets) are declared top-level within MDX frontmatter or script blocks, worker threads accumulate AST memory that V8 garbage collection cannot reclaim fast enough.

**Consequences:**  
- CI pipeline in GitHub Actions terminates unexpectedly with exit code 137.
- Local developer builds hang or fail on memory-constrained machines.

**Prevention:**  
1. **Strict MDX Component Separation:** Keep MDX files purely declarative. An MDX file should contain only Markdown text, Section tags, and self-contained interactive widget tags:
   ```mdx
   <Section id="1" title="Sistem Suria">
     <PeromfuBubble variant="excited">...</PeromfuBubble>
     <PromptBuilderWidget ... />
   </Section>
   ```
   Never declare complex utility functions, large JSON data objects, or inline Three.js logic inside `.mdx` files.
2. **Dynamic Lazy MDX Loading via `level-content.ts`:** Verify that `level-content.ts` continues to use arrow-wrapped dynamic imports (`() => import(...)`) rather than top-level static imports. This guarantees that Webpack/Turbopack splits each lesson into its own isolated chunk.
3. **Set Node Memory Limits in CI:** Ensure GitHub Actions CI defines `NODE_OPTIONS: "--max_old_space_size=4096"` in workflow files.

**Detection:**  
- Run `npm run build` locally while monitoring process memory via `htop` or Activity Monitor.
- Check bundle size output in `next build` console: individual level chunks should stay below 45 KB.

---

### Pitfall 3: Upper Primary Technical Loanwords Tripping `check-ms-vocabulary.js`

**What goes wrong:**  
A developer finishes authoring an advanced RBT or Science lesson in Bahasa Melayu. Upon running `npm run check:vocab`, CI fails with:
`❌ ms vocabulary/consistency guard failed: bare English content word 'level' or English-residual markers found.`

**Why it happens:**  
`scripts/check-ms-vocabulary.js` enforces strict vocabulary consistency to preserve Malaysian DBP (Dewan Bahasa dan Pustaka) standards and prevent colloquial Manglish or untranslated residual words.
As lessons enter Tahun 4–6, subject matter introduces advanced concepts:
- **Pendidikan Moral / Sejarah:** Discussing "peringkat / aras / aras tinggi / tahap" often leads authors to accidentally type "level" or "tahap level".
- **RBT (Reka Bentuk & Teknologi):** Terms like "coding", "sensor", "input/output", "hardware", "software", "circuit", "algorithm". In KSSR DBP standards, the correct terms are "pengaturcaraan", "penderia", "input/output", "perkakasan", "perisian", "litar", and "algoritma".
- **Sains:** Terms like "gravity", "friction", "energy" must be "graviti", "geseran", "tenaga".
- **Accidental Residual English in `aiThinking` or `expectedOutput`:** Copy-pasting interactive widget templates from English MDX files leaves English placeholder strings in Malay MDX files, which triggers the residual check.

**Consequences:**  
- Failed PR checks on `npm run check:vocab`.
- Inconsistent terminology confuses primary school students learning formal KSSR terminology.
- Re-authoring dozens of files late in the release cycle.

**Prevention:**  
1. **Maintain a Domain Terminology Matrix:** Before authoring Tahun 4–6 content, establish standard KSSR glossaries:
   - *Prompt*: Arahan / Prom
   - *Level / Stage*: Tahap / Peringkat (NEVER use `level` in Malay content)
   - *AI Thinking*: Pemikiran AI
   - *Superhero*: Adiwira
   - *Bedtime*: Sebelum tidur
   - *Debugging / Fix*: Membaiki / Menyahpepijat
2. **Pre-commit Vocabulary Hook:** Run `node scripts/check-ms-vocabulary.js` locally before creating commits.
3. **Audit Residual English Markers:** Never leave `"The cat sat on the mat"` or `"bahasa inggeris"` in Malay interactive widgets.

**Detection:**  
- Execute `node scripts/check-ms-vocabulary.js` after each lesson authoring session.

---

### Pitfall 4: MDX JSX Parsing & Unbalanced Delimiter Breakdowns

**What goes wrong:**  
A developer uses raw mathematical signs (e.g. `<` or `>`), unescaped quotes, or unclosed tags inside MDX content (especially in Matematik Tahun 4–6 for inequality comparisons or RBT pseudocode). The build halts with cryptic Babel/MDX compilation errors:
`SyntaxError: Expected corresponding JSX closing tag for <Section>` or `Unexpected token, expected "}"`.

**Why it happens:**  
In MDX, any bare `<` (e.g. `Jika perimeter < 50 cm`) is treated as the opening of an unclosed JSX element! Similarly, curly braces `{` (e.g. `format JSON: { nama: "Bumi" }`) are parsed as JavaScript expressions. In Tahun 4–6 Mathematics, expressions like `25 < 50` or `1/2 > 1/4` instantly break MDX compilation.

**Consequences:**  
- Entire static export fails.
- Identifying the offending file among 48 new files can take hours if error messages only point to a transpiled Webpack chunk.

**Prevention:**  
1. **Escape Delimiters in Text:**
   - Always wrap mathematical operators in backticks: `` `25 < 50` `` or use HTML entities: `&lt;` and `&gt;`.
   - Wrap sample prompts containing braces or formatting tags in code spans or `<pre><code>`.
2. **Mandatory 7-Section Structure:** Every single KSSR lesson in Sekolah Prompt-Fu strictly requires 7 canonical `<Section>` tags and terminates with `<LevelComplete>`:
   ```mdx
   <Section id="1" title="...">...</Section>
   <Section id="2" title="...">...</Section>
   ...
   <Section id="7" title="...">...</Section>
   <LevelComplete ... />
   ```
3. **Run MDX Linter:** Execute `node scripts/lint-mdx.js` to catch unbalanced braces, missing closing tags, or stray delimiters before compiling.

**Detection:**  
- Run `node scripts/lint-mdx.js`.
- Run `npm run check:closure` to verify AST syntax validity across all MDX files.

---

### Pitfall 5: Planetary Cartography Feature Locking & Coordinate Mismatch (Features 4–6)

**What goes wrong:**  
When clicking on Mars, Jupiter, or Venus in the 3D Solar System view, the province sidebar displays Features 4–6, but:
1. The badge displays `"Tahun undefined"` or the capstone boss badge prematurely.
2. Clicking the region button does not move the 3D camera to the landmark pin, or points to empty black space.
3. Feature 4 unlocks before Year 1–3 are completed, breaking the game's sequential unlocking model.

**Why it happens:**  
In `src/lib/kids/planets.ts`, features 1 to 7 are defined with spherical coordinates (`lat`, `lon`, `radiusDeg`, `elevation`). Features 4, 5, and 6 already exist as geographical stubs in the dataset, but:
- `hasMission` was previously set to `false`.
- `missionSlug` was undefined.
- Spherical coordinates in stubs may not have been visual-checked in Three.js (`latLonToVector3`), resulting in pins clipping into the planetary sphere interior or colliding with existing Year 1–3 pins.
- In `planetary-hud.tsx`, the province sidebar checks `feat.year`. If `year` is not strictly an integer `4`, `5`, or `6`, the localization key `t('yearBadge', { year: feat.year })` renders malformed strings.

**Consequences:**  
- 3D beacon pin spawns inside the planet mesh or is obscured by planetary rings (e.g., Saturn).
- Mission launcher navigates to an empty or wrong URL.
- Visual jarring in the glassmorphic HUD.

**Prevention:**  
1. **Audit `src/lib/kids/planets.ts` Coordinate Geometry:** Verify that every Feature 4, 5, and 6 on all 8 planets has valid `lat` (between -90 and 90), `lon` (between -180 and 180), and an authentic geological name in both English and Malay.
2. **Set `hasMission: true` and Exact `missionSlug`:** Ensure the slug matches the registered level slug in `levels.ts` byte-for-byte.
3. **Test Three.js Raycasting & Camera Pinning:** Inspect each planetary body in `/planets` to confirm the camera smoothly slews and centers on the new feature beacon.

**Detection:**  
- Run unit tests in `src/__tests__/kids/planets.test.ts` and `src/__tests__/kids/planetary-hud.test.tsx`.
- Visually verify in browser: rotate planet, click Region 4, 5, and 6 in the sidebar, verify camera zoom and telemetry card population.

---

### Pitfall 6: Vitest Test Suite Execution Explosion & CI Timeout

**What goes wrong:**  
Sekolah Prompt-Fu currently has 36 test files and ~494 passing tests. Adding 24 new lessons causes test execution time to jump from 15 seconds to over 60 seconds, or causes Vitest to time out in CI when running all lesson validation tests concurrently.

**Why it happens:**  
`src/__tests__/kids/subject-lessons-stages.test.ts` and `src/__tests__/kids/level-locale.test.tsx` iterate over every registered lesson, mounting MDX components and running assertions against all 7 stages. When level count increases from 43 to 67, mounting 67 MDX components in JSDOM creates intense garbage collection pressure.

**Consequences:**  
- CI timeouts on `npm run verify` or `npm test`.
- Slow local test-driven development feedback loops.

**Prevention:**  
1. **Optimize MDX Stage Tests:** In `subject-lessons-stages.test.ts`, avoid full DOM rendering if regex AST inspection or shallow parsing of sections is sufficient for static validation.
2. **Run Tests with Thread Pooling:** Vitest configuration should use `--pool=threads` with bounded concurrency (`maxThreads: 3` in CI) to prevent memory saturation.

**Detection:**  
- Measure test suite duration before and after adding batches of levels using `npx vitest run --reporter=verbose`.

---

## Moderate Pitfalls

Mistakes that degrade user experience, accessibility, or code maintainability.

---

### Pitfall 7: Overcomplicating KBAT Prompts into Unforgiving Open Text Free-Form Inputs

**What goes wrong:**  
In Tahun 4–6, curriculum objectives emphasize Higher Order Thinking Skills (KBAT / HOTS) such as analyzing arguments or synthesizing experimental controls. Authors build widgets that require kids to type long, exact prompt paragraphs. If the kid makes a typo or phrases the prompt slightly differently, the simulated AI says "Arahan kurang tepat, cuba lagi", frustrating the child.

**Why it happens:**  
Confusing authentic prompt engineering with rigid keyword matching. In a static web application with zero server LLM backend, evaluation must be deterministic and encouraging.

**Prevention:**  
- Use **Scaffolded Prompt Builders** (slot-based sentence makers, modular tag selectors, or multi-choice prompt iterations) rather than empty `<textarea>` inputs for core stage progression.
- Provide clear visual hints showing which part of the prompt is missing (e.g. `[Peranan]`, `[Konteks]`, `[Format]`, `[Had]`).
- For open-ended stages, provide Peromfu feedback that celebrates creativity while checking for essential constraint tokens.

---

### Pitfall 8: Voiceover Narration Dropping or Freezing on High-Volume Lesson Scaling

**What goes wrong:**  
Milestone v1.6 introduced Web Speech Synthesis (`speech.ts`) allowing kids to listen to lesson stages read aloud by Peromfu. In Tahun 4–6, lessons have longer texts and technical terms. On mobile Safari, synthesis cancels midway through a paragraph, or pauses indefinitely when switching sections.

**Why it happens:**  
Browser `speechSynthesis` engines (especially Chrome and Safari) automatically cancel utterances longer than 15 seconds if not explicitly kept alive via recurring `pause`/`resume` heartbeats. Furthermore, switching sections without canceling previous speech leaves the engine in an audio lock state.

**Prevention:**  
- Ensure `speech.ts` sanitizes and segments long text into natural sentence boundaries before calling `speak()`.
- Ensure section navigation automatically calls `stopSpeech()` to purge active speech queues.
- Verify fallback when local Malay voice synthesizer is unavailable on Android/Windows.

---

### Pitfall 9: Asymmetrical Translation Gaps in `section-titles.ts`

**What goes wrong:**  
A student playing in English sees stage titles: `"1. Scientific Observation"`, but upon toggling to Bahasa Melayu, the title displays `"Section 1"` or retains the English title.

**Why it happens:**  
`src/lib/kids/section-titles.ts` stores localized titles and descriptions for every stage in both `en` and `ms`. If an author updates the English object but leaves the Malay object incomplete or copies placeholder text, the UI falls back or presents broken text.

**Prevention:**  
- Maintain strict typing:
  ```typescript
  export interface SectionMeta {
    titleEn: string;
    titleMs: string;
    descriptionEn: string;
    descriptionMs: string;
  }
  ```
- Write a unit test asserting that for every slug in `getAllLevels()`, all 7 stages have non-empty, distinct `titleEn` and `titleMs` strings.

---

## Minor Pitfalls

Small oversights that cause visual glitches or minor annoyances.

---

### Pitfall 10: Accent Color Inconsistency in `PlanetBackground`

**What goes wrong:**  
When entering a new Tahun 4–6 lesson on Uranus (RBT) or Saturn (Sejarah), the background ambiance displays standard Earth blue or default gray rather than the planet's signature theme (amber for Saturn, cyan for Uranus, deep indigo for Neptune).

**Why it happens:**  
`PlanetBackground` determines its palette based on the lesson's parent world or level slug prefix (e.g. `11-*` -> Saturn, `12-*` -> Uranus). If the slug numbering schema is altered or not registered in the world mapping function, the component defaults to Earth theme.

**Prevention:**  
- Keep strict level numbering convention:
  - World 6 (Moon): `6-1`, `6-2`, `6-3`, `6-4`, `6-5`, `6-6`
  - World 7 (Mars): `7-1` to `7-6`
  - World 8 (Venus): `8-1` to `8-6`
  - World 9 (Mercury): `9-1` to `9-6`
  - World 10 (Jupiter): `10-1` to `10-6`
  - World 11 (Saturn): `11-1` to `11-6`
  - World 12 (Uranus): `12-1` to `12-6`
  - World 13 (Neptune): `13-1` to `13-6`

---

## Phase-Specific Warnings & Roadmap Mitigation

| Phase Focus | Likely Pitfall | Concrete Mitigation Strategy |
|-------------|----------------|------------------------------|
| **Phase A: Year 4 Expansion (8 Lessons / 16 MDX)** | Registry desync across 6 files; MDX syntax errors in inequality operators. | Implement scaffold test first. Author all 8 Year 4 lessons in BM/EN. Run `lint-mdx.js` and `check-ms-vocabulary.js` before activating HUD pins. |
| **Phase B: Cartography Activation (Feature 4)** | Feature coordinates clipping in Three.js; camera zooming to wrong position. | Update `planets.ts` with `hasMission: true` and verify `missionSlug`. Test 3D camera slew and HUD telemetry cards for all 8 planets. |
| **Phase C: Year 5 Expansion (8 Lessons / 16 MDX)** | Technical vocabulary loanword violations in Science & RBT; memory usage spike during build. | Pre-approve KSSR technical terms list. Verify that static export memory remains under 1.5 GB. |
| **Phase D: Cartography Activation (Feature 5)** | Missing stage translations in `section-titles.ts`; progress bar tooltip glitches. | Run `section-titles.test.ts` to enforce 100% bilingual parity across all 7 stages. |
| **Phase E: Year 6 Expansion (8 Lessons / 16 MDX)** | Overly complex open text inputs frustrating students; Vitest test duration explosion. | Keep interactive widgets scaffolded with slot/token builders. Batch test runs and optimize JSDOM memory. |
| **Phase F: Cartography Activation (Feature 6)** | Premature triggering of Feature 7 Capstone Boss; level adjacency navigation traps. | Verify `getAdjacentLevels()` chains seamlessly between Year 1–6 across worlds. |
| **Phase G: Verification & Static Certification** | Release blocker on `npm run verify`; missing static export HTML files in `out/`. | Execute full release certification: `tsc --noEmit`, `npm test`, `check:closure`, `check:vocab`, and verify all 67 static routes in `out/`. |

---

## Verification Checklist for Authoring New Lessons

Before merging any new lesson batch, run this verification sequence:

```bash
# 1. Type check
npx tsc --noEmit

# 2. Check MDX syntax, delimiters and tag closure
node scripts/lint-mdx.js

# 3. Check Bahasa Melayu vocabulary consistency
node scripts/check-ms-vocabulary.js

# 4. Check import closure (zero orphaned MDX files)
node scripts/check-kids-import-closure.js

# 5. Run test suite
npm test

# 6. Verify full static build and export artifacts
npm run build
node scripts/verify-project.js
```

---

## Sources & References

- Next.js Documentation: Static HTML Export (`output: 'export'`) and Route Generation Limits
- Three.js Documentation: Spherical Coordinates, Raycasting, and WebGL Context Limits
- Kementerian Pendidikan Malaysia: Dokumen Standard Kurikulum dan Pentaksiran (DSKP) KSSR Semakan Semula (Tahun 4, 5, 6)
- Dewan Bahasa dan Pustaka (DBP): Pusat Rujukan Persuratan Melayu (PRPM) Technical Glossaries
- Sekolah Prompt-Fu Codebase Quality Contracts: `scripts/verify-project.js`, `scripts/check-ms-vocabulary.js`, `scripts/check-kids-import-closure.js`
