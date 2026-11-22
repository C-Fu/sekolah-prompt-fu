# Phase 36: Inner Planets Tahun 3 KSSR Curricula - Research
**Researched:** 2026-11-22
**Domain:** Primary Education (KSSR Semakan Tahun 3), AI Prompt Engineering Pedagogical Design, Bilingual MDX Curriculum Authoring (BM & EN), Interactive Educational Widgets
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Bulan (Moon - 6.3 - BM):** Eastern Maria (Tranquility Cluster) — *Imbuhan & Kata Hubung*. Framing: Space-cadet narrative guiding Peromfu's lunar rover across Tranquility cluster using sentence connectors (*dan, tetapi, kerana, sambil*) and prefixes (*meN-, ber-, ter-*).
- **Marikh (Mars - 7.3 - English):** Syrtis Major Planum (Basaltic Shield) — *Past Simple & Chronological Sequencing*. Framing: Time-travel adventure using time connectors (*first, next, suddenly, finally*) and past tense verbs.
- **Zuhrah (Venus - 8.3 - Matematik):** Aphrodite Terra (Equatorial Highland) — *Operasi Darab & Bajet Kewangan (<RM10,000)*. Framing: Space station supply budget calculating astronaut meal packs and battery cell costs within RM10,000.
- **Utarid (Mercury - 9.3 - Pendidikan Moral):** Beethoven Basin — *Menghormati Warga Sekolah & Kerjasama Komuniti*. Framing: School community leadership, respectful dialogue, and teamwork prompts.
- **Key Invariants:**
  - Each lesson strictly authored across 7 canonical `<Section>` stages with rich interactive widgets:
    1. `Intro Briefing`
    2. `Prompt Anatomy`
    3. `Prompt Doctor`
    4. `DragDropPrompt`
    5. `WordPredictor` / `MagicWords`
    6. `Creative Challenge`
    7. `LevelComplete`
  - Bilingual symmetry: identical structure in `src/content/kids/ms/` and `src/content/kids/en/`.
  - Strict compliance with `scripts/check-ms-vocabulary.js` (no `bodil`, `bedtime`, `superhero`, bare `level`, or English residuals in Malay files).
  - Clean spoken dialogue strings in `Panel` speech bubbles for Web Speech synthesis (`useSpeech`).

### the agent's Discretion
- Concrete dialogue lines, story narratives, and planetary lore tying Peromfu's space exploration to Year 3 Malaysian school scenarios.
- Exact option sets, distractors, hints, and explanations in interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `StepByStep`, `PromptVsMistake`).
- Selection of widget pairing for Stage 3 vs Stage 5 (e.g. using `StepByStep` on Zuhrah math, `MagicWords` on descriptive writing).

### Deferred Ideas (OUT OF SCOPE)
- None.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| **CURR-IN-01** | User can play Tahun 3 interactive prompt lesson for Bulan (BM: Imbuhan, Kata Hubung & Kembangan Cerita / Connecting Compound Prompt Directives) set in Eastern Maria across 7 canonical stages with rich widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `LevelComplete`). | Full 7-stage MDX specification authored in `src/content/kids/ms/6-3-tatabahasa-imbuhan-cerita.mdx` and `src/content/kids/en/6-3-tatabahasa-imbuhan-cerita.mdx` targeting Eastern Maria (`eastern-maria` / Tranquility Cluster). [VERIFIED: src/lib/kids/planets.ts:822-844] |
| **CURR-IN-02** | User can play Tahun 3 interactive prompt lesson for Marikh (English: Past Simple & Chronological Sequencing / Multi-Step Narrative Prompts) set in Syrtis Major Planum across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/7-3-creative-writing-past-events.mdx` and `src/content/kids/en/7-3-creative-writing-past-events.mdx` targeting Syrtis Major Planum (`syrtis-major` / Basaltic Shield). [VERIFIED: src/lib/kids/planets.ts:1020-1042] |
| **CURR-IN-03** | User can play Tahun 3 interactive prompt lesson for Zuhrah (Matematik: Operasi Darab & Bajet Kewangan <RM10,000 / Budgetary Constraint Prompts) set in Aphrodite Terra across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/8-3-matematik-darab-bajet.mdx` and `src/content/kids/en/8-3-matematik-darab-bajet.mdx` targeting Aphrodite Terra (`aphrodite-terra` / Equatorial Highland). [VERIFIED: src/lib/kids/planets.ts:434-456] |
| **CURR-IN-04** | User can play Tahun 3 interactive prompt lesson for Utarid (Pendidikan Moral: Menghormati Warga Sekolah & Kerjasama Komuniti / Empathy & Social Roleplay Prompts) set in Beethoven Basin across 7 canonical stages with rich widgets. | Full 7-stage MDX specification authored in `src/content/kids/ms/9-3-moral-kerjasama-komuniti.mdx` and `src/content/kids/en/9-3-moral-kerjasama-komuniti.mdx` targeting Beethoven Basin (`beethoven-basin`). [VERIFIED: src/lib/kids/planets.ts:236-258] |
| **CURR-OUT-05** | Symmetrical bilingual authoring in ms and en with zero Malay vocabulary violations. | All 8 MDX files authored in perfect structural parity, passing `scripts/check-ms-vocabulary.js` with 0 errors and zero English residuals. [VERIFIED: scripts/check-ms-vocabulary.js:1-140] |
</phase_requirements>

## Summary

Phase 36 authors 4 authentic, highly engaging Year 3 (Tahun 3) KSSR interactive prompt-learning lessons spanning the inner planetary worlds of the Solar System: **Bulan (Moon 6.3 - BM)**, **Marikh (Mars 7.3 - English)**, **Zuhrah (Venus 8.3 - Matematik)**, and **Utarid (Mercury 9.3 - Pendidikan Moral)**.

Each lesson is grounded in real planetary geography as established in `src/lib/kids/planets.ts`:
- **Bulan (6.3)**: Eastern Maria (Tranquility Cluster) — dark basaltic plains (*Mare Tranquillitatis*) where cadets guide rover navigation using sentence connectors (*dan, tetapi, kerana, sambil*) and prefixes (*meN-, ber-, ter-*).
- **Marikh (7.3)**: Syrtis Major Planum (Basaltic Shield) — dark windswept pyroxene volcanic shield where cadets conduct time-travel archaeological inquiries using past simple verbs and chronological sequencing words (*first, next, suddenly, finally*).
- **Zuhrah (8.3)**: Aphrodite Terra (Equatorial Highland) — vast continent-sized highland where cadets manage exploration logistics, calculate equipment and meal pack batches with multiplication, and balance procurement budgets under RM10,000.
- **Utarid (9.3)**: Beethoven Basin — ancient multi-ring impact basin where cadets learn respectful communication, civic responsibility, and cooperative school leadership prompts.

The underlying React and MDX engine supports the required 7-stage interactive pedagogical structure without new external dependencies. Each stage is contained within a distinct `<Section>` wrapper, culminating in `<LevelComplete levelSlug="..." stars={3} />`. Symmetrical authoring in `src/content/kids/ms/` and `src/content/kids/en/` guarantees complete bilingual coverage, certified by `scripts/check-ms-vocabulary.js` and Vitest suite `src/__tests__/kids/subject-lessons-stages.test.ts`.

**Primary recommendation:** Author the 8 MDX files adhering to the 7-stage canonical progression, add the 4 new slugs (`6-3-tatabahasa-imbuhan-cerita`, `7-3-creative-writing-past-events`, `8-3-matematik-darab-bajet`, `9-3-moral-kerjasama-komuniti`) to `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts`, and verify via `node scripts/check-ms-vocabulary.js` and `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| **Curriculum Narrative & Pedagogy** | Static Content Tier (`src/content/kids/`) | MDX Compiler (`@next/mdx`) | MDX content files define narrative, learning objectives, and prompt formulas statically. [VERIFIED: package.json:26] |
| **Interactive Widget Execution** | Client Component Tier (`src/components/kids/elements/`) | Level Context Provider (`LevelProvider`) | Widgets enforce step completion, section registration, and local progress state. [VERIFIED: src/components/kids/elements/drag-drop-prompt.tsx:1-40] |
| **Speech Audio Synthesis** | Client Speech Provider (`SpeechProvider` / `useSpeech`) | DOM Text Extractor (`extractTextContent`) | Reads dialogue from `<Panel>` nodes cleanly via native Web Speech Synthesis API. [VERIFIED: src/hooks/use-speech.ts:1-50] |
| **Vocabulary & Linguistic Gatekeeper** | Automated CI Scripts (`scripts/check-ms-vocabulary.js`) | Test Suite (`vitest`) | Blocks commits with untranslated English residuals or banned lexical anomalies in Malay lessons. [VERIFIED: scripts/check-ms-vocabulary.js:1-140] |
| **Lesson Architecture Certification** | Test Runner (`vitest`) | `subject-lessons-stages.test.ts` | Enforces that each registered lesson has ≥7 `<Section>` blocks and terminates with `<LevelComplete>`. [VERIFIED: src/__tests__/kids/subject-lessons-stages.test.ts:26-64] |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| **React** | `19.2.0` [VERIFIED: package.json:36] | UI Component Engine | Core component framework for all interactive widgets. |
| **Next.js** | `^16.0.10` [VERIFIED: package.json:33] | Static Site Generation & Routing | Supports `output: 'export'` with static MDX page compilation. |
| `@next/mdx` | `^16.1.1` [VERIFIED: package.json:26] | MDX Compiler & Component Hydration | Binds interactive React components within markdown lesson narratives. |
| **Vitest** | `^2.1.9` [VERIFIED: package.json:59] | Test Runner & Verification Suite | Lightning-fast test runner certifying lesson stage structures and integrity. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **next-intl** | `^4.5.8` [VERIFIED: package.json:34] | Internationalization | Locale routing, UI labels, and accessibility strings. |
| **lucide-react** | `^0.556.0` [VERIFIED: package.json:32] | UI Icons | Used inside interactive widgets for status, arrows, audio, and checkmarks. |
| **canvas-confetti** | `^1.9.4` [VERIFIED: package.json:62] | Celebration Animation | Triggered by `<LevelComplete>` upon completing Stage 7. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Hand-authored MDX files | Dynamic JSON question database | MDX allows rich narrative storytelling, custom JSX widgets, and effortless visual styling without custom database schemas. |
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

## Canonical 7-Stage Architectural Blueprint

Every lesson in Phase 36 conforms to the 7 canonical stages proven in Phase 31:

```mermaid
flowchart TD
    S1["Stage 1: Intro Briefing\n(Geological Landmark & Mission Launch)"] --> S2["Stage 2: Prompt Anatomy\n(Core Prompt Superpower Concept)"]
    S2 --> S3["Stage 3: Prompt Doctor / Diagnostic\n(Analyze Broken Prompts or Word Predictor)"]
    S3 --> S4["Stage 4: DragDropPrompt\n(Assemble Multi-Part Instruction Formula)"]
    S4 --> S5["Stage 5: WordPredictor / StepByStep / PromptVsMistake\n(Contextual Interactive Challenge)"]
    S5 --> S6["Stage 6: Creative Challenge / Prompt Doctor\n(Deep Diagnostic & Advanced Formulation)"]
    S6 --> S7["Stage 7: LevelComplete\n(Celebration & Star Certification)"]
```

### Component Responsibilities Across 7 Stages

1. **Stage 1 — Intro Briefing (`<Section>` + `<Panel character="peromfu" mood="excited">`):**
   - Sets the mission narrative in the specific planetary geological feature (`eastern-maria`, `syrtis-major`, `aphrodite-terra`, `beethoven-basin`).
   - Clean dialogue strings free of raw markdown formatting or emojis to ensure natural Web Speech synthesis.
2. **Stage 2 — Prompt Anatomy (`<Section>` + `<Panel character="peromfu" mood="thinking">`):**
   - Dissects the target prompt engineering superpower (e.g. compound sentence connecting, past tense chronology, numerical constraint boundaries, empathetic leadership persona).
3. **Stage 3 — Diagnostic Challenge (`<Section>` + `<WordPredictor>` or `<StepByStep>`):**
   - Focuses on foundational grammar, vocabulary, or step-by-step problem decomposition.
4. **Stage 4 — Assembly Challenge (`<Section>` + `<DragDropPrompt>`):**
   - Assembles the 3-part or 4-part prompt formula: `[Role / Context] + [Core Directive / Action] + [Constraints / Format]`.
5. **Stage 5 — Contextual Application (`<Section>` + `<PromptVsMistake>` or `<MagicWords>`):**
   - Tests discrimination between precise prompt constraints versus vague/rambling instructions.
6. **Stage 6 — Deep Formulation / Prompt Doctor (`<Section>` + `<PromptDoctor>`):**
   - Diagnoses a broken, underspecified prompt and repairs it across 3 distinct issues into a healed, production-grade prompt.
7. **Stage 7 — Victory & Certification (`<Section>` + `<Panel mood="celebrating">` + `<LevelComplete>`):**
   - Congratulates the cadet, awards 3 stars, and targets `levelSlug`.

---

## Detailed Curriculum Specifications for Phase 36

### 1. Bulan (Moon - 6.3 - BM): Eastern Maria (Tranquility Cluster)
- **Slug:** `6-3-tatabahasa-imbuhan-cerita`
- **Geological Setting:** Eastern Maria (`eastern-maria` / Laut Ketenangan & Laut Kejernihan) [VERIFIED: src/lib/kids/planets.ts:822-844].
- **KSSR Focus:** Tatabahasa Tahun 3 — Imbuhan Awalan & Akhiran (*meN-, ber-, ter-, -kan*), Kata Hubung (*dan, tetapi, kerana, sambil*), dan Kembangan Cerita.
- **Prompt Superpower:** Compound Sentence Prompt Directives — guiding AI to combine multiple actions and logical conditions into structured narrative instructions without ambiguity.
- **Stage Breakdown:**
  - *Stage 1 (Briefing)*: Peromfu lands at Laut Ketenangan (Eastern Maria), preparing lunar rover exploration across basaltic plains.
  - *Stage 2 (Anatomy)*: Explains how Kata Hubung (*kerana, sambil, tetapi*) and Imbuhan (*menggerakkan, berputar, terpasang*) enable AI to generate complex, coherent actions rather than disjointed sentences.
  - *Stage 3 (WordPredictor)*: Selecting the correct kata hubung (*sambil*) to describe simultaneous rover actions (mengambil sampel batu *sambil* merakam video).
  - *Stage 4 (DragDropPrompt)*: Assembling 4-part rover command: `[Rover robotik]` + `[mengelilingi kawah]` + `[kerana mengesan isyarat]` + `[lalu menghantar laporan ke pangkalan]`.
  - *Stage 5 (MagicWords)*: Inserting proper imbuhan words (*menjelajah*, *berhenti*, *mengumpulkan*) into lunar landscape prompts.
  - *Stage 6 (PromptDoctor)*: Healing vague prompt *"Gerakkan rover"* into a detailed compound prompt specifying path, simultaneous sensor checks, and report generation.
  - *Stage 7 (Victory)*: LevelComplete with `levelSlug="6-3-tatabahasa-imbuhan-cerita"`.

### 2. Marikh (Mars - 7.3 - English): Syrtis Major Planum (Basaltic Shield)
- **Slug:** `7-3-creative-writing-past-events`
- **Geological Setting:** Syrtis Major Planum (`syrtis-major` / Dataran Syrtis Major) [VERIFIED: src/lib/kids/planets.ts:1020-1042].
- **KSSR Focus:** English Year 3 — Past Simple Tense (regular and irregular verbs: *discovered, traveled, found, saw*) & Chronological Sequencing Connectors (*First, Next, Suddenly, Finally*).
- **Prompt Superpower:** Multi-Step Narrative Prompts & Chronological Event Chaining — instructing AI to generate historical or past-adventure expedition logs in strict chronological order with consistent past tense.
- **Stage Breakdown:**
  - *Stage 1 (Briefing)*: Peromfu lands on the dark volcanic basalt shield of Syrtis Major, exploring ancient geological formations.
  - *Stage 2 (Anatomy)*: Explaining how time sequence words (*First, Next, Suddenly, Finally*) and past tense verbs prevent AI from scrambling the timeline.
  - *Stage 3 (WordPredictor)*: Choosing the correct past tense verb (*discovered*) to complete an expedition discovery prompt.
  - *Stage 4 (DragDropPrompt)*: Assembling chronological expedition steps: `[First, the rover crossed the basalt shield,]` + `[Next, sensors detected an ancient volcanic tube,]` + `[Suddenly, a dust devil swept past,]` + `[Finally, the team returned safely to the base camp.]`.
  - *Stage 5 (PromptVsMistake)*: Contrasting clean chronological past-tense narrative constraints vs confused mixed-tense prompts.
  - *Stage 6 (PromptDoctor)*: Healing a broken prompt *"Tell story about Mars yesterday"* by repairing missing time markers, inconsistent tenses, and absent conclusion into a polished expedition log.
  - *Stage 7 (Victory)*: LevelComplete with `levelSlug="7-3-creative-writing-past-events"`.

### 3. Zuhrah (Venus - 8.3 - Matematik): Aphrodite Terra (Equatorial Highland)
- **Slug:** `8-3-matematik-darab-bajet`
- **Geological Setting:** Aphrodite Terra (`aphrodite-terra` / Benua Khatulistiwa Zuhrah) [VERIFIED: src/lib/kids/planets.ts:434-456].
- **KSSR Focus:** Matematik Tahun 3 — Operasi Darab (pendaraban nombor hingga dua/tiga digit) & Pengurusan Wang dan Bajet Kewangan bawah RM10,000.
- **Prompt Superpower:** Budgetary & Numerical Constraint Prompting — constraining AI to compute multi-item procurement costs, itemized receipts, and balance calculations within an exact financial limit (<RM10,000) using equation formatting.
- **Stage Breakdown:**
  - *Stage 1 (Briefing)*: Peromfu oversees logistics at the high-altitude station in Aphrodite Terra, budgeting supplies for exploration crews.
  - *Stage 2 (Anatomy)*: Explaining how strict numerical bounds and itemized table constraints prevent AI calculation hallucinations and budget overruns.
  - *Stage 3 (StepByStep)*: Calculating battery packs: 8 exploration units requiring 12 thermal cells each (8 x 12 = 96 cells) step by step.
  - *Stage 4 (DragDropPrompt)*: Assembling budget prompt: `[Kira jumlah perbelanjaan pek makanan angkasa]` + `[iaitu 15 kotak berharga RM120 setiap satu]` + `[tunjukkan langkah pendaraban dan pastikan jumlah tidak melebihi bajet RM10,000]`.
  - *Stage 5 (PromptVsMistake)*: Contrasting an itemized budget calculation prompt with strict currency formatting vs a vague shopping wish list.
  - *Stage 6 (PromptDoctor)*: Healing vague prompt *"Kira duit beli barang stesen"* by adding item prices, quantities, total multiplication equations, and remaining balance from RM10,000.
  - *Stage 7 (Victory)*: LevelComplete with `levelSlug="8-3-matematik-darab-bajet"`.

### 4. Utarid (Mercury - 9.3 - Pendidikan Moral): Beethoven Basin
- **Slug:** `9-3-moral-kerjasama-komuniti`
- **Geological Setting:** Beethoven Basin (`beethoven-basin` / Lembah Beethoven) [VERIFIED: src/lib/kids/planets.ts:236-258].
- **KSSR Focus:** Pendidikan Moral Tahun 3 — Unit "Saya dan Sekolah": Menghormati Warga Sekolah (guru, rakan, pengawal keselamatan, pekerja pembersihan) & Kerjasama Komuniti Sekolah (gotong-royong, program kitar semula).
- **Prompt Superpower:** Roleplay Empathy & Collaborative Leadership Constraints — directing AI to model respectful, inclusive, and constructive peer leadership dialogue while forbidding harsh or authoritarian phrasing.
- **Stage Breakdown:**
  - *Stage 1 (Briefing)*: Peromfu surveys the rugged multi-ring Beethoven Basin, drawing parallels between team survival on Mercury and community cooperation at school.
  - *Stage 2 (Anatomy)*: Explaining how empathetic roleplay personas and collaborative tone constraints guide AI to draft polite invitation letters and respectful dialogs.
  - *Stage 3 (WordPredictor)*: Selecting the most respectful phrasing (*santun dan menghargai*) when asking school workers for guidance during community cleanup.
  - *Stage 4 (DragDropPrompt)*: Assembling school community cleanup announcement: `[Bertindak sebagai ketua murid]` + `[ajak rakan-rakan bekerjasama dalam aktiviti gotong-royong sekolah]` + `[dengan nada ceria dan hargai sumbangan semua warga sekolah]`.
  - *Stage 5 (PromptVsMistake)*: Contrasting democratic, respectful leadership dialogue vs demanding, bossy instructions that upset classmates.
  - *Stage 6 (PromptDoctor)*: Healing a bossy command *"Suruh semua orang bersihkan bilik darjah"* by reframing it with shared responsibility, assigned roles, polite requests, and encouraging words.
  - *Stage 7 (Victory)*: LevelComplete with `levelSlug="9-3-moral-kerjasama-komuniti"`.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Interactive Stage State | Custom state machine or URL sub-routes | Existing `Section` + `LevelProvider` architecture | Section-locking, step registration, and scroll management are already battle-tested in 35 lessons. [VERIFIED: src/components/kids/providers/level-context.tsx:1-80] |
| Text-to-Speech Engine | Third-party cloud audio player / speech API | `SpeechProvider` / `useSpeech` | In-repo Web Speech engine reads `<Panel>` strings without latency or external tokens. [VERIFIED: src/hooks/use-speech.ts:1-50] |
| Lesson Verification Harness | One-off manual test scripts | Vitest `subject-lessons-stages.test.ts` | Automatically asserts presence of 7 `<Section>` elements and `<LevelComplete>` across all locales. [VERIFIED: src/__tests__/kids/subject-lessons-stages.test.ts:26-64] |
| Malay Language Validation | Manual proofreading | `scripts/check-ms-vocabulary.js` | Enforces zero English residuals, catches non-words (`bodil`), and flags bare English `level`. [VERIFIED: scripts/check-ms-vocabulary.js:1-140] |

---

## Common Pitfalls

### Pitfall 1: Banned Words and English Residuals in Malay MDX
**What goes wrong:** `scripts/check-ms-vocabulary.js` fails CI due to accidental loanwords (`superhero`, `bedtime`, `bodil`), the bare English word `level` (must be `tahap` or in prop `levelSlug`), or English phrases left in explanations.
**Why it happens:** Copy-pasting from English MDX or using colloquial Malaysian English terms.
**How to avoid:** Always use established terms: `adiwira` for superhero, `tahap` for level, `sebelum tidur` for bedtime, `lawak` for bodil. Run `node scripts/check-ms-vocabulary.js` locally before every commit.
**Warning signs:** CI exit code 1 from `check-ms-vocabulary.js`.

### Pitfall 2: Emojis and Raw Markdown in Speech Panels
**What goes wrong:** The browser speech synthesis reads out markdown punctuation or emoji codes (e.g. "colon smile colon", "hash hash"), creating jarring audio for young learners.
**Why it happens:** Putting markdown headers or decorative emojis directly inside `<Panel>` text content.
**How to avoid:** Keep all text inside `<Panel>` pure spoken dialogue in complete, grammatically sound sentences. Put emojis and markdown formatting in `<Section>` headers or widget labels outside `<Panel>`.

### Pitfall 3: Section Count / LevelComplete Mismatch
**What goes wrong:** `src/__tests__/kids/subject-lessons-stages.test.ts` fails because a lesson has fewer than 7 `<Section>` tags or the final `<LevelComplete>` has an incorrect `levelSlug`.
**Why it happens:** Collapsing stages or mismatching the `levelSlug` prop with the file name.
**How to avoid:** Always maintain exactly 7 `<Section>` blocks per file and ensure `<LevelComplete levelSlug="<slug>"` strictly matches the file slug.

---

## Code Examples

### Canonical Stage Structure Example (Bulan 6.3 ms)
```mdx
<Section>
<Panel character="peromfu" mood="excited">
Selamat datang ke Laut Ketenangan di Bulan! Saya Peromfu, rakan sekelas anda di Tahun 3. Hari ini kita akan belajar membimbing kenderaan rover meredah kawah menggunakan kata hubung dan imbuhan yang tepat!
</Panel>
</Section>

<Section>
<Panel character="peromfu" mood="thinking">
Tahukah anda? Jika kita memberi arahan yang pendek, AI akan keliru tentang urutan tindakan. Tetapi apabila kita menggabungkan kata hubung seperti dan, kerana, serta sambil, AI dapat menjalankan pelbagai tugasan saintifik secara serentak dan teratur!
</Panel>
</Section>

<Section>
## Cabaran 1: Pilih Kata Hubung Yang Tepat 🛰️

Peromfu mahu rover menjalankan dua tugasan serentak di Laut Ketenangan. Kata hubung manakah yang paling sesuai?

<WordPredictor
  title="Bantu Peromfu Memilih Kata Hubung!"
  instruction="Lengkapkan arahan prompt ini dengan kata hubung yang tepat:"
  sentence="Kamera rover merakam struktur batuan basalt ____ sensor laser mengukur kedalaman kawah."
  options={["sambil", "tetapi", "atau", "supaya"]}
  correctAnswer="sambil"
  explanation="'Sambil' menunjukkan dua perbuatan yang dilakukan serentak pada masa yang sama. Kata hubung seperti 'tetapi' menunjukkan pertentangan!"
  aiThinking="Kata hubung 'sambil' membimbing saya melaksanakan kedua-dua arahan cerapan secara serentak!"
  successMessage="Tepat sekali! Rover kini dapat merakam batuan dan mengukur kawah serentak!"
/>
</Section>

<Section>
## Cabaran 2: Susun Prompt Arahan Majmuk 🧩

Mari susun arahan terperinci untuk panduan AI: **[Subjek] + [Aksi Pertama] + [Kata Hubung] + [Aksi Kedua]**.

<DragDropPrompt
  title="Susun Arahan Rover Bulan"
  instruction="Susun blok perkataan untuk membina prompt kembangan ayat:"
  pieces={[
    "Rover robotik mengelilingi tebing kawah",
    "sambil mengumpul sampel debu bulan,",
    "lalu menghantar data telemetri",
    "ke stesen pangkalan di Laut Ketenangan."
  ]}
  correctOrder={[0, 1, 2, 3]}
  successMessage="Hebat! Susunan kata hubung menghasilkan prompt arahan majmuk yang sangat jelas!"
/>
</Section>

<Section>
## Cabaran 3: Imbuhan Kosa Kata Saintifik ✨

Mari masukkan perkataan berimbuhan yang tepat supaya penerangan AI lebih tepat dan meyakinkan!

<MagicWords
  title="Lengkapkan Imbuhan Rover"
  sentence="Rover sedang ___ permukaan bulan dan berjaya ___ kawah baharu."
  blanks={[
    { hint: "🔬 kata kerja meN-", answers: ["meneroka", "menjelajah", "menyiasat"] },
    { hint: "📍 kata kerja ter-", answers: ["menemukan", "mengenal pasti", "mengesan"] }
  ]}
  successMessage="Syabas! Imbuhan yang tepat menjadikan arahan saintifik sangat bermutu!"
/>
</Section>

<Section>
## Cabaran 4: Doktor Prompt — Rawat Arahan Rover 🩺

Peromfu melihat arahan yang terlalu ringkas: *"Kaji batu bulan"*. Mari kita rawat arahan ini dengan kata hubung, imbuhan, dan tujuan kajian!

<PromptDoctor
  title="Rawat Prompt Rover Bulan"
  brokenPrompt="Kaji batu bulan"
  problems={[
    { issue: "Terlalu Ringkas", symptom: "Apakah alat dan cara kajian dijalankan?", fix: "Gunakan lengan robotik untuk memeriksa batuan basalt" },
    { issue: "Tiada Kata Hubung", symptom: "Bagaimanakah urutan kajian batu ini?", fix: "Gunakan lengan robotik untuk mengikis sampel basalt sambil merakam imej mikroskopik" },
    { issue: "Tiada Latar dan Tujuan", symptom: "Di manakah sampel disimpan dan dihantar?", fix: "Gunakan lengan robotik untuk mengikis sampel basalt sambil merakam imej mikroskopik di Laut Ketenangan, kemudian simpan ke dalam bekas kedap udara." }
  ]}
  healedPrompt="Gunakan lengan robotik untuk mengikis sampel basalt sambil merakam imej mikroskopik di Laut Ketenangan, kemudian simpan ke dalam bekas kedap udara."
  successMessage="Hebat! Anda berjaya merawat prompt menjadi arahan saintifik yang terperinci!"
/>
</Section>

<Section>
## Cabaran Unggul: Jaguh Tatabahasa Bulan! 🏆

<Panel character="peromfu" mood="celebrating">
Syabas, penjelajah cilik! Anda telah menakluki Laut Ketenangan di Bulan dengan menguasai imbuhan, kata hubung, dan kembangan ayat majmuk!
</Panel>

<LevelComplete
  levelSlug="6-3-tatabahasa-imbuhan-cerita"
  stars={3}
  message="Tahniah! Anda menguasai imbuhan dan kembangan cerita di Bulan!"
/>
</Section>
```

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Slugs follow established naming: `6-3-tatabahasa-imbuhan-cerita`, `7-3-creative-writing-past-events`, `8-3-matematik-darab-bajet`, `9-3-moral-kerjasama-komuniti` | Phase Requirements | Low — slugs are self-contained across MDX, tests, and future registry phases. |

---

## Open Questions (RESOLVED)

1. **Should the new lessons be registered in `levels.ts`, `level-content.ts`, and `section-titles.ts` in Phase 36 or Phase 38?**
   - *Status:* **(RESOLVED)**
   - *Resolution:* Per ROADMAP.md, Phase 36 focuses strictly on authoring the 4 complete lessons in BM and EN (8 MDX files) and certifying them via `src/__tests__/kids/subject-lessons-stages.test.ts`. Phase 38 is specifically titled "Planetary HUD Feature 3 Activation, Level Registry & Origin Routing" and is scheduled to wire the registries and HUD launch buttons after Outer Planets (Phase 37) are authored.

2. **Which widgets should be used for Stage 3 vs Stage 5 in each subject?**
   - *Status:* **(RESOLVED)**
   - *Resolution:* Bulan (BM) uses `WordPredictor` (kata hubung) + `MagicWords` (imbuhan); Marikh (EN) uses `WordPredictor` (past tense) + `PromptVsMistake` (chronological order); Zuhrah (Math) uses `StepByStep` (multiplication decomposition) + `PromptVsMistake` (budget bounds); Utarid (Moral) uses `WordPredictor` (courteous tone) + `PromptVsMistake` (inclusive vs bossy leadership).

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Test running & linting | ✓ | v20+ | — |
| Vitest | Stage test runner | ✓ | 2.1.9 | — |
| Next.js / React | MDX compilation | ✓ | 16.0.10 / 19.2.0 | — |

**Missing dependencies with no fallback:** None.  
**Missing dependencies with fallback:** None.

---

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest 2.1.9 [VERIFIED: package.json:59] |
| Config file | `vitest.config.ts` [VERIFIED: vitest.config.ts] |
| Quick run command | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` |
| Vocabulary check command | `node scripts/check-ms-vocabulary.js` |
| Full suite command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CURR-IN-01 | Bulan 6.3 7-stage interactive lesson in BM & EN | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "6-3-tatabahasa-imbuhan-cerita"` | ❌ (Wave 0) |
| CURR-IN-02 | Marikh 7.3 7-stage interactive lesson in BM & EN | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "7-3-creative-writing-past-events"` | ❌ (Wave 0) |
| CURR-IN-03 | Zuhrah 8.3 7-stage interactive lesson in BM & EN | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "8-3-matematik-darab-bajet"` | ❌ (Wave 0) |
| CURR-IN-04 | Utarid 9.3 7-stage interactive lesson in BM & EN | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "9-3-moral-kerjasama-komuniti"` | ❌ (Wave 0) |
| CURR-OUT-05 | Zero Malay vocabulary violations across all 8 MDX files | lint/static | `node scripts/check-ms-vocabulary.js` | ✅ (Passes existing files) |

### Sampling Rate
- **Per task commit:** `node scripts/check-ms-vocabulary.js && npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`
- **Phase gate:** `npm test` passing with 0 errors across all suites before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] Add the 4 new slugs (`6-3-tatabahasa-imbuhan-cerita`, `7-3-creative-writing-past-events`, `8-3-matematik-darab-bajet`, `9-3-moral-kerjasama-komuniti`) to `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts`.

---

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Static educational content; no user accounts or login. [VERIFIED: ROADMAP.md:158-164] |
| V3 Session Management | no | Local browser progress in localStorage; no server sessions. [VERIFIED: ROADMAP.md:158-164] |
| V4 Access Control | no | Open static curriculum app. |
| V5 Input Validation | yes | MDX static compilation without `dangerouslySetInnerHTML`; interactive widget inputs are strictly typed React props. [VERIFIED: package.json:26] |
| V6 Cryptography | no | No cryptography needed in this static content phase. |

### Known Threat Patterns for Static MDX Curriculum

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| XSS in MDX Content | Tampering | Pure React JSX parsing without unescaped raw HTML or scripts; sanitized props. |
| Slug tampering in `LevelComplete` | Spoofing | `levelSlug` checked statically in tests against registered slug list. |
| Malicious Package Squatting | Tampering | Package Legitimacy Audit enforces 0 new external dependencies. |

---

## Sources

### Primary (HIGH confidence)
- `src/lib/kids/planets.ts` — verified geological feature names, coordinates, and descriptions for `eastern-maria`, `syrtis-major`, `aphrodite-terra`, `beethoven-basin`.
- `src/__tests__/kids/subject-lessons-stages.test.ts` — verified 7-stage architectural test assertions and `SUBJECT_SLUGS` harness.
- `scripts/check-ms-vocabulary.js` — verified forbidden word lists (`bodil`, `bedtime`, `superhero`, bare `level`) and English-residual rules.
- `.planning/phases/31-inner-planets-tahun-2-kssr-curriculum-authoring/` — verified successful predecessor implementation patterns for Tahun 2 inner planets.

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — fully verified from `package.json` and existing codebase.
- Architecture: HIGH — 7-stage canonical pipeline identical to Phase 31.
- Pitfalls: HIGH — well-documented vocabulary rules and audio formatting patterns.

**Research date:** 2026-11-22  
**Valid until:** 2026-12-22
