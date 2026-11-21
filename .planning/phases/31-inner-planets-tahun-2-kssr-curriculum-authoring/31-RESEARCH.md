# Phase 31: Inner Planets Tahun 2 KSSR Curriculum Authoring - Research
**Researched:** 2026-11-21
**Domain:** Primary Education (KSSR Semakan Tahun 2), AI Prompt Engineering Pedagogical Design, Bilingual MDX Curriculum Authoring (BM & EN)
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Bulan (Moon - BM / The Imbrium Basin):**
  - Slug: `6-2-tatabahasa-kata-adjektif`
  - Focus: Kata Adjektif (sifat, warna, bentuk, pancaindera) & Kembangan Ayat.
  - Prompt Concept: Adding descriptive sensory details and specific adjectives to expand simple prompts into vivid AI instructions.
- **Marikh (Mars - English / Valles Marineris):**
  - Slug: `7-2-creative-writing-routines`
  - Focus: Daily Routines, Family Hobbies, and Time Sequence Connectors.
  - Prompt Concept: Chronological prompt chaining (first, next, then, finally) to guide structured storytelling.
- **Zuhrah (Venus - Matematik / Atalanta Planitia):**
  - Slug: `8-2-matematik-darab-bahagi`
  - Focus: Darab Asas, Bahagi Perkongsian Sama Rata, and Ringgit Malaysia up to RM100.
  - Prompt Concept: Step-by-step mathematical decomposition and numerical constraints in prompts.
- **Utarid (Mercury - Moral / Rembrandt Basin):**
  - Slug: `9-2-moral-keharmonian-keluarga`
  - Focus: Keharmonian Keluarga, Tanggungjawab Diri & Menghormati Warga Emas.
  - Prompt Concept: Empathetic persona constraints, polite tone guidance, and ethical AI assistance.
- **Core Superpower:** Step-by-step constraint prompting (specifying context, who, what, when, format boundaries, and negative constraints: "jangan sebut / do not include").
- **7 Canonical Stages per Lesson:**
  - Stage 1: Pengenalan / Briefing (Peromfu mission setup in planetary geological region).
  - Stage 2: Konsep Asas / Discovery (`WordPredictor` / vocabulary & grammar foundation).
  - Stage 3: Perbandingan / Analysis (`PromptDoctor` or `PromptVsMistake` diagnosing vague prompts).
  - Stage 4: Praktis / Assembly (`DragDropPrompt` assembling structured multi-part instructions).
  - Stage 5: Cabaran / Application (Interactive prompt generation with instant simulated AI feedback).
  - Stage 6: Refleksi / Mastery Check (Reviewing prompt constraints and checking guidelines).
  - Stage 7: Sambutan / Victory (`LevelComplete` celebration with star rewards and planetary badge).
- **Interactive Widgets & Audio Compatibility:**
  - Balanced widget integration across all 7 stages using existing proven components: `WordPredictor`, `PromptDoctor`, `PromptVsMistake`, `DragDropPrompt`, `MagicWords`, `CharacterGuide` (with read-aloud buttons enabled via Phase 30's `useSpeech`), and `LevelComplete`.
  - All text and dialogue nodes must be clean of unescaped markdown/emojis in raw strings so Phase 30's Web Speech engine reads them naturally.
  - Zero English residuals in Malay files, validated via `scripts/check-malay-vocab.js` (aliased to `scripts/check-ms-vocabulary.js`).

### the agent's Discretion
- Concrete dialogue lines, story narratives, and planetary lore tying Peromfu's space exploration to Year 2 Malaysian school scenarios.
- Exact option sets, distractors, hints, and explanations in interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `StepByStep`).
- Selection of widget pairing for Stage 3 vs Stage 5 (e.g. using `StepByStep` on Zuhrah math, `MagicWords` on descriptive writing).

### Deferred Ideas (OUT OF SCOPE)
- None.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| **CURR-IN-01** | User can play Tahun 2 interactive prompt lesson for Bulan (BM: Kata Adjektif & Kembangan Ayat / Sensory & Descriptive Prompting) across 7 canonical stages with rich widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `LevelComplete`). | Full 7-stage MDX specification authored in `src/content/kids/ms/6-2-tatabahasa-kata-adjektif.mdx` and `src/content/kids/en/6-2-tatabahasa-kata-adjektif.mdx` targeting The Imbrium Basin (`imbrium-basin`). |
| **CURR-IN-02** | User can play Tahun 2 interactive prompt lesson for Marikh (English: Daily Routines & Storytelling / Chronological & Step-by-Step Prompting) across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/7-2-creative-writing-routines.mdx` and `src/content/kids/en/7-2-creative-writing-routines.mdx` targeting Valles Marineris (`valles-marineris`). |
| **CURR-IN-03** | User can play Tahun 2 interactive prompt lesson for Zuhrah (Matematik: Darab, Bahagi & Wang / Mathematical Constraint Prompting) across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/8-2-matematik-darab-bahagi.mdx` and `src/content/kids/en/8-2-matematik-darab-bahagi.mdx` targeting Atalanta Planitia (`atalanta-planitia`). |
| **CURR-IN-04** | User can play Tahun 2 interactive prompt lesson for Utarid (Pendidikan Moral: Keharmonian Keluarga & Tanggungjawab / Persona & Polite Constraint Prompting) across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/9-2-moral-keharmonian-keluarga.mdx` and `src/content/kids/en/9-2-moral-keharmonian-keluarga.mdx` targeting Rembrandt Basin (`rembrandt-basin`). |
| **CURR-OUT-05** (partial) | All 4 inner planetary lessons are symmetrically authored in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`) with zero silent fallbacks and strict compliance with `scripts/check-malay-vocab.js` (backed by `scripts/check-ms-vocabulary.js`). | Rigorous language symmetry rules, vocabulary exclusion filters, and test harness integration with `src/__tests__/kids/subject-lessons-stages.test.ts`. |
</phase_requirements>

## Summary

Phase 31 expands Sekolah Prompt-Fu's cosmic curriculum from foundational Tahun 1 lessons to Year 2 (Tahun 2) across the 4 inner celestial worlds: **Bulan (Moon: Bahasa Melayu)**, **Marikh (Mars: English Language)**, **Zuhrah (Venus: Matematik)**, and **Utarid (Mercury: Pendidikan Moral)**. Each world provides an authentic context where Malaysian national syllabus (KSSR Semakan Tahun 2) learning standards merge seamlessly with AI prompt engineering principles.

Primary research verifies that the existing component ecosystem (`mdx-components.tsx:53-65` providing `Section`, `Panel`, `WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `StepByStep`, `PromptVsMistake`, and `LevelComplete`) completely supports the required 7-stage interactive pedagogical structure without requiring new external npm packages. Every stage mounts within an individual `<Section>` wrapper, and the terminal stage culminates with `<LevelComplete levelSlug="..." stars={3} />`.

All 4 lessons must be symmetrically authored in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`), producing 8 MDX files total. The Malay files are strictly guarded by `scripts/check-ms-vocabulary.js` (ensuring no banned non-words, no bare English word "level", and no English residuals). Furthermore, dialogue nodes in `<Panel>` will be immediately voiced by Phase 30's Web Speech engine (`useSpeech`), requiring plain text clean of raw emojis or unescaped markdown punctuation.

**Primary recommendation:** Author the 8 MDX files adhering to the 7-stage canonical progression, update `src/__tests__/kids/subject-lessons-stages.test.ts` to include the 4 new slugs in `SUBJECT_SLUGS`, and verify compliance using `npm run lint:ms` and `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| **Curriculum Content & Lesson Narrative** | Static Content Tier (`src/content/kids/`) | MDX Compiler (`@next/mdx`) | MDX content files define educational narrative, challenges, and prompt formulas statically. |
| **Component Hydration & Stage Locking** | Client Component Tier (`src/components/kids/elements/`) | Level Context Provider (`LevelProvider`) | Interactive widgets enforce step completion, section registration, and local state persistence. |
| **Speech Audio Synthesis** | Client Speech Provider (`SpeechProvider` / `useSpeech`) | DOM Text Extractor (`extractTextContent`) | Extracts clean dialogue text from `<Panel>` nodes and speaks via browser Web Speech Synthesis API. |
| **Vocabulary & Linguistic Gatekeeper** | Automated CI Scripts (`scripts/check-ms-vocabulary.js`) | Test Suite (`vitest`) | Blocks commits with untranslated English residuals or banned lexical anomalies in Malay lessons. |
| **Lesson Progression & Star Tracking** | LocalStorage Persistence (`src/lib/kids/progress.ts`) | Navigation Routing (`next/navigation`) | Client-side progress tracking without backend database requirements. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| **React** | `19.2.0` [VERIFIED: package.json:36] | UI Component Engine | Core framework for all kids interactive widgets. |
| **Next.js** | `^16.0.10` [VERIFIED: package.json:33] | Static Site Generation & Routing | Supports `output: 'export'` with static MDX page compilation. |
| `@next/mdx` | `^16.1.1` [VERIFIED: package.json:26] | MDX Page & Component Rendering | Binds interactive React components inside markdown lesson narratives. |
| **Vitest** | `^2.1.9` [VERIFIED: package.json:59] | Test Runner & Verification Suite | Lightning-fast test runner certifying lesson stage structures and integrity. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **next-intl** | `^4.5.8` [VERIFIED: package.json:34] | Internationalization | Locale routing, UI labels, and accessibility strings. |
| **lucide-react** | `^0.556.0` [VERIFIED: package.json:32] | UI Icons | Used inside interactive widgets for status, arrows, audio, and checks. |
| **canvas-confetti** | `^1.9.4` [VERIFIED: package.json:62] | Celebration Animation | Triggered by `<LevelComplete>` upon completing Stage 7. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Hand-authored MDX files | JSON-based dynamic question schema | MDX allows rich narrative storytelling, custom JSX widgets, and effortless visual styling without custom schema overhead. |
| Single language with auto-translation | Symmetrical separate MDX files (`en/` and `ms/`) | Auto-translation produces unnatural phrasing for Malaysian primary syllabus; separate files ensure native cultural idioms and curriculum compliance. |

**Installation:**
No new packages are needed for this phase. All required components and libraries are already installed in `node_modules`.

## Package Legitimacy Audit

No new external npm packages are being installed. All dependencies used are existing, trusted dependencies vetted in prior phases.

| Package | Registry | Age | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|-----|-----------|-------------|---------|-------------|
| *None* (Phase is 100% in-repo content authoring) | — | — | — | — | [OK] | Approved |

**Packages removed due to [SLOP] verdict:** None.  
**Packages flagged as suspicious [SUS]:** None.

## Architecture Patterns

### System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                        Planetary Exploration Entry Point                          |
|                     (Planetary Explorer / Direct Route /level/[slug])             |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                        LevelContentWrapper (Client Host)                          |
|                   Resolves Theme (moon, mars, venus, mercury)                     |
|                   Mounts LevelSlides & Identity Registry                          |
+-----------------------------------------------------------------------------------+
                                         │
        ┌────────────────────────────────┼────────────────────────────────┐
        ▼                                ▼                                ▼
  [Locale: 'ms']                   [Locale: 'en']               [Stage Navigation]
src/content/kids/ms/             src/content/kids/en/          Fail-closed locking:
  6-2, 7-2, 8-2, 9-2               6-2, 7-2, 8-2, 9-2          Next locked until
                                                               stage requirement
                                                               is complete.
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                          7-Stage Canonical MDX Structure                          |
|                                                                                   |
|  Stage 1: <Section> Briefing & Geological Region Lore                             |
|  Stage 2: <Section> Concept Discovery (Adjectives, Sequences, Constraints, Persona)|
|  Stage 3: <Section> Analysis Challenge (WordPredictor / StepByStep)               |
|  Stage 4: <Section> Assembly Challenge (DragDropPrompt Multi-Part Formula)        |
|  Stage 5: <Section> Application Challenge (MagicWords / PromptVsMistake)          |
|  Stage 6: <Section> Prompt Doctor (Diagnosing & Healing Weak Prompts)             |
|  Stage 7: <Section> Boss Celebration & <LevelComplete>                            |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                    Audio Narration Bridge (Web Speech Engine)                     |
|           <Panel> -> extractTextContent() -> SpeechProvider.speak()               |
+-----------------------------------------------------------------------------------+
```

### Recommended Project Structure
```
src/
├── content/
│   └── kids/
│       ├── ms/
│       │   ├── 6-2-tatabahasa-kata-adjektif.mdx      # [NEW] Bulan BM Tahun 2
│       │   ├── 7-2-creative-writing-routines.mdx     # [NEW] Marikh English Tahun 2
│       │   ├── 8-2-matematik-darab-bahagi.mdx        # [NEW] Zuhrah Matematik Tahun 2
│       │   └── 9-2-moral-keharmonian-keluarga.mdx    # [NEW] Utarid Moral Tahun 2
│       └── en/
│           ├── 6-2-tatabahasa-kata-adjektif.mdx      # [NEW] Moon BM in English
│           ├── 7-2-creative-writing-routines.mdx     # [NEW] Mars English in English
│           ├── 8-2-matematik-darab-bahagi.mdx        # [NEW] Venus Math in English
│           └── 9-2-moral-keharmonian-keluarga.mdx    # [NEW] Mercury Moral in English
└── __tests__/
    └── kids/
        └── subject-lessons-stages.test.ts            # [UPDATE] Add 4 new slugs
```

### Pattern 1: 7-Stage Canonical Stage Progression
Each lesson must adhere strictly to the 7 canonical stages established in Phase 10 and Phase 28:
1. **Stage 1 (Briefing):** Peromfu character briefing setting the scene at the authentic geological landmark (e.g. Lembah Imbrium on Bulan, Valles Marineris on Marikh, Atalanta Planitia on Zuhrah, Lembah Rembrandt on Utarid).
2. **Stage 2 (Discovery):** Conceptual explanation connecting subject grammar/math/moral to prompt crafting superpower.
3. **Stage 3 (Analysis Challenge):** Focused choice challenge (`WordPredictor` or `StepByStep`) building foundational discernment.
4. **Stage 4 (Assembly Challenge):** Multi-part formula assembly (`DragDropPrompt`) enforcing prompt structural syntax.
5. **Stage 5 (Application Challenge):** Dynamic prompt exploration (`MagicWords` or `PromptVsMistake`) applying constraints.
6. **Stage 6 (Prompt Doctor):** Fixing a broken/vague prompt with iterative diagnose-and-repair stages (`PromptDoctor`).
7. **Stage 7 (Victory & Star Reward):** Celebrating completion with `<Panel character="peromfu" mood="celebrating">` and `<LevelComplete levelSlug="..." stars={3} />`.

### Pattern 2: Speech-Ready Clean Dialogue Nodes
All dialogue text inside `<Panel>` tags is spoken aloud by Phase 30's Web Speech engine (`extractTextContent`):
- Avoid raw markdown symbols inside text strings (e.g. avoid raw asterisks `**` or markdown links inside strings passed to helper attributes).
- Keep emojis out of spoken instruction strings, or ensure they sit outside text passages, as speech synthesizers verbalize them literally (e.g. "sparkles", "smiling face").
- Use natural punctuation (periods, commas, question marks) so the speech engine pauses with natural human rhythm.

### Pattern 3: Vocabulary and Linguistic Symmetry
The guard script `scripts/check-ms-vocabulary.js` enforces strict checks on `src/content/kids/ms/*.mdx`:
- **Banned Words:** `bodil` (use `lawak`), `bedtime` (use `sebelum tidur`), `superhero` (use `adiwira`).
- **Bare English "level":** Never use the word `level` in Malay body copy; use `tahap` or `peringkat`. (Note: JSX attribute `levelSlug="6-2-..."` is allowed).
- **English Residuals:** Never include English phrases (`bahasa inggeris`, `The cat sat`, `on the mat`) in Malay MDX files.
- **Pure Malay Content:** Explanations, button labels, hints, and feedback messages in `ms/` files must be authentic Bahasa Melayu.

### Anti-Patterns to Avoid
- **Fewer than 7 `<Section>` blocks:** Failing `subject-lessons-stages.test.ts` (requires `sectionMatches.length >= 7`).
- **Missing or mismatched `levelSlug` on `<LevelComplete>`:** Breaks origin tracking and progress saving.
- **Inconsistent bilingual content:** Leaving English phrases or placeholders in Malay MDX files causes immediate CI test failure via `npm run check:vocab`.
- **Registering slugs prematurely in Phase 31:** Phase 33 is explicitly dedicated to HUD and level registry integration (`NAV-01`, `NAV-02`). Phase 31 focuses exclusively on authoring the 8 MDX files and adding them to the test harness `subject-lessons-stages.test.ts`.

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

### Pitfall 1: Unbalanced JSX Braces in MDX Code Blocks or Props
**What goes wrong:** MDX compilation fails during Next.js build with obscure JSX parsing errors.
**Why it happens:** Array props like `options={["a", "b"]}` or object arrays in `problems={[...]}` having missing closing brackets or unescaped quotes.
**How to avoid:** Always format JSX props cleanly with multi-line readability and run `npx tsc --noEmit` and `npm test` before committing.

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

### 1. Bulan (BM): `6-2-tatabahasa-kata-adjektif.mdx` (Malay Pattern)
```mdx
<Section>
<Panel character="peromfu" mood="excited">
Selamat datang ke **Bulan (Planet Bahasa Melayu)**! 🌕 Saya **Peromfu**, rakan sekelas anda di Tahun 2. Kita telah mendarat di **Lembah Imbrium (The Imbrium Basin)** yang dikelilingi pergunungan Montes Apenninus yang tersergam indah! Hari ini, kita akan belajar menggunakan **Kata Adjektif** untuk menjadikan arahan lukisan AI lebih memukau.
</Panel>
</Section>

<Section>
<Panel character="peromfu" mood="thinking">
Tahukah anda? Jika kita hanya memberitahu AI "Lukis rumah", AI tidak tahu rupa atau warnanya! Tetapi apabila kita menambah **Kata Adjektif** (sifat, warna, bentuk, dan pancaindera), AI dapat melukis gambaran yang tepat seperti dalam imaginasi kita!
</Panel>
</Section>

<Section>
## Cabaran 1: Pilih Kata Adjektif Yang Jelas 🎨

Peromfu mahu AI melukis kubah stesen angkasa di Lembah Imbrium. Kata adjektif manakah yang paling sesuai menerangkan bentuk dan rupanya?

<WordPredictor
  title="Bantu Peromfu Memilih Kata Adjektif!"
  instruction="Lengkapkan arahan prompt ini dengan kata adjektif bentuk yang tepat:"
  sentence="Lukis sebuah kubah pencerapan stesen angkasa yang berbentuk ____ dan bersinar terang."
  options={["bulat", "makan", "semalam", "berlari"]}
  correctAnswer="bulat"
  explanation="'Bulat' ialah kata adjektif bentuk yang menerangkan rupa kubah pencerapan. Kata kerja seperti 'makan' atau 'berlari' tidak menerangkan bentuk objek!"
  aiThinking="Kata adjektif 'bulat' membantu saya melukis bentuk geometri kubah pencerapan dengan tepat!"
  successMessage="Tepat sekali! AI kini dapat membayangkan kubah bulat yang sempurna di permukaan Bulan!"
/>
</Section>

<Section>
## Cabaran 2: Bina Prompt Kembangan Ayat 📝

Mari kita susun arahan terperinci mengikut susunan: **[Watak/Objek] + [Kata Adjektif Sifat] + [Aksi] + [Latar Tempat]**.

<DragDropPrompt
  title="Susun Arahan Lengkap untuk AI"
  instruction="Susun blok perkataan untuk membina prompt kembangan ayat yang terperinci:"
  pieces={[
    "Seekor kucing robot comel",
    "berbulu putih berkilau",
    "sedang memerhatikan bintang",
    "dari tingkap kubah Lembah Imbrium."
  ]}
  correctOrder={[0, 1, 2, 3]}
  successMessage="Hebat! Susunan kata adjektif dan latar tempat menghasilkan arahan yang sangat jelas!"
/>
</Section>

<Section>
## Cabaran 3: Tambah Butiran Pancaindera ✨

Mari masukkan kata adjektif warna, rupa dan suasana supaya lukisan AI bertambah hidup!

<MagicWords
  title="Perincikan Butiran Pemandangan"
  sentence="Sila lukis pemandangan kawah Bulan yang ___ dengan hamparan debu ___ di bawah langit ___."
  blanks={[
    { hint: "🌕 sifat kawah", answers: ["luas terbentang", "sunyi sepi", "tenang damai", "tersergam indah"] },
    { hint: "✨ rupa debu", answers: ["kelabu perak", "halus bersinar", "putih keemasan", "lembut gebu"] },
    { hint: "🌌 suasana langit", answers: ["hitam pekat", "penuh bintang", "gelap berbintang", "indah berkilauan"] }
  ]}
  successMessage="Syabas! Gabungan kata sifat pancaindera menjadikan pemandangan sungguh menawan!"
/>
</Section>

<Section>
## Cabaran 4: Doktor Prompt — Rawat Arahan Kabur 🩺

Peromfu melihat arahan yang terlalu ringkas: *"Lukis rover angkasa"*. Mari kita rawat arahan ini dengan kata adjektif warna, saiz dan kelajuan!

<PromptDoctor
  title="Rawat Prompt Rover Angkasa"
  brokenPrompt="Lukis rover angkasa"
  problems={[
    { issue: "Terlalu Ringkas", symptom: "Apakah jenis dan saiz rover ini?", fix: "Lukis sebuah kenderaan rover angkasa yang kecil dan tangkas" },
    { issue: "Tiada Warna & Ciri", symptom: "Apakah warna badan rover itu?", fix: "Lukis sebuah rover angkasa kecil berwarna merah menyala dengan roda getah besar" },
    { issue: "Tiada Latar & Suasana", symptom: "Di manakah rover ini dipandu?", fix: "Lukis sebuah rover angkasa kecil berwarna merah menyala bergerak pantas meredah kawah pasir keemasan di Lembah Imbrium" }
  ]}
  healedPrompt="Lukis sebuah rover angkasa kecil berwarna merah menyala bergerak pantas meredah kawah pasir keemasan di Lembah Imbrium"
  successMessage="Hebat! Anda berjaya merawat prompt menjadi arahan deskriptif yang sangat lengkap!"
/>
</Section>

<Section>
## Cabaran Unggul: Jaguh Kata Adjektif! 🏆

<Panel character="peromfu" mood="celebrating">
Syabas, penjelajah cilik! Anda telah menakluki cabaran Bahasa Melayu Tahun 2 di Lembah Imbrium dengan menguasai kata adjektif warna, bentuk, sifat, dan kembangan ayat!
</Panel>

<LevelComplete
  levelSlug="6-2-tatabahasa-kata-adjektif"
  stars={3}
  message="Tahniah! Anda menguasai kata adjektif dan kembangan ayat di Bulan!"
/>
</Section>
```

### 2. Marikh (English): `7-2-creative-writing-routines.mdx` (English Pattern)
```mdx
<Section>
<Panel character="peromfu" mood="excited">
Welcome to **Mars (English Language Planet)**! 🔴 I am **Peromfu**, your Year 2 companion. We have descended into the mighty **Valles Marineris (The Grand Chasm)**, the deepest canyon system in the Solar System! Today, we will guide AI to write exciting stories about daily routines using **Time Sequence Connectors**!
</Panel>
</Section>

<Section>
<Panel character="peromfu" mood="thinking">
When we tell AI to write a story about our day, AI needs clear time connectors: **First**, **Next**, **Then**, and **Finally**. Without these words, events get mixed up and the robot might eat breakfast after going to sleep!
</Panel>
</Section>

<Section>
## Challenge 1: Choose the Sequence Connector ⏰

Peromfu wants the AI to begin an astronaut morning routine story. Which word indicates the starting step?

<WordPredictor
  title="Help Peromfu Order the Routine!"
  instruction="Complete this story prompt with the correct beginning time connector:"
  sentence="____, astronaut Maya checks her spacesuit oxygen gauge before opening the airlock."
  options={["First", "Yesterday", "Never", "Suddenly"]}
  correctAnswer="First"
  explanation="'First' is the primary sequence connector indicating the beginning of an orderly routine. Words like 'Yesterday' or 'Never' do not show chronological sequence!"
  aiThinking="The connector 'First' tells me to start the story timeline right here at step one!"
  successMessage="Spot on! The AI understands this is the first action of the day!"
/>
</Section>

<Section>
## Challenge 2: Assemble the Chronological Story Chain 🔗

Let's assemble a complete step-by-step routine for exploring Valles Marineris:

<DragDropPrompt
  title="Assemble the Step-by-Step Prompt"
  instruction="Order the chronological steps from morning wake-up to the canyon mission:"
  pieces={[
    "First, wake up and eat a healthy space breakfast.",
    "Next, put on the heavy thermal spacesuit.",
    "Then, board the canyon explorer rover.",
    "Finally, collect shiny mineral rocks at Valles Marineris."
  ]}
  correctOrder={[0, 1, 2, 3]}
  successMessage="Awesome! Chronological prompt chaining guides the AI to tell a structured, orderly story!"
/>
</Section>

<Section>
## Challenge 3: Daily Routine Magic Words 🚀

Help Peromfu customize a fun daily family routine on Mars:

<MagicWords
  title="Customize the Routine Prompt"
  sentence="In the morning, our family loves to ___ and then ___ before we ___."
  blanks={[
    { hint: "🌅 morning activity", answers: ["water the greenhouse plants", "exercise in low gravity", "bake warm oatmeal cookies", "read space books"] },
    { hint: "🛠️ daytime project", answers: ["repair the solar panels", "paint Martian rocks", "fly small sensor drones", "clean the rover cabin"] },
    { hint: "🌌 evening routine", answers: ["stargaze through the canyon telescope", "share bedtime tales", "sing cozy songs", "plan tomorrow's exploration"] }
  ]}
  successMessage="Splendid! You created a delightful and orderly family routine prompt!"
/>
</Section>

<Section>
## Challenge 4: Prompt Doctor — Fix the Jumbled Story 🩺

A classmate wrote a disorganized prompt: *"Tell what I do on Mars"*. Let's heal it by adding chronological steps, specific actions, and clear endings!

<PromptDoctor
  title="Heal the Routine Prompt"
  brokenPrompt="Tell what I do on Mars"
  problems={[
    { issue: "No Sequence", symptom: "Events happen randomly without order", fix: "Write a 3-step morning routine using First, Next, and Finally" },
    { issue: "Missing Character & Setting", symptom: "Who is doing what, and where?", fix: "Write a 3-step routine for cadet Leo exploring the cliffs of Valles Marineris using First, Next, and Finally" },
    { issue: "No Format Constraint", symptom: "AI writes an endless rambling essay", fix: "Act as a storyteller. Write a short 3-paragraph story of cadet Leo's morning at Valles Marineris using First, Next, and Finally in simple Year 2 sentences." }
  ]}
  healedPrompt="Act as a storyteller. Write a short 3-paragraph story of cadet Leo's morning at Valles Marineris using First, Next, and Finally in simple Year 2 sentences."
  successMessage="Outstanding! You transformed a vague prompt into a clear, chronological storytelling masterwork!"
/>
</Section>

<Section>
## Mastery Boss: Storytelling Champion! 🏆

<Panel character="peromfu" mood="celebrating">
Spectacular work, space explorer! You conquered the challenges of Valles Marineris on Mars by mastering chronological sequence connectors and structured story prompts!
</Panel>

<LevelComplete
  levelSlug="7-2-creative-writing-routines"
  stars={3}
  message="You mastered daily routines and chronological prompts on Mars!"
/>
</Section>
```

### 3. Zuhrah (Matematik): `8-2-matematik-darab-bahagi.mdx` (Malay Pattern)
- Context: Atalanta Planitia (`atalanta-planitia`) / Dataran Atalanta.
- Concept: Darab Asas (kumpulan sama banyak / repeated addition), Bahagi Perkongsian Sama Rata, and Ringgit Malaysia up to RM100.
- Superpower: Mathematical Constraint Prompting (showing step-by-step working, grouping, and clean mathematical equations).
- Widgets: `StepByStep` (Darab: 4 kotak bateri solar x 5 sel = 20 sel tenaga), `PromptVsMistake` (Bahagi: membahagikan 18 kristal sama rata kepada 3 robot pembantu), `DragDropPrompt` (Pengiraan belanjawan RM30 + RM45 dalam lingkungan RM100), `PromptDoctor` (Rawat prompt matematik tanpa angka dan format), `LevelComplete`.

### 4. Utarid (Pendidikan Moral): `9-2-moral-keharmonian-keluarga.mdx` (Malay Pattern)
- Context: Rembrandt Basin (`rembrandt-basin`) / Lembah Rembrandt.
- Concept: Keharmonian Keluarga, Tanggungjawab Diri & Menghormati Warga Emas.
- Superpower: Persona & Polite Constraint Prompting (empathetic persona, respectful tone, positive conflict resolution, negative constraint: "jangan gunakan perkataan kasar / do not use rude language").
- Widgets: `WordPredictor` (memilih ucapan santun apabila berbual dengan datuk dan nenek), `PromptVsMistake` (arahan menyelesaikan perselisihan faham adik-beradik secara tolak ansur vs arahan menengking), `DragDropPrompt` (susunan 3 bahagian arahan bantuan keluarga ikhlas), `PromptDoctor` (rawat prompt kasar menjadi bimbingan tolong-menolong penuh kasih sayang), `LevelComplete`.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Unstructured single-page text prompts | 7-Stage canonical progression (`<Section>` + interactive widgets) | Phase 10 / Phase 28 | Progressive challenge unlock prevents cognitive overload for 7-8 year old students. |
| Hardcoded English-only activities | Symmetrical `src/content/kids/ms` & `en` with vocab guards | Phase 14 / Phase 28 | Zero silent fallback, culturally authentic Malaysian KSSR context. |
| Silent reading only | Built-in text-to-speech with visual animated pulse in `<Panel>` | Phase 30 (`useSpeech`) | Accessible auditory reinforcement for emerging young readers. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Slugs `6-2-tatabahasa-kata-adjektif`, `7-2-creative-writing-routines`, `8-2-matematik-darab-bahagi`, and `9-2-moral-keharmonian-keluarga` are locked decisions from CONTEXT.md. | Locked Decisions | LOW — Explicitly specified in `31-CONTEXT.md:8-25`. |
| A2 | Phase 31 only authors the 8 MDX files and updates `subject-lessons-stages.test.ts`, deferring HUD/level registry integration to Phase 33 (`NAV-01`, `NAV-02`). | Architecture Patterns | LOW — Verified against `.planning/REQUIREMENTS.md:27-29` and `.planning/ROADMAP.md:57-58`. |

## Open Questions

1. **How should `subject-lessons-stages.test.ts` be updated in Phase 31? (RESOLVED)**
   - *Resolution:* Add the 4 new slugs (`6-2-tatabahasa-kata-adjektif`, `7-2-creative-writing-routines`, `8-2-matematik-darab-bahagi`, `9-2-moral-keharmonian-keluarga`) into `SUBJECT_SLUGS`. The test suite will automatically verify that all 4 exist in `ms/` and `en/`, contain >= 7 `<Section>` elements, and culminate in `<LevelComplete levelSlug="..." />`.
2. **Does Phase 31 need to modify `messages/en.json` or `messages/ms.json`? (RESOLVED)**
   - *Resolution:* While `NAV-02` handles full app registry in Phase 33, adding title and description keys in `messages/en.json` and `messages/ms.json` (`kids.levels.6_2_...`, `kids.levels.7_2_...`, etc.) during Phase 31 is good practice so translation checks stay fully synchronized.
3. **What is the exact vocabulary script path? (RESOLVED)**
   - *Resolution:* The requirement references `scripts/check-malay-vocab.js`, which in the codebase is implemented as `scripts/check-ms-vocabulary.js` (and aliased as `npm run check:vocab` / `npm run lint:ms`). All Malay files must pass this script cleanly with zero infractions.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| **Node.js** | Build & test runner | ✓ | `v24.15.0` | — |
| **npm** | Package manager & scripts | ✓ | `11.12.1` | — |
| **Vitest** | Test runner | ✓ | `2.1.9` | — |
| **TypeScript / tsc** | Type checking | ✓ | `5.9.3` | — |

**Missing dependencies with no fallback:** None.  
**Missing dependencies with fallback:** None.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest `2.1.9` |
| Config file | `vitest.config.ts` |
| Quick run command | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` |
| Full suite command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| **CURR-IN-01** | User can play Tahun 2 lesson for Bulan (BM: Kata Adjektif) across 7 stages with rich widgets | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "6-2-tatabahasa-kata-adjektif"` | ✅ (needs slug in test array) |
| **CURR-IN-02** | User can play Tahun 2 lesson for Marikh (English: Routines) across 7 stages with rich widgets | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "7-2-creative-writing-routines"` | ✅ (needs slug in test array) |
| **CURR-IN-03** | User can play Tahun 2 lesson for Zuhrah (Matematik: Darab & Bahagi) across 7 stages with rich widgets | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "8-2-matematik-darab-bahagi"` | ✅ (needs slug in test array) |
| **CURR-IN-04** | User can play Tahun 2 lesson for Utarid (Pendidikan Moral: Keharmonian) across 7 stages with rich widgets | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "9-2-moral-keharmonian-keluarga"` | ✅ (needs slug in test array) |
| **CURR-OUT-05** | All lessons authored symmetrically in `ms/` and `en/` with zero silent fallback and vocabulary guard pass | verification | `npm run lint:ms && npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` | ✅ (existing scripts) |

### Sampling Rate
- **Per task commit:** `node scripts/check-ms-vocabulary.js && npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`
- **Per wave merge:** `npm run verify`
- **Phase gate:** Full test suite green (351+ tests) and `check:vocab` passing with 0 errors.

### Wave 0 Gaps
- [ ] Add 4 new slugs (`6-2-tatabahasa-kata-adjektif`, `7-2-creative-writing-routines`, `8-2-matematik-darab-bahagi`, `9-2-moral-keharmonian-keluarga`) to `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts`.

## Security Domain

### Applicable ASVS Categories
| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | yes | In-memory interactive widgets validate selected choices and bounds without server reflection. |
| V14 Configuration | yes | Static export with unoptimized images and zero server-side dynamic execution. |

### Known Threat Patterns for Static Educational Content
| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| XSS in MDX Content | Tampering | MDX compilation strictly sandboxed through React JSX components; no raw HTML `<script>` tags allowed. |
| Open Redirection | Spoofing | `LevelComplete` and navigation URLs use allowlisted internal route helpers (`buildLessonUrl`, `attachOriginToRoute`). |

## Sources

### Primary (HIGH confidence)
- `src/lib/kids/planets.ts:210-230` [VERIFIED: in-repo] — Rembrandt Basin (Utarid feature 2) cartographic and pedagogical metadata.
- `src/lib/kids/planets.ts:400-420` [VERIFIED: in-repo] — Atalanta Planitia (Zuhrah feature 2) cartographic and pedagogical metadata.
- `src/lib/kids/planets.ts:780-800` [VERIFIED: in-repo] — The Imbrium Basin (Bulan feature 2) cartographic and pedagogical metadata.
- `src/lib/kids/planets.ts:970-990` [VERIFIED: in-repo] — Valles Marineris (Marikh feature 2) cartographic and pedagogical metadata.
- `src/__tests__/kids/subject-lessons-stages.test.ts:1-57` [VERIFIED: in-repo] — 7-stage architectural test harness for planetary subject lessons.
- `scripts/check-ms-vocabulary.js:1-162` [VERIFIED: in-repo] — Vocabulary consistency guard for Malay MDX content.
- `mdx-components.tsx:1-66` [VERIFIED: in-repo] — Global MDX component mappings for interactive kids elements.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — Tested against project's existing Next.js, React 19, and Vitest suite.
- Architecture: HIGH — Follows established and proven 7-stage MDX pattern from Phase 10 and Phase 28.
- Pitfalls: HIGH — Grounded in actual CI vocabulary scripts, JSX parser constraints, and audio synthesis quirks.

**Research date:** 2026-11-21  
**Valid until:** 2026-12-21 (30 days)
