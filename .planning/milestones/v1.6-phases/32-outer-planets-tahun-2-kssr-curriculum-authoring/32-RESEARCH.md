# Phase 32: Outer Planets Tahun 2 KSSR Curriculum Authoring - Research
**Researched:** 2026-11-21
**Domain:** Primary Education (KSSR Semakan Tahun 2), AI Prompt Engineering Pedagogical Design, Bilingual MDX Curriculum Authoring (BM & EN)
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Musytari (Jupiter - Sains / Oval BA - Red Spot Jr.):**
  - Slug: `10-2-sains-deria-tumbesaran`
  - Focus: Sensory Observation & Growth (Pemerhatian Deria & Tumbesaran Fizikal).
  - Prompt Concept: Multi-attribute sensory prompting and comparative growth observation (comparing animal/plant life cycles and physical changes over time).
- **Zuhal (Saturn - Sejarah / Cassini Division):**
  - Slug: `11-2-sejarah-sekolah-komuniti`
  - Focus: School & Community Heritage (Sejarah Sekolah & Komuniti Setempat).
  - Prompt Concept: Comparative historical prompting (contrasting then vs now, identifying founders, traditions, and verified factual evidence).
- **Uranus (RBT / Northern Bright Cap):**
  - Slug: `12-2-rbt-alatan-cantuman`
  - Focus: Basic Hand Tools & Structural Joining (Alatan Tangan & Kaedah Cantuman).
  - Prompt Concept: Component & assembly prompting (specifying materials, correct tools, safety constraints, and step-by-step joint fastening).
- **Neptun (Neptune - PSV / Small Dark Spot - Wizard's Eye):**
  - Slug: `13-2-psv-warna-sekunder-jalinan`
  - Focus: Secondary Colors & Surface Textures (Warna Sekunder & Jalinan Sentuh).
  - Prompt Concept: Visual descriptive prompting (combining primary colors to generate secondary hues, describing tactile surface patterns, and contrasting smooth vs rough textures).
- **Core Superpower:** Multi-attribute and Comparative Prompting (guiding AI to compare two items along specific attributes, enforce structured multi-clause constraints, and contrast stages/properties clearly).
- **7 Canonical Stages per Lesson:**
  - Stage 1: Taklimat Misi / Mission Briefing (Peromfu planetary geological landmark setup).
  - Stage 2: Kosa Kata & Konsep / Vocabulary (`WordPredictor` / core curriculum concepts).
  - Stage 3: Diagnosis Arahan / Analysis (`PromptDoctor` or `PromptVsMistake` identifying vague vs precise comparative prompts).
  - Stage 4: Susun Arahan / Assembly (`DragDropPrompt` chaining multi-clause instructions with comparison markers).
  - Stage 5: Ujian Simulasi / Application (Generating AI outputs with instant visual feedback).
  - Stage 6: Semakan Pintar / Reflection (Reviewing multi-attribute constraints and safety checks).
  - Stage 7: Kejayaan / Victory (`LevelComplete` celebration with planetary badge and stars).
- **Interactive Widgets & Quality Gates:**
  - Balanced widget suite: `WordPredictor`, `PromptDoctor`, `PromptVsMistake`, `DragDropPrompt`, `MagicWords`, `CharacterGuide` (with Phase 30's speech synthesis read-aloud buttons), and `LevelComplete`.
  - Dialogue strings formatted cleanly for Web Speech Synthesis without raw markdown or unescaped emojis.
  - Zero English residuals in Malay files, validated via `scripts/check-ms-vocabulary.js`.

### the agent's Discretion
- Concrete dialogue lines, story narratives, and planetary lore tying Peromfu's space exploration to Year 2 Malaysian school scenarios.
- Exact option sets, distractors, hints, and explanations in interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `PromptVsMistake`).
- Selection of widget pairing for Stage 3 vs Stage 5 (e.g. using `StepByStep` on RBT tool assembly, `MagicWords` on sensory observations or secondary colors).

### Deferred Ideas (OUT OF SCOPE)
- None.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| **CURR-OUT-01** | User can play Tahun 2 interactive prompt lesson for Musytari (Sains: Sensory Observation & Growth / Multi-Attribute Comparative Prompting) across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/10-2-sains-deria-tumbesaran.mdx` and `src/content/kids/en/10-2-sains-deria-tumbesaran.mdx` targeting Oval BA (`oval-ba`). |
| **CURR-OUT-02** | User can play Tahun 2 interactive prompt lesson for Zuhal (Sejarah: School & Community Heritage / Historical Fact & Comparative Prompting) across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/11-2-sejarah-sekolah-komuniti.mdx` and `src/content/kids/en/11-2-sejarah-sekolah-komuniti.mdx` targeting Cassini Division (`cassini-division`). |
| **CURR-OUT-03** | User can play Tahun 2 interactive prompt lesson for Uranus (RBT: Basic Hand Tools & Structural Joining / Assembly & Constraint Prompting) across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/12-2-rbt-alatan-cantuman.mdx` and `src/content/kids/en/12-2-rbt-alatan-cantuman.mdx` targeting Northern Bright Cap (`northern-bright-cap`). |
| **CURR-OUT-04** | User can play Tahun 2 interactive prompt lesson for Neptun (PSV: Secondary Colors & Surface Textures / Visual Descriptive & Texture Prompting) across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/13-2-psv-warna-sekunder-jalinan.mdx` and `src/content/kids/en/13-2-psv-warna-sekunder-jalinan.mdx` targeting Small Dark Spot - Wizard's Eye (`small-dark-spot`). |
| **CURR-OUT-05** | All 8 new lessons are symmetrically authored in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) with zero silent fallbacks and strict compliance with `scripts/check-ms-vocabulary.js`. | Rigorous language symmetry rules, vocabulary exclusion filters, and test harness integration with `src/__tests__/kids/subject-lessons-stages.test.ts`. |
</phase_requirements>

## Summary

Phase 32 completes the Year 2 (Tahun 2) curriculum authoring for the outer celestial worlds: **Musytari (Jupiter: Sains)**, **Zuhal (Saturn: Sejarah)**, **Uranus (RBT: Reka Bentuk & Teknologi)**, and **Neptun (Neptune: PSV - Pendidikan Seni Visual)**. Each world serves as a thematic sandbox merging authentic KSSR Semakan Tahun 2 national curriculum standards with the core prompt engineering superpower: **Multi-attribute and Comparative Prompting**.

Primary investigation confirms that the project's existing MDX component framework (`src/components/kids/elements/index.ts:1-15` exporting `Section`, `Panel`, `WordPredictor`, `PromptDoctor`, `PromptVsMistake`, `DragDropPrompt`, `MagicWords`, `StepByStep`, and `LevelComplete`) provides complete coverage for all required interactions without installing any third-party npm packages. All lessons must adhere to the 7 canonical `<Section>` stage architecture established in earlier phases, concluding with `<LevelComplete levelSlug="..." stars={3} />`.

All 4 lessons are authored symmetrically in Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`), resulting in 8 new MDX files. The Malay lessons are strictly validated by `scripts/check-ms-vocabulary.js` (forbidding banned non-words like `bodil`, bare English `level`, and untranslated English text). Spoken narrative strings inside `<Panel>` are pre-sanitized for Phase 30's Web Speech engine (`extractTextContent`), ensuring speech synthesis delivers clear, ungarbled audio without stumbling on emojis or markdown formatting.

**Primary recommendation:** Author the 8 MDX files across two focused execution plans (Plan 32-01: Musytari & Zuhal; Plan 32-02: Uranus & Neptun), register the 4 new slugs in `src/__tests__/kids/subject-lessons-stages.test.ts`, and verify with `npm run check:vocab` and `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` (expanding passing test cases from 72 to 96).

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| **Curriculum Content & Narrative** | Static MDX Content (`src/content/kids/`) | MDX Compiler (`@next/mdx`) | MDX files define pedagogical narrative, learning standards, and prompt challenges declaratively. |
| **Component Hydration & Stage Locking** | Client Component Tier (`src/components/kids/elements/`) | Level Context Provider (`LevelProvider`) | Identity-scoped slide locking prevents premature advancement until stage challenges are resolved. |
| **Voiceover Speech Audio** | Speech Engine (`SpeechProvider` / `useSpeech`) | DOM Text Extractor (`extractTextContent`) | Extracts clean dialogue text from `<Panel>` and articulates via Web Speech API with `ms-MY` / `en-US` voices. |
| **Linguistic Integrity Gatekeeper** | Automated CI Scripts (`scripts/check-ms-vocabulary.js`) | Test Suite (`vitest`) | Blocks commits with untranslated English residuals or banned lexical anomalies in Malay files. |
| **Lesson Progression & Star Tracking** | LocalStorage Persistence (`src/lib/kids/progress.ts`) | Navigation Routing (`next/navigation`) | Stores star ratings, completion timestamps, and level status client-side without server overhead. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| **React** | `19.2.0` [VERIFIED: package.json:36] | UI Component Engine | Core foundation for all interactive kids widgets. |
| **Next.js** | `^16.0.10` [VERIFIED: package.json:33] | Static Site Generation & Routing | Supports `output: 'export'` with static MDX compilation. |
| `@next/mdx` | `^16.1.1` [VERIFIED: package.json:26] | MDX Page & Component Rendering | Binds interactive React components inside markdown lesson narratives. |
| **Vitest** | `^2.1.8` [VERIFIED: package.json:63] | Test Runner & Verification Suite | Lightning-fast test runner certifying stage counts and completion tags. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **next-intl** | `^4.5.8` [VERIFIED: package.json:34] | Internationalization | Locale routing and translation boundary management. |
| **lucide-react** | `^0.556.0` [VERIFIED: package.json:32] | UI Icons | Used inside interactive widgets for status, arrows, audio, and checks. |
| **canvas-confetti** | `^1.9.4` [VERIFIED: package.json:62] | Celebration Animation | Triggered by `<LevelComplete>` upon completing Stage 7. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Hand-authored MDX files | Dynamic JSON question schema | MDX enables natural narrative storytelling, embedded pedagogical widgets, and seamless bilingual structure without schema rigidity. |
| Single language with auto-translation | Symmetrical separate MDX files (`en/` and `ms/`) | Auto-translation produces unnatural phrasing for Malaysian primary syllabus; separate files ensure authentic cultural idioms and curriculum compliance. |

**Installation:**
No new packages are needed. All components and libraries are already installed and verified in `package.json`.

**Version verification:**
- `react`: `19.2.0` [VERIFIED: package.json:36]
- `next`: `^16.0.10` [VERIFIED: package.json:33]
- `@next/mdx`: `^16.1.1` [VERIFIED: package.json:26]
- `vitest`: `^2.1.8` [VERIFIED: package.json:63]

## Package Legitimacy Audit

Phase 32 is a 100% in-repo content and test authoring phase. No external packages are installed.

| Package | Registry | Age | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|-----|-----------|-------------|---------|-------------|
| *None* (Phase is 100% in-repo content authoring) | — | — | — | — | [OK] | Approved |

**Packages removed due to [SLOP] verdict:** None.  
**Packages flagged as suspicious [SUS]:** None.

## Architecture Patterns

### System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                        Outer Planetary Worlds Entry Point                         |
|      (Planetary Explorer -> Musytari / Zuhal / Uranus / Neptun -> Feature 2)      |
+-----------------------------------------------------------------------------------+
                                          │
                                          ▼
+-----------------------------------------------------------------------------------+
|                        LevelContentWrapper (Client Host)                          |
|             Theme Mapping: jupiter (#D97706) / saturn (#EAB308)                   |
|                            uranus (#06B6D4)  / neptune (#2563EB)                  |
+-----------------------------------------------------------------------------------+
                                          │
        ┌─────────────────────────────────┴─────────────────────────────────┐
        ▼                                                                   ▼
  [Locale: 'ms']                                                      [Locale: 'en']
src/content/kids/ms/                                                src/content/kids/en/
  10-2-sains-deria-tumbesaran                                         10-2-sains-deria-tumbesaran
  11-2-sejarah-sekolah-komuniti                                       11-2-sejarah-sekolah-komuniti
  12-2-rbt-alatan-cantuman                                            12-2-rbt-alatan-cantuman
  13-2-psv-warna-sekunder-jalinan                                     13-2-psv-warna-sekunder-jalinan
        │                                                                   │
        └─────────────────────────────────┬─────────────────────────────────┘
                                          │
                                          ▼
+-----------------------------------------------------------------------------------+
|                         7-Stage Canonical MDX Pipeline                            |
|                                                                                   |
|  Stage 1: <Section> Briefing & Geological Region Lore (Peromfu narrative)         |
|  Stage 2: <Section> Concept Discovery (Multi-Attribute & Comparative Concepts)    |
|  Stage 3: <Section> Vocabulary Challenge (WordPredictor - Curriculum Precision)   |
|  Stage 4: <Section> Comparative Quality (PromptVsMistake - Vague vs Comparative)  |
|  Stage 5: <Section> Assembly Challenge (DragDropPrompt - Structured Formula)      |
|  Stage 6: <Section> Prompt Doctor (PromptDoctor - Multi-Attribute Healing)        |
|  Stage 7: <Section> Celebration & <LevelComplete levelSlug="..." stars={3} />     |
+-----------------------------------------------------------------------------------+
                                          │
                                          ▼
+-----------------------------------------------------------------------------------+
|                    Voice Narration Bridge (Web Speech Engine)                     |
|            <Panel> -> extractTextContent() -> SpeechProvider.speak()              |
+-----------------------------------------------------------------------------------+
```

### Recommended Project Structure
```
src/
├── content/
│   └── kids/
│       ├── ms/
│       │   ├── 10-2-sains-deria-tumbesaran.mdx       # [NEW] Musytari Sains Tahun 2
│       │   ├── 11-2-sejarah-sekolah-komuniti.mdx     # [NEW] Zuhal Sejarah Tahun 2
│       │   ├── 12-2-rbt-alatan-cantuman.mdx          # [NEW] Uranus RBT Tahun 2
│       │   └── 13-2-psv-warna-sekunder-jalinan.mdx   # [NEW] Neptun PSV Tahun 2
│       └── en/
│           ├── 10-2-sains-deria-tumbesaran.mdx       # [NEW] Jupiter Science Year 2
│           ├── 11-2-sejarah-sekolah-komuniti.mdx     # [NEW] Saturn History Year 2
│           ├── 12-2-rbt-alatan-cantuman.mdx          # [NEW] Uranus D&T Year 2
│           └── 13-2-psv-warna-sekunder-jalinan.mdx   # [NEW] Neptune Visual Arts Year 2
└── __tests__/
    └── kids/
        └── subject-lessons-stages.test.ts            # [UPDATE] Add 4 new slugs (72 -> 96 tests)
```

### In-Repo Cartographic & Pedagogical Source of Truth

The planetary cartographic definitions in `src/lib/kids/planets.ts` provide exact coordinates, geological profiles, and badges for Feature 2:

1. **Musytari (Oval BA / Red Spot Jr.)** [VERIFIED: src/lib/kids/planets.ts:1161-1180]:
   ```typescript
   {
     id: "oval-ba",
     featureNumber: 2,
     year: 2,
     isFinalBoss: false,
     hasMission: false,
     name: "Oval BA (Red Spot Jr.)",
     nameMs: "Oval BA (Bintik Merah Muda)",
     coordinates: {
       lat: -33.0,
       lon: -120.0,
       radiusDeg: 10.0,
       elevation: "+4 km above main deck",
     },
     badge: "Sensory Observation & Growth",
     badgeMs: "Pemerhatian Deria & Tumbesaran",
     description: "Describing physical growth, sensory observations, and life cycles using structured prompt clauses.",
     descriptionMs: "Memerihalkan tumbesaran fizikal, pemerhatian deria, dan kitaran hidup menggunakan klausa arahan berstruktur.",
     geologicalProfile: "Formed from the merger of three smaller white ovals between 1998 and 2000, turning reddish brown as it intensified.",
     geologicalProfileMs: "Terbentuk hasil gabungan tiga ribut bujur putih antara 1998 dan 2000, bertukar menjadi perang kemerahan apabila semakin kuat.",
     accentColor: "#F59E0B",
   }
   ```

2. **Zuhal (Cassini Division)** [VERIFIED: src/lib/kids/planets.ts:1357-1376]:
   ```typescript
   {
     id: "cassini-division",
     featureNumber: 2,
     year: 2,
     isFinalBoss: false,
     hasMission: false,
     name: "Cassini Division",
     nameMs: "Bahagian Cassini",
     coordinates: {
       lat: 10.0,
       lon: 60.0,
       radiusDeg: 12.0,
       elevation: "4,800 km ring orbital gap",
     },
     badge: "School & Community Heritage",
     badgeMs: "Warisan Sekolah & Komuniti",
     description: "Prompts documenting school history, local community establishments, and shared traditions.",
     descriptionMs: "Arahan mendokumentasikan sejarah sekolah, penubuhan komuniti setempat, dan tradisi bersama.",
     geologicalProfile: "Broad 4,800-kilometer gap between Saturn's A and B rings cleared by gravitational resonance with the moon Mimas.",
     geologicalProfileMs: "Jurang selebar 4,800 kilometer antara gelang A dan B Zuhal yang terhasil akibat resonans graviti bulan Mimas.",
     accentColor: "#EAB308",
   }
   ```

3. **Uranus (Northern Bright Cap)** [VERIFIED: src/lib/kids/planets.ts:1553-1572]:
   ```typescript
   {
     id: "northern-bright-cap",
     featureNumber: 2,
     year: 2,
     isFinalBoss: false,
     hasMission: false,
     name: "Northern Bright Cap",
     nameMs: "Kubah Cahaya Utara",
     coordinates: {
       lat: 65.0,
       lon: 40.0,
       radiusDeg: 18.0,
       elevation: "+5 km seasonal methane veil",
     },
     badge: "Basic Hand Tools & Structural Joining",
     badgeMs: "Alatan Tangan & Sambungan Struktur",
     description: "Prompts identifying basic hand tools, material joinery, and structural reinforcement techniques.",
     descriptionMs: "Arahan mengenal pasti alatan tangan asas, kaedah cantuman bahan, dan teknik pengukuhan struktur.",
     geologicalProfile: "Bright seasonal polar cloud hood composed of methane haze and convective clouds exposed to summer sunlight.",
     geologicalProfileMs: "Tudung awan kutub bermusim yang terang daripada kabus metana dan awan perolakan di bawah pancaran matahari musim panas.",
     accentColor: "#06B6D4",
   }
   ```

4. **Neptun (Small Dark Spot - Wizard's Eye)** [VERIFIED: src/lib/kids/planets.ts:1749-1768]:
   ```typescript
   {
     id: "small-dark-spot",
     featureNumber: 2,
     year: 2,
     isFinalBoss: false,
     hasMission: false,
     name: "Small Dark Spot (Wizard's Eye)",
     nameMs: "Mata Penyihir (Bintik Gelap Kecil)",
     coordinates: {
       lat: -54.0,
       lon: 35.0,
       radiusDeg: 11.0,
       elevation: "-6 km cyclonic eye",
     },
     badge: "Secondary Colors & Surface Textures",
     badgeMs: "Warna Sekunder & Jalinan Permukaan",
     description: "Prompts describing secondary color mixing, tactile surface textures, and repeating geometric shapes.",
     descriptionMs: "Arahan memerihalkan campuran warna sekunder, jalinan sentuh permukaan, dan bentuk geometri berulang.",
     geologicalProfile: "Rapidly rotating southern cyclonic vortex surrounded by bright white convective cloud streamers.",
     geologicalProfileMs: "Pusaran siklon selatan yang berputar pantas dikelilingi oleh jalur awan perolakan putih yang berkilauan.",
     accentColor: "#2563EB",
   }
   ```

### Pattern 1: 7-Stage Canonical Stage Progression
Each lesson must adhere strictly to the 7 canonical stages established across Sekolah Prompt-Fu:
1. **Stage 1 (Briefing):** Peromfu character briefing setting the scene at the authentic planetary geological landmark (Oval BA on Musytari, Cassini Division on Zuhal, Northern Bright Cap on Uranus, Wizard's Eye on Neptun).
2. **Stage 2 (Concept Discovery):** Curriculum core concept connecting subject matter (sensory growth, school heritage, hand tools, secondary colors) to the AI prompt superpower (multi-attribute comparison).
3. **Stage 3 (Vocabulary Challenge):** Interactive `WordPredictor` reinforcing precision vocabulary and biological/historical/technical terms.
4. **Stage 4 (Comparative Quality Challenge):** Interactive `PromptVsMistake` contrasting vague, single-attribute prompts with detailed multi-attribute comparative prompts.
5. **Stage 5 (Assembly Challenge):** Interactive `DragDropPrompt` chaining structured clauses: `[Role/Persona]` + `[Two Comparison Subjects]` + `[Multi-Attribute Specifics]` + `[Output Format Constraints]`.
6. **Stage 6 (Prompt Doctor):** Interactive `PromptDoctor` diagnosing and repairing an underspecified prompt across 3 progressive stages.
7. **Stage 7 (Celebration & Victory):** `<Panel character="peromfu" mood="celebrating">` and `<LevelComplete levelSlug="..." stars={3} />`.

### Pattern 2: Speech-Ready Clean Dialogue Nodes
All dialogue text inside `<Panel>` tags is spoken aloud by Phase 30's Web Speech engine (`extractTextContent`):
- Avoid raw markdown symbols inside text strings (e.g. avoid raw asterisks `**` or markdown links inside strings passed to helper attributes).
- Keep emojis out of spoken instruction strings, or ensure they sit outside text passages, as speech synthesizers verbalize them literally (e.g. "sparkles", "smiling face").
- Use natural punctuation (periods, commas, question marks) so the speech engine pauses with natural human rhythm.

### Pattern 3: Vocabulary and Linguistic Symmetry
The guard script `scripts/check-ms-vocabulary.js` enforces strict checks on `src/content/kids/ms/*.mdx`:
- **Banned Words:** `bodil` (use `lawak`), `bedtime` (use `sebelum tidur`), `superhero` (use `adiwira`) [VERIFIED: scripts/check-ms-vocabulary.js:90-94].
- **Bare English "level":** Never use the word `level` in Malay body copy; use `tahap` or `peringkat` [VERIFIED: scripts/check-ms-vocabulary.js:96-97]. (Note: JSX attribute `levelSlug="10-2-..."` is allowed).
- **English Residuals:** Never include English phrases (`bahasa inggeris`, `The cat sat`, `on the mat`) in Malay MDX files [VERIFIED: scripts/check-ms-vocabulary.js:100-108].
- **Pure Malay Content:** Explanations, button labels, hints, and feedback messages in `ms/` files must be authentic Bahasa Melayu.

### Anti-Patterns to Avoid
- **Fewer than 7 `<Section>` blocks:** Fails `subject-lessons-stages.test.ts` (requires `sectionMatches.length >= 7`).
- **Missing or mismatched `levelSlug` on `<LevelComplete>`:** Breaks progress persistence and test validation.
- **Inconsistent bilingual content:** Leaving English phrases or placeholders in Malay MDX files causes immediate CI test failure via `npm run check:vocab`.
- **Registering slugs prematurely in Phase 32:** Phase 33 is explicitly dedicated to HUD and level registry integration (`NAV-01`, `NAV-02`). Phase 32 focuses exclusively on authoring the 8 MDX files and adding them to the test harness `subject-lessons-stages.test.ts`.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Section State Locking | Custom step navigation logic | `<Section>` and `<LevelSlides>` | Built-in identity-scoped fail-closed locking ensures students cannot skip incomplete challenges. |
| Text-to-Speech Engine | Custom audio player or synthesis API calls | `<Panel>` and `useSpeech` | Handled automatically by Phase 30's `Panel` component with volume control, voice discovery, and visual speaking pulse. |
| Progress & Star Saving | Custom `localStorage` scripts | `LevelComplete` & `progress.ts` | Handles celebration confetti, sound trigger, and analytics reporting out of the box. |
| Word Order Validation | Custom drag and drop scripts | `<DragDropPrompt>` | Provides keyboard-accessible, touch-friendly, mobile-responsive reordering with instant validation. |

## Runtime State Inventory

> Greenfield curriculum content authoring phase. No existing runtime data or migration required.

## Common Pitfalls

### Pitfall 1: Unbalanced JSX Braces in MDX Props
**What goes wrong:** MDX compilation fails during Next.js build with obscure JSX parsing errors.
**Why it happens:** Array props like `options={["a", "b"]}` or object arrays in `problems={[...]}` having missing closing brackets or unescaped quotes.
**How to avoid:** Always format JSX props cleanly with multi-line readability and run `npm test` before committing.

### Pitfall 2: Accidental English Residuals in Malay Lessons
**What goes wrong:** `scripts/check-ms-vocabulary.js` fails with exit code 1.
**Why it happens:** Copy-pasting English widget configs into Malay MDX files and forgetting to translate `aiThinking`, `explanation`, or `successMessage`.
**How to avoid:** Run `node scripts/check-ms-vocabulary.js` immediately after drafting each Malay MDX file.

### Pitfall 3: Web Speech Pronunciation Stumbling on Markdown
**What goes wrong:** Screen reader or Web Speech reads punctuation aloud or mispronounces acronyms.
**Why it happens:** Markdown formatting inside spoken dialogue strings (e.g., `*Kata Adjektif*` or `[Watak]`).
**How to avoid:** Keep Peromfu's introductory narrative sentences clean, flowing, and natural.

### Pitfall 4: Missing `levelSlug` in Final Section
**What goes wrong:** `subject-lessons-stages.test.ts` fails with "culminates in a <LevelComplete> targeting its levelSlug in the final section".
**Why it happens:** Typos in `levelSlug` prop or placing `<LevelComplete>` outside the final `<Section>`.
**How to avoid:** Ensure `<LevelComplete levelSlug="<slug>" stars={3} />` is inside Section 7.

## Code Examples

### 1. Musytari (Sains): `10-2-sains-deria-tumbesaran.mdx` (BM Pattern)
```mdx
<Section>
<Panel character="peromfu" mood="excited">
Selamat datang ke Musytari, planet penerokaan sains kita! Saya Peromfu, rakan sekelas anda di Tahun 2. Hari ini kita meluncur di atas Oval BA, pusaran bintik merah muda yang semakin membesar dan berputar megah. Kita akan membimbing kecerdasan buatan memerhati tumbesaran fizikal dan kitaran hidup menggunakan arahan perbandingan pelbagai atribut yang sangat jitu!
</Panel>
</Section>

<Section>
<Panel character="peromfu" mood="thinking">
Tahukah anda? Sains Tahun 2 mengajar kita bahawa hidupan mengalami tumbesaran fizikal yang boleh diperhatikan menggunakan lima deria kita! Manusia bertambah tinggi, berat, dan saiz. Haiwan seperti katak mengalami perubahan daripada telur, berudu, anak katak hingga menjadi katak dewasa. Apabila membimbing AI, kita perlu menetapkan perbandingan pelbagai atribut seperti saiz, cara bernafas, dan bilangan kaki supaya jawapan AI lengkap dan saintifik!
</Panel>
</Section>

<Section>
## Cabaran 1: Pilih Atribut Kitaran Hidup Katak 🐸

Peromfu mahu membimbing AI melengkapkan kenyataan pemerhatian sains tentang perbezaan berudu dan katak dewasa. Apakah gabungan atribut deria dan biologi yang paling tepat?

<WordPredictor
  title="Bantu Peromfu Memilih Atribut Sains!"
  instruction="Lengkapkan arahan pemerhatian ini dengan atribut biologi yang tepat:"
  sentence="Bantu saintis cilik: Berudu bernafas menggunakan insang dan berenang dengan ekor, manakala katak dewasa bernafas menggunakan ____ dan berkaki empat untuk melompat."
  options={["peparu serta kulit lembap", "sirip ikan keli", "bateri sokongan", "sayap berbulu pelepah"]}
  correctAnswer="peparu serta kulit lembap"
  explanation="Katak dewasa bernafas melalui peparu dan kulit luar yang sentiasa lembap apabila berada di darat dan air, berbeza daripada berudu yang bernafas menggunakan insang!"
  aiThinking="Pilihan 'peparu serta kulit lembap' melengkapkan perbandingan atribut pernafasan antara peringkat berudu dan katak dewasa secara saintifik!"
  successMessage="Tepat sekali! AI kini memahami perbandingan atribut pernafasan dalam kitaran hidup haiwan!"
/>
</Section>

<Section>
## Cabaran 2: Prompt Perbandingan vs Kesilapan 🔬

Bandingkan dua arahan di bawah. Arahan manakah yang membimbing AI membuat perbandingan sains multi-atribut yang terperinci antara anak pokok cili dan pokok cili matang?

<PromptVsMistake
  question="Arahan manakah yang memberikan panduan perbandingan sains pelbagai atribut yang jelas kepada AI?"
  good="Bandingkan anak pokok cili yang baru bercambah dengan pokok cili matang mengikut tiga atribut: bilangan daun, ketinggian batang, dan kehadiran buah dalam bentuk jadual kemas."
  bad="Tengok pokok cili itu dan beritahu apa yang berubah secara umum."
  explanation="Arahan pertama sangat tepat kerana menetapkan subjek perbandingan, tiga atribut saintifik (daun, ketinggian, buah), dan format jadual yang kemas!"
  peromfuMessage="Sentiasa tetapkan atribut saintifik yang jelas apabila meminta AI membuat perbandingan agar jawapannya tersusun!"
/>
</Section>

<Section>
## Cabaran 3: Susun Formula Perbandingan Sains 🧩

Mari bantu Peromfu menyusun formula arahan perbandingan sains: **[Peranan Saintis Hayat] + [Dua Peringkat Tumbesaran] + [Tiga Atribut Perbandingan] + [Format Jadual Ringkas]**.

<DragDropPrompt
  title="Susun Formula Prompt Sains Multi-Atribut"
  instruction="Susun blok arahan mengikut urutan terbaik untuk membimbing AI:"
  pieces={[
    "Bertindak sebagai pembantu makmal sains Tahun 2,",
    "bandingkan peringkat tumbesaran anak ayam dengan ayam dewasa berdasarkan tiga atribut: saiz badan, jenis bunyi, dan litupan bulu,",
    "kemudian paparkan hasil perbandingan dalam jadual dua lajur yang kemas."
  ]}
  correctOrder={[0, 1, 2]}
  successMessage="Cemerlang! Formula prompt perbandingan multi-atribut anda sangat tersusun dan mudah difahami oleh AI!"
/>
</Section>

<Section>
## Cabaran 4: Doktor Prompt — Rawat Arahan Tumbesaran 🩺

Peromfu melihat seorang rakan menulis arahan sains yang sangat kabur: *"Ceritakan pokok kacang membesar"*. Mari kita rawat arahan ini menjadi panduan sains multi-atribut yang mantap!

<PromptDoctor
  title="Rawat Prompt Pemerhatian Tumbesaran Tumbuhan"
  brokenPrompt="Ceritakan pokok kacang membesar"
  problems={[
    { issue: "Tiada Peranan Saintis", symptom: "Siapakah AI dan apakah tugas pemerhatiannya?", fix: "Bertindak sebagai saintis botani Tahun 2." },
    { issue: "Tiada Garis Masa & Atribut", symptom: "Apakah peringkat masa dan ciri yang perlu diukur?", fix: "Bertindak sebagai saintis botani Tahun 2. Huraikan kitaran hidup pokok kacang hijau dari hari pertama cambah hingga minggu keempat." },
    { issue: "Tiada Format Perbandingan", symptom: "Bagaimanakah hasil pemerhatian patut dipersembahkan?", fix: "Bertindak sebagai saintis botani Tahun 2. Huraikan kitaran hidup pokok kacang hijau dari hari pertama cambah hingga minggu keempat. Bandingkan perubahan ketinggian batang, bilangan daun, dan keperluan air dalam bentuk jadual mingguan." }
  ]}
  healedPrompt="Bertindak sebagai saintis botani Tahun 2. Huraikan kitaran hidup pokok kacang hijau dari hari pertama cambah hingga minggu keempat. Bandingkan perubahan ketinggian batang, bilangan daun, dan keperluan air dalam bentuk jadual mingguan."
  successMessage="Syabas! Arahan sains telah dirawat dengan peranan pakar, garis masa mingguan, dan atribut tumbesaran yang sangat terperinci!"
/>
</Section>

<Section>
## Cabaran Unggul: Jaguh Sains Musytari! 🏆

<Panel character="peromfu" mood="celebrating">
Kejayaan cemerlang di Musytari! Anda telah menakluki Oval BA dengan menguasai kemahiran memerhati tumbesaran fizikal, kitaran hidup haiwan dan tumbuhan, serta membina prompt perbandingan pelbagai atribut yang hebat!
</Panel>

<LevelComplete
  levelSlug="10-2-sains-deria-tumbesaran"
  stars={3}
  message="Tahniah! Anda menguasai pemerhatian deria dan prompt perbandingan di Musytari!"
/>
</Section>
```

### 2. Zuhal (Sejarah): `11-2-sejarah-sekolah-komuniti.mdx` (BM Pattern)
```mdx
<Section>
<Panel character="peromfu" mood="excited">
Selamat datang ke Zuhal, planet garis masa dan sejarah! Saya Peromfu, rakan sekelas anda di Tahun 2. Hari ini kita meneroka Bahagian Cassini, jurang orbit gelang ais yang terbentuk akibat resonans masa jutaan tahun. Kita akan membimbing kecerdasan buatan menyusun sejarah sekolah dan komuniti menggunakan prompt perbandingan dahulu dan sekarang yang bersandarkan fakta sebenar!
</Panel>
</Section>

<Section>
<Panel character="peromfu" mood="thinking">
Tahukah anda? Sejarah Tahun 2 mengajar kita tentang warisan sekolah dan komuniti setempat kita! Setiap sekolah mempunyai nama, lencana, lagu, dan tarikh penubuhan yang diasaskan oleh tokoh terdahulu. Komuniti kita juga berkembang dari perkampungan awal menjadi kawasan kediaman yang lengkap dengan kemudahan awam. Apabila meminta AI membandingkan zaman dahulu dan sekarang, kita mesti menetapkan kekangan fakta sejarah tanpa tokok tambah!
</Panel>
</Section>

<Section>
## Cabaran 1: Kenal Pasti Lambang Identiti Sekolah 🏫

Peromfu mahu membimbing AI melengkapkan maklumat sejarah tentang lencana dan moto sekolah kebangsaan. Apakah elemen fakta sejarah yang paling tepat?

<WordPredictor
  title="Bantu Peromfu Memilih Fakta Sejarah!"
  instruction="Lengkapkan arahan sejarah ini dengan maklumat identiti sekolah yang betul:"
  sentence="Bantu sejarawan cilik: Lencana sekolah mempunyai moto rasmi dan warna identiti yang melambangkan kemegahan serta ____ warga sekolah sejak ditubuhkan."
  options={["semangat perpaduan dan kejayaan", "senarai markah permainan video", "tiket penerbangan angkasa", "harga barang kedai runcit"]}
  correctAnswer="semangat perpaduan dan kejayaan"
  explanation="Lencana dan moto sekolah melambangkan cita-cita murni, semangat perpaduan, dan kejayaan seluruh warga sekolah sejak awal penubuhannya!"
  aiThinking="Pilihan 'semangat perpaduan dan kejayaan' menepati maksud lambang identiti sekolah mengikut sukatan Sejarah Tahun 2!"
  successMessage="Tepat sekali! AI kini memahami nilai lambang kemegahan sejarah sekolah!"
/>
</Section>

<Section>
## Cabaran 2: Prompt Sejarah vs Kesilapan 📜

Bandingkan dua arahan di bawah. Arahan manakah yang membimbing AI membandingkan keadaan sekolah dahulu dan sekarang dengan sumber fakta yang sah?

<PromptVsMistake
  question="Arahan manakah yang memberikan kekangan fakta sejarah dahulu vs sekarang kepada AI?"
  good="Bandingkan keadaan bangunan dan kemudahan sekolah kita pada tahun penubuhannya berbanding hari ini. Nyatakan perbezaan bahan binaan dan bilangan murid berdasarkan rekod arkib sekolah dalam bentuk dua perenggan."
  bad="Ceritakan kisah dongeng tentang sekolah pada zaman purba tanpa sebarang bukti bertulis."
  explanation="Arahan pertama membimbing AI menggunakan rekod arkib sejarah sebenar dan membandingkan era dahulu vs sekarang secara objektif tanpa rekaan dongeng!"
  peromfuMessage="Sentiasa gunakan sumber sejarah yang sahih seperti arkib atau temu bual agar maklumat AI tepat!"
/>
</Section>

<Section>
## Cabaran 3: Susun Formula Perbandingan Sejarah 🧩

Mari bantu Peromfu menyusun formula perbandingan sejarah: **[Peranan Sejarawan Cilik] + [Subjek Komuniti] + [Perbandingan Dahulu vs Sekarang] + [Kekangan Fakta Sumber Tempatan]**.

<DragDropPrompt
  title="Susun Formula Prompt Sejarah Komuniti"
  instruction="Susun bahagian arahan mengikut urutan yang paling teratur untuk panduan AI:"
  pieces={[
    "Bertindak sebagai pembantu sejarawan tempatan,",
    "huraikan perkembangan kemudahan awam di kawasan tempat tinggal kita dengan membandingkan jalan raya, balai raya, dan lampu jalan pada zaman dahulu berbanding masa kini,",
    "berdasarkan maklumat temu bual ketua komuniti tanpa membuat rekaan palsu."
  ]}
  correctOrder={[0, 1, 2]}
  successMessage="Cemerlang! Formula prompt sejarah anda mengelakkan tokok tambah dan menepati kaedah penyelidikan sejarah!"
/>
</Section>

<Section>
## Cabaran 4: Doktor Prompt — Rawat Sejarah Sekolah 🩺

Peromfu melihat arahan sejarah yang sangat umum: *"Ceritakan pasal sejarah sekolah saya"*. Mari kita rawat arahan ini menjadi panduan kajian sejarah yang berstruktur!

<PromptDoctor
  title="Rawat Prompt Sejarah Sekolah"
  brokenPrompt="Ceritakan pasal sejarah sekolah saya"
  problems={[
    { issue: "Tiada Nama & Lokasi Sekolah", symptom: "Apakah nama sekolah dan bila ia ditubuhkan?", fix: "Sebagai murid Tahun 2, catat sejarah penubuhan Sekolah Kebangsaan Angkasa Permai yang dibuka pada tahun 1985." },
    { issue: "Tiada Tokoh Pengasas", symptom: "Siapakah pemimpin awal yang mengasaskan sekolah?", fix: "Sebagai murid Tahun 2, catat sejarah penubuhan Sekolah Kebangsaan Angkasa Permai yang dibuka pada tahun 1985 oleh Guru Besar perintis bersama penduduk setempat." },
    { issue: "Tiada Perbandingan Dahulu vs Kini", symptom: "Bagaimanakah perubahan fizikal dan pencapaian sekolah dibandingkan?", fix: "Sebagai murid Tahun 2, huraikan sejarah Sekolah Kebangsaan Angkasa Permai sejak 1985. Bandingkan keadaan dahulu yang mempunyai sebuah blok papan dengan masa kini yang memiliki makmal komputer dan dewan serbaguna dalam bentuk garis masa ringkas." }
  ]}
  healedPrompt="Sebagai murid Tahun 2, huraikan sejarah Sekolah Kebangsaan Angkasa Permai sejak 1985. Bandingkan keadaan dahulu yang mempunyai sebuah blok papan dengan masa kini yang memiliki makmal komputer dan dewan serbaguna dalam bentuk garis masa ringkas."
  successMessage="Syabas! Anda berjaya merawat arahan menjadi penyelidikan sejarah sekolah yang berfakta dan lengkap dengan perbandingan masa!"
/>
</Section>

<Section>
## Cabaran Unggul: Jaguh Sejarah Zuhal! 🏆

<Panel character="peromfu" mood="celebrating">
Tahniah sejarawan cilik! Anda telah meneroka Bahagian Cassini di Zuhal dan menguasai kemahiran membandingkan fakta sejarah sekolah, warisan komuniti, serta mencipta prompt perbandingan era yang jitu!
</Panel>

<LevelComplete
  levelSlug="11-2-sejarah-sekolah-komuniti"
  stars={3}
  message="Tahniah! Anda menguasai warisan sekolah dan prompt sejarah di Planet Zuhal!"
/>
</Section>
```

### 3. Uranus (RBT): `12-2-rbt-alatan-cantuman.mdx` (BM Pattern)
```mdx
<Section>
<Panel character="peromfu" mood="excited">
Selamat datang ke Uranus, planet reka bentuk dan teknologi! Saya Peromfu, rakan sekelas anda di Tahun 2. Kita berada di Kubah Cahaya Utara yang dilitupi kabus metana sejuk beku. Untuk membina stesen pemantau cuaca kutub yang kukuh, kita perlu memilih alatan tangan yang tepat dan kaedah cantuman yang selamat menggunakan arahan langkah demi langkah kepada AI!
</Panel>
</Section>

<Section>
<Panel character="peromfu" mood="thinking">
Tahukah anda? RBT Tahun 2 mengajar kita tentang alatan tangan asas seperti pemutar skru mata rata, pemutar skru philips mata palang, playar muncung tirus, dan pembaris keluli! Setiap alatan tangan direka khusus untuk jenis bahan dan pengikat tertentu seperti skru, bolt dan nat, atau glu panas. Apabila kita meminta AI membimbing pemasangan model, kita mesti menetapkan alatan yang sepadan dan peraturan keselamatan bengkel yang ketat!
</Panel>
</Section>

<Section>
## Cabaran 1: Pilih Alatan Tangan yang Tepat 🔧

Peromfu mahu mengetatkan skru yang mempunyai alur berbentuk palang (+) pada bingkai modul angkasa. Apakah alatan tangan yang paling sesuai digunakan?

<WordPredictor
  title="Bantu Peromfu Memilih Alatan Tangan!"
  instruction="Lengkapkan arahan teknikal ini dengan alatan tangan yang betul:"
  sentence="Bantu juruteknik cilik: Gunakan alatan ____ untuk memutar dan mengetatkan skru beralur palang secara selamat tanpa merosakkan kepala skru."
  options={["pemutar skru philips mata palang", "gunting pemotong kertas", "pembaris keluli nipis", "tukul besi berat"]}
  correctAnswer="pemutar skru philips mata palang"
  explanation="Pemutar skru philips mata palang direka khas dengan mata bersilang (+) untuk memutar skru berkepala palang dengan kemas dan selamat!"
  aiThinking="Pilihan 'pemutar skru philips mata palang' memadankan mata alatan dengan bentuk kepala skru mengikut prinsip teknologi RBT!"
  successMessage="Tepat sekali! AI kini memahami padanan alatan tangan yang betul untuk mengetatkan skru palang!"
/>
</Section>

<Section>
## Cabaran 2: Prompt Pemasangan vs Kesilapan 🛠️

Bandingkan dua arahan di bawah. Arahan manakah yang memberikan panduan pemasangan komponen yang selamat dan teratur kepada AI?

<PromptVsMistake
  question="Arahan manakah yang membimbing AI dengan kaedah cantuman dan langkah keselamatan bengkel yang jelas?"
  good="Huraikan langkah memasang roda pada gandar model kereta menggunakan bolt dan nat. Nyatakan alatan tangan yang betul untuk memegang nat dan sertakan peraturan keselamatan memakai gogal pelindung."
  bad="Pasang sajalah roda itu cepat-cepat guna apa-apa alatan yang ada atas meja."
  explanation="Arahan pertama sangat terperinci kerana menyatakan kaedah cantuman (bolt dan nat), alatan tangan yang betul, dan langkah keselamatan bengkel yang wajib dipatuhi!"
  peromfuMessage="Sentiasa sertakan jenis alatan tangan dan langkah keselamatan bengkel dalam setiap arahan teknikal!"
/>
</Section>

<Section>
## Cabaran 3: Susun Formula Cantuman Berurutan 🧩

Mari bantu Peromfu menyusun formula cantuman komponen: **[Peranan Pereka Model RBT] + [Senarai Bahan & Pengikat] + [Langkah Cantuman Berurutan] + [Kekangan Keselamatan]**.

<DragDropPrompt
  title="Susun Formula Prompt Cantuman Komponen"
  instruction="Susun blok perkataan mengikut urutan terbaik untuk membimbing AI:"
  pieces={[
    "Bertindak sebagai jurubina model RBT Tahun 2,",
    "huraikan langkah mencantumkan dua kepingan papan lapis menggunakan skru dan pemutar skru yang betul mengikut turutan kemas,",
    "dengan peringatan keselamatan bengkel untuk mengelap alatan dan menyimpannya di rak selepas digunakan."
  ]}
  correctOrder={[0, 1, 2]}
  successMessage="Hebat! Susunan formula arahan pemasangan anda menghasilkan panduan teknikal yang kemas dan selamat!"
/>
</Section>

<Section>
## Cabaran 4: Doktor Prompt — Rawat Arahan Membina Model 🩺

Peromfu melihat arahan membina struktur yang tidak lengkap: *"Pasang kit model bangunan"*. Mari kita rawat arahan ini dengan menyenaraikan bahan cantuman, alatan, dan langkah keselamatan!

<PromptDoctor
  title="Rawat Prompt Cantuman Kit Model"
  brokenPrompt="Pasang kit model bangunan"
  problems={[
    { issue: "Tiada Bahan & Jenis Cantuman", symptom: "Apakah komponen dan bahan pengikat yang digunakan?", fix: "Bina kit model rumah burung menggunakan kepingan kayu dan pengikat skru kecil." },
    { issue: "Tiada Alatan Tangan Khusus", symptom: "Apakah alatan yang diperlukan untuk memasang pengikat?", fix: "Bina kit model rumah burung menggunakan kepingan kayu, skru kecil, dan pemutar skru yang sepadan dengan saiz skru." },
    { issue: "Tiada Langkah & Keselamatan", symptom: "Bagaimanakah urutan kerja dan langkah keselamatan dipatuhi?", fix: "Bina kit model rumah burung menggunakan kepingan kayu. Cantumkan dinding menggunakan skru dan pemutar skru mata philips secara langkah demi langkah, sambil memakai gogal dan mengelakkan jari daripada terkena mata pemutar skru yang tajam." }
  ]}
  healedPrompt="Bina kit model rumah burung menggunakan kepingan kayu. Cantumkan dinding menggunakan skru dan pemutar skru mata philips secara langkah demi langkah, sambil memakai gogal dan mengelakkan jari daripada terkena mata pemutar skru yang tajam."
  successMessage="Syabas! Anda berjaya merawat arahan reka bentuk menjadi panduan pemasangan yang lengkap dengan komponen, alatan, dan langkah keselamatan!"
/>
</Section>

<Section>
## Cabaran Unggul: Jaguh RBT Uranus! 🏆

<Panel character="peromfu" mood="celebrating">
Tahniah pereka cilik! Anda telah menakluki Kubah Cahaya Utara di Uranus dan menguasai kemahiran memilih alatan tangan, kaedah cantuman bahan yang kukuh, serta membina prompt teknikal yang berdisiplin tinggi!
</Panel>

<LevelComplete
  levelSlug="12-2-rbt-alatan-cantuman"
  stars={3}
  message="Tahniah! Anda menguasai alatan tangan dan kaedah cantuman di Planet Uranus!"
/>
</Section>
```

### 4. Neptun (PSV): `13-2-psv-warna-sekunder-jalinan.mdx` (BM Pattern)
```mdx
<Section>
<Panel character="peromfu" mood="excited">
Selamat datang ke Neptun, planet pendidikan seni visual kita! Saya Peromfu, rakan sekelas anda di Tahun 2. Kita sedang menyelam ke Mata Penyihir, pusaran ribut bintik gelap kecil di lautan biru yang dikelilingi awan putih berkilauan. Hari ini kita akan membimbing kecerdasan buatan mencipta karya seni yang memukau menggunakan campuran warna sekunder dan perincian jalinan sentuh!
</Panel>
</Section>

<Section>
<Panel character="peromfu" mood="thinking">
Tahukah anda? Pendidikan Seni Visual Tahun 2 mengajar kita tentang warna sekunder dan jalinan permukaan! Warna sekunder terhasil daripada campuran dua warna asas: kuning bercampur biru menjadi hijau, merah bercampur kuning menjadi jingga, dan merah bercampur biru menjadi ungu. Selain warna, jalinan sentuh memberikan rasa permukaan seperti kasar, berduri, atau licin apabila disentuh. Apabila membimbing AI, kita perlu menggabungkan warna sekunder dan deskripsi jalinan agar gambar yang dihasilkan kelihatan hidup dan bertekstur!
</Panel>
</Section>

<Section>
## Cabaran 1: Campuran Warna Sekunder 🎨

Peromfu mahu membimbing AI melukis hidupan lumut angkasa yang subur di tebing Mata Penyihir. Apakah campuran dua warna asas yang menghasilkan warna sekunder hijau alam?

<WordPredictor
  title="Bantu Peromfu Memilih Campuran Warna!"
  instruction="Lengkapkan arahan seni ini dengan formula warna sekunder yang tepat:"
  sentence="Bantu pelukis cilik: Campurkan warna asas kuning dan warna asas ____ dalam kuantiti seimbang untuk menghasilkan warna sekunder hijau yang segar."
  options={["biru laut yang tenang", "hitam pekat malam", "putih bersalji", "kelabu gelap"]}
  correctAnswer="biru laut yang tenang"
  explanation="Campuran warna asas kuning dan biru dalam sukatan seimbang menghasilkan warna sekunder hijau yang melambangkan kesegaran alam semula jadi!"
  aiThinking="Pilihan 'biru laut yang tenang' melengkapkan formula warna sekunder iaitu kuning ditambah biru menjadi hijau mengikut teori seni visual!"
  successMessage="Tepat sekali! AI kini memahami cara menghasilkan warna sekunder hijau daripada warna asas!"
/>
</Section>

<Section>
## Cabaran 2: Prompt Visual Deskriptif vs Kesilapan 🖌️

Bandingkan dua arahan di bawah. Arahan manakah yang membimbing AI melukis makhluk lautan Neptun dengan gabungan warna sekunder dan jalinan sentuh yang terperinci?

<PromptVsMistake
  question="Arahan manakah yang memberikan perincian warna sekunder dan tekstur jalinan yang hidup kepada AI?"
  good="Lukis seekor hidupan laut misteri dengan warna sekunder jingga cerah pada bahagian badan, memiliki jalinan sentuh cengkerang berduri kasar di bahagian belakang, dan sirip beralun yang licin berkilauan."
  bad="Lukis gambar raksasa laut comel warna-warni sesuka hati."
  explanation="Arahan pertama menetapkan warna sekunder (jingga), jalinan sentuh kasar berduri pada cengkerang, serta kontras dengan sirip licin, menghasilkan gambaran yang sangat jelas bagi AI!"
  peromfuMessage="Sentiasa gabungkan warna sekunder dan jenis jalinan sentuh untuk menghasilkan lukisan AI yang kaya dengan tekstur!"
/>
</Section>

<Section>
## Cabaran 3: Susun Formula Seni Visual & Jalinan 🧩

Mari bantu Peromfu menyusun formula deskripsi seni visual: **[Peranan Pelukis Visual] + [Palet Warna Sekunder] + [Deskripsi Jalinan Sentuh & Tampak] + [Komposisi Seni]**.

<DragDropPrompt
  title="Susun Formula Prompt Seni Visual"
  instruction="Susun blok perkataan mengikut urutan terbaik untuk membimbing AI:"
  pieces={[
    "Sebagai artis ilustrasi seni visual Tahun 2,",
    "gambarkan pemandangan terumbu karang angkasa menggunakan palet warna sekunder ungu dan jingga,",
    "dengan membezakan jalinan sentuh batu karang yang berbonggol kasar dengan jalinan tampak pasir halus yang rata."
  ]}
  correctOrder={[0, 1, 2]}
  successMessage="Cemerlang! Formula deskripsi seni visual anda menggabungkan warna sekunder dan kepelbagaian jalinan dengan sangat indah!"
/>
</Section>

<Section>
## Cabaran 4: Doktor Prompt — Rawat Arahan Seni Lukis 🩺

Peromfu melihat arahan lukisan yang sangat umum: *"Lukis buah-buahan tempatan"*. Mari kita rawat arahan ini dengan memasukkan warna sekunder dan perincian jalinan sentuh!

<PromptDoctor
  title="Rawat Prompt Lukisan Buah Tempatan"
  brokenPrompt="Lukis buah-buahan tempatan"
  problems={[
    { issue: "Tiada Subjek & Warna Khusus", symptom: "Apakah buah yang dilukis dan apa warnanya?", fix: "Lukis sebiji buah nanas ransek dan sebiji buah mangga manis." },
    { issue: "Tiada Warna Sekunder", symptom: "Apakah warna sekunder yang mewarnai buah tersebut?", fix: "Lukis sebiji buah nanas dengan warna sekunder jingga keemasan dan daun hijau, bersebelahan buah mangga ranum." },
    { issue: "Tiada Deskripsi Jalinan Sentuh", symptom: "Bagaimanakah tekstur permukaan kulit buah digambarkan?", fix: "Lukis sebiji buah nanas berwarna sekunder jingga keemasan dengan jalinan sentuh kulit berduri dan berpetak kasar, di sebelah buah mangga yang mempunyai jalinan kulit licin dan berkilat dalam sebuah bakul anyaman." }
  ]}
  healedPrompt="Lukis sebiji buah nanas berwarna sekunder jingga keemasan dengan jalinan sentuh kulit berduri dan berpetak kasar, di sebelah buah mangga yang mempunyai jalinan kulit licin dan berkilat dalam sebuah bakul anyaman."
  successMessage="Syabas! Anda berjaya merawat prompt seni menjadi arahan visual yang kaya dengan warna sekunder dan kontras jalinan sentuh kasar serta licin!"
/>
</Section>

<Section>
## Cabaran Unggul: Jaguh Seni Neptun! 🏆

<Panel character="peromfu" mood="celebrating">
Karya seni yang luar biasa! Anda telah menakluki Mata Penyihir di Neptun dengan menguasai bancuhan warna sekunder, kontras jalinan sentuh permukaan, dan mencipta prompt deskripsi visual yang mempesonakan!
</Panel>

<LevelComplete
  levelSlug="13-2-psv-warna-sekunder-jalinan"
  stars={3}
  message="Tahniah! Anda menguasai warna sekunder dan jalinan sentuh di Planet Neptun!"
/>
</Section>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Year 1 foundational single-concept prompts | Year 2 multi-attribute comparative prompt engineering | Phase 31 / 32 | Moves learners from simple vocabulary selection to structured multi-clause comparisons and constraint prompting. |
| Hard-coded monolingual lessons | Symmetrical bilingual MDX lessons (`ms/` and `en/`) | Phase 10 / 28 | Guarantees authentic linguistic immersion for Malaysian primary students in both national language and English. |
| Silent reading text blocks | Web Speech Synthesis integration with animated speaker button | Phase 30 | Enables accessibility and auditory reinforcement for early readers aged 7–8 in their native language (`ms-MY`). |

**Deprecated/outdated:**
- Bare content word `level` in Malay body copy: Deprecated and strictly forbidden by `scripts/check-ms-vocabulary.js` (replaced by `tahap` or `peringkat`).
- Untranslated English placeholder snippets in Malay MDX files: Prohibited by CI gatekeeper.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | All 8 MDX files use existing exported elements from `src/components/kids/elements/index.ts` without requiring new React components. | Standard Stack | None — verified in `src/components/kids/elements/index.ts:1-15`. |
| A2 | Registering the 4 new slugs in `src/__tests__/kids/subject-lessons-stages.test.ts` expands total tests from 72 to 96. | Validation Architecture | None — math is 16 slugs * 2 locales * 3 tests = 96 tests. |

## Open Questions

1. **How should the 8 lessons be grouped across implementation plans?**
   - What we know: Authoring 4 lessons in 2 languages equals 8 full MDX files plus test updates.
   - What's unclear: Should it be done in one single massive plan or split into two balanced plans?
   - Recommendation: (RESOLVED) Split into two plans: Plan 32-01 covers Musytari (Sains) and Zuhal (Sejarah) [4 MDX files + tests], while Plan 32-02 covers Uranus (RBT) and Neptun (PSV) [4 MDX files + tests], ensuring atomic commits, thorough review, and manageable test waves.

2. **How to guarantee zero vocabulary violations before committing?**
   - What we know: `scripts/check-ms-vocabulary.js` scans all `ms/*.mdx` files on disk.
   - What's unclear: Could new Malay translations accidentally contain banned words?
   - Recommendation: (RESOLVED) Execute `npm run check:vocab` in the task verification step before every commit.

3. **Should Phase 32 touch navigation or level registry files?**
   - What we know: ROADMAP.md defines Phase 33 as "Planetary HUD Feature 2 Wiring & Level Routing" (`NAV-01`, `NAV-02`).
   - What's unclear: Should `src/lib/kids/levels.ts` or `level-content.ts` be updated now?
   - Recommendation: (RESOLVED) No. In strict accordance with the roadmap and Phase 31's proven pattern, Phase 32 limits its scope strictly to authoring the 8 MDX files in `src/content/kids/{ms,en}/` and registering them in `src/__tests__/kids/subject-lessons-stages.test.ts`. Phase 33 will wire them into the HUD and routing.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js build & scripts | ✓ | v24.15.0 | — |
| npm | Package management & scripts | ✓ | 11.12.1 | — |
| Git | Version control & CI | ✓ | 2.47.3 | — |
| Vitest | Test execution | ✓ | ^2.1.8 | — |

**Missing dependencies with no fallback:** None.  
**Missing dependencies with fallback:** None.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest `^2.1.8` [VERIFIED: package.json:63] |
| Config file | `vitest.config.ts` |
| Quick run command | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` |
| Full suite command | `npm test` |
| Vocabulary guard command | `npm run check:vocab` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CURR-OUT-01 | Musytari (Sains) 7-stage interactive lesson in BM & EN | schema/structure | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "10-2-sains-deria-tumbesaran"` | ❌ Wave 0 (authored in Phase 32) |
| CURR-OUT-02 | Zuhal (Sejarah) 7-stage interactive lesson in BM & EN | schema/structure | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "11-2-sejarah-sekolah-komuniti"` | ❌ Wave 0 (authored in Phase 32) |
| CURR-OUT-03 | Uranus (RBT) 7-stage interactive lesson in BM & EN | schema/structure | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "12-2-rbt-alatan-cantuman"` | ❌ Wave 0 (authored in Phase 32) |
| CURR-OUT-04 | Neptun (PSV) 7-stage interactive lesson in BM & EN | schema/structure | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "13-2-psv-warna-sekunder-jalinan"` | ❌ Wave 0 (authored in Phase 32) |
| CURR-OUT-05 | Bilingual symmetry & clean Malay vocabulary validation | static check | `npm run check:vocab` | ✅ `scripts/check-ms-vocabulary.js` |

### Sampling Rate
- **Per task commit:** `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` and `npm run check:vocab`
- **Per wave merge:** `npm run check:vocab && npm test`
- **Phase gate:** All 96 tests green and zero vocabulary infractions before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] `src/content/kids/ms/10-2-sains-deria-tumbesaran.mdx` — Musytari BM lesson (REQ: CURR-OUT-01)
- [ ] `src/content/kids/en/10-2-sains-deria-tumbesaran.mdx` — Jupiter EN lesson (REQ: CURR-OUT-01)
- [ ] `src/content/kids/ms/11-2-sejarah-sekolah-komuniti.mdx` — Zuhal BM lesson (REQ: CURR-OUT-02)
- [ ] `src/content/kids/en/11-2-sejarah-sekolah-komuniti.mdx` — Saturn EN lesson (REQ: CURR-OUT-02)
- [ ] `src/content/kids/ms/12-2-rbt-alatan-cantuman.mdx` — Uranus BM lesson (REQ: CURR-OUT-03)
- [ ] `src/content/kids/en/12-2-rbt-alatan-cantuman.mdx` — Uranus EN lesson (REQ: CURR-OUT-03)
- [ ] `src/content/kids/ms/13-2-psv-warna-sekunder-jalinan.mdx` — Neptun BM lesson (REQ: CURR-OUT-04)
- [ ] `src/content/kids/en/13-2-psv-warna-sekunder-jalinan.mdx` — Neptune EN lesson (REQ: CURR-OUT-04)
- [ ] `src/__tests__/kids/subject-lessons-stages.test.ts` — Register 4 new slugs into `SUBJECT_SLUGS`

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Client-side educational static web app — no user auth required. |
| V3 Session Management | no | Local progress persisted via browser `localStorage`. |
| V4 Access Control | no | All lessons are public open educational resources. |
| V5 Input Validation | yes | MDX compilation with `@next/mdx` guarantees compile-time validation of JSX syntax and prop types; widget inputs fail-closed. |
| V6 Cryptography | no | No cryptographic operations needed. |

### Known Threat Patterns for Static Educational Content

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| XSS via MDX props | Tampering | Props pass through statically compiled React JSX elements with zero `dangerouslySetInnerHTML`. |
| Inappropriate Language | Information Disclosure | Guarded by `scripts/check-ms-vocabulary.js` and strict KSSR curriculum alignment. |

## Sources

### Primary (HIGH confidence)
- `src/lib/kids/planets.ts:1100-1780` — Authentic planetary cartography, geological summaries, and KSSR Year 2 badges for Jupiter, Saturn, Uranus, and Neptune.
- `src/components/kids/elements/index.ts:1-15` — Available kid-friendly UI widgets for 7-stage interactive lessons.
- `src/__tests__/kids/subject-lessons-stages.test.ts:1-61` — Test specification enforcing >= 7 `<Section>` elements and `<LevelComplete>` termination.
- `scripts/check-ms-vocabulary.js:1-162` — Linguistic guard script enforcing Malay vocabulary rules and residual prevention.
- `.planning/phases/32-outer-planets-tahun-2-kssr-curriculum-authoring/32-CONTEXT.md` — Implementation decisions and pedagogical scope.

### Secondary (MEDIUM confidence)
- Kementerian Pendidikan Malaysia (KPM) — DSKP KSSR Semakan Sains, Sejarah, RBT, and PSV Tahun 2 learning standards.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — completely supported by existing packages in `package.json`.
- Architecture: HIGH — follows proven 7-stage canonical progression certified in Phase 10, 28, and 31.
- Pitfalls: HIGH — well-documented edge cases in vocabulary checking and speech synthesis text cleaning.

**Research date:** 2026-11-21  
**Valid until:** 2026-12-31 (Stable in-repo educational architecture)
