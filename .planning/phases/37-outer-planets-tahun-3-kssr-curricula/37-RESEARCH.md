# Phase 37: Outer Planets Tahun 3 KSSR Curricula - Research
**Researched:** 2026-11-23
**Domain:** Primary Education (KSSR Semakan 2017 Tahun 3), AI Prompt Engineering Pedagogical Design, Bilingual MDX Curriculum Authoring (BM & EN), Interactive Educational Widgets
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Musytari (Jupiter - 10.3 - Sains):** Feature 3 `north-temperate-belt` (Jalur Suhu Utara) — `10-3-sains-haiwan-gigi-tumbuhan` (Tabiat Pemakanan Haiwan, Struktur Gigi & Ciri Tumbuhan). [VERIFIED: .planning/phases/37-outer-planets-tahun-3-kssr-curricula/37-CONTEXT.md:5]
  - Core Topics: Tabiat Pemakanan Haiwan (Herbivor, Karnivor, Omnivor), Struktur Kegigian (Gigi kacip memotong, Gigi taring mengoyak, Gigi geraham melumatkan makanan), Ciri Tumbuhan (Urat daun jejala/selari, akar tunjang/serabut, berbunga/tidak berbunga, habitat air/darat).
  - Prompt-Fu Skills: Precision in biological descriptors and negative constraints & comparative classification.
- **Zuhal (Saturn - 11.3 - Sejarah):** Feature 3 `encke-gap-horizon` (Jurang Encke) — `11-3-sejarah-kawasan-pemimpin` (Sejarah Tempat Tinggal, Tokoh Tempatan & Lambang Negeri). [VERIFIED: .planning/phases/37-outer-planets-tahun-3-kssr-curricula/37-CONTEXT.md:6]
  - Core Topics: Sejarah Tempat Tinggal & Kawasan Setempat (asal usul nama tempat, bentuk muka bumi, mercu tanda), Tokoh Pemimpin Tempatan & Tokoh Terbilang (peranan penghulu/ketua kampung, sumbangan kepada masyarakat), Lambang Kemegahan & Warisan Negeri (bendera negeri, jata, bunga raya, identiti bersama).
  - Prompt-Fu Skills: Chronological context setting ("Zaman dahulu", "Sekarang"), respectful biographical prompt framing, anti-anachronism constraints.
- **Uranus (12.3 - RBT):** Feature 3 `retrograde-cloud-belt` (Jalur Awan Retrograd) — `12-3-rbt-algoritma-litar-elektrik` (Algoritma, Pseudokod/Carta Alir & Litar Elektrik Asas). [VERIFIED: .planning/phases/37-outer-planets-tahun-3-kssr-curricula/37-CONTEXT.md:7]
  - Core Topics: Konsep Asas Pengaturcaraan: Algoritma, Pseudokod, dan Carta Alir (Simbol: Mula/Tamat, Input/Output, Proses, Syarat/Pilihan), Komponen Asas Elektrik & Elektronik (Sel kering, suis, wayar penyambung, mentol/LED, motor, dan pembaz/buzzer).
  - Prompt-Fu Skills: Sequential step-by-step logic ("Mula -> Arahan -> Proses -> Tamat"), hardware specification prompting, circuit polarity constraints.
- **Neptun (Neptune - 13.3 - PSV):** Feature 3 `scooter-cirrus-clouds` (Awan Sirus Pantas) — `13-3-psv-media-campuran-corak` (Media Campuran, Kolaj/Montaj & Corak Irama Visual). [VERIFIED: .planning/phases/37-outer-planets-tahun-3-kssr-curricula/37-CONTEXT.md:8]
  - Core Topics: Menggambar Menggunakan Media Campuran (Kolaj, Montaj, Gurisan, Capan), Corak & Rekaan (Corak Terancang vs Tidak Terancang, Prinsip Irama, Pergerakan & Imbangan).
  - Prompt-Fu Skills: Sensory and artistic texture descriptors, aesthetic prompt composition, visual rhythm and movement constraints.
- **Key Invariants:**
  - Each lesson strictly authored across 7 canonical `<Section>` stages with rich interactive widgets:
    1. `Section 1`: Pengenalan & Misi Angkasa (Briefing & Discovery) + `WordPredictor`
    2. `Section 2`: Analisis Konsep & Kata Kunci (Concept Anatomy) + `MagicWords` or Concept Drill
    3. `Section 3`: Membaiki Arahan Lemah (Prompt Doctor) + `PromptDoctor`
    4. `Section 4`: Membina Arahan Tersusun (Structured Prompt Building) + `DragDropPrompt`
    5. `Section 5`: Logik & Cabaran Berturutan (Step-by-Step Logic / Contrast) + `StepByStep` or `PromptVsMistake`
    6. `Section 6`: Perbandingan Pintar vs Silap (Contrast & Fine-Tuning) + `PromptVsMistake` or Challenge
    7. `Section 7`: Kejayaan Misi & Pentauliahan Bintang (Level Complete) + `<LevelComplete levelSlug="..." stars={3} />`
  - Bilingual symmetry: identical structure in `src/content/kids/ms/` and `src/content/kids/en/`.
  - Strict compliance with `scripts/check-ms-vocabulary.js` (no `bodil`, `bedtime`, `superhero`, bare `level`, or English residuals in Malay files).
  - Clean spoken dialogue strings in `Panel` speech bubbles for Web Speech synthesis (`useSpeech`).
  - Total test harness expansion: add all 4 slugs to `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts` (scaling test suite to 144 checks across 24 lessons).

### the agent's Discretion
- Concrete dialogue lines, story narratives, and planetary atmospheric lore tying Peromfu's space exploration to Year 3 Malaysian school scenarios.
- Exact option sets, distractors, hints, and explanations in interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `StepByStep`, `PromptVsMistake`).
- Selection of widget pairing for Stage 2, Stage 5, and Stage 6 while maintaining the canonical 7-section structure and end-to-end interactivity.

### Deferred Ideas (OUT OF SCOPE)
- Telemetry HUD integration and wiring in `planetary-hud.tsx` (deferred to Phase 38: NAV-01).
- Global level registry expansion in `levels.ts`, `level-content.ts`, and `section-titles.ts` (deferred to Phase 38: NAV-02).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| **CURR-OUT-01** | User can play Tahun 3 interactive prompt lesson for Musytari (Sains: Tabiat Pemakanan Haiwan & Struktur Gigi / Classification & Comparative Schema Prompts) set in North Temperate Belt across 7 canonical stages with rich widgets. | Full 7-stage MDX blueprint authored in `src/content/kids/ms/10-3-sains-haiwan-gigi-tumbuhan.mdx` and `src/content/kids/en/10-3-sains-haiwan-gigi-tumbuhan.mdx` targeting North Temperate Belt (`north-temperate-belt` / Jalur Suhu Utara). [VERIFIED: src/lib/kids/planets.ts:1217-1237] |
| **CURR-OUT-02** | User can play Tahun 3 interactive prompt lesson for Zuhal (Sejarah: Sejarah Kawasan Setempat & Tokoh Pemimpin / Historical Roleplay & Anti-anachronism Constraints) set in Encke Gap Horizon across 7 canonical stages with rich widgets. | Full 7-stage MDX blueprint authored in `src/content/kids/ms/11-3-sejarah-kawasan-pemimpin.mdx` and `src/content/kids/en/11-3-sejarah-kawasan-pemimpin.mdx` targeting Encke Gap Horizon (`encke-gap-horizon` / Jurang Encke). [VERIFIED: src/lib/kids/planets.ts:1414-1434] |
| **CURR-OUT-03** | User can play Tahun 3 interactive prompt lesson for Uranus (RBT: Algoritma, Carta Alir & Litar Elektrik / Step-by-Step Logic & Debugging Prompts) set in Retrograde Cloud Belt across 7 canonical stages with rich widgets. | Full 7-stage MDX blueprint authored in `src/content/kids/ms/12-3-rbt-algoritma-litar-elektrik.mdx` and `src/content/kids/en/12-3-rbt-algoritma-litar-elektrik.mdx` targeting Retrograde Cloud Belt (`retrograde-cloud-belt` / Jalur Awan Retrograd). [VERIFIED: src/lib/kids/planets.ts:1611-1631] |
| **CURR-OUT-04** | User can play Tahun 3 interactive prompt lesson for Neptun (PSV: Media Campuran, Kolaj & Montaj / Multimodal Aesthetic Prompts & Critique) set in Scooter Cirrus Clouds across 7 canonical stages with rich widgets. | Full 7-stage MDX blueprint authored in `src/content/kids/ms/13-3-psv-media-campuran-corak.mdx` and `src/content/kids/en/13-3-psv-media-campuran-corak.mdx` targeting Scooter Cirrus Clouds (`scooter-cirrus-clouds` / Awan Sirus Pantas). [VERIFIED: src/lib/kids/planets.ts:1808-1828] |
| **CURR-OUT-05** | All lessons must structure exactly across 7 canonical `<Section>` stages with rich interactive widgets (`WordPredictor`, `PromptDoctor`, `DragDropPrompt`, `MagicWords`, `StepByStep`, `PromptVsMistake`, `LevelComplete` awarding 3 stars) in both BM and EN without vocabulary violations. | 8 MDX files authored in perfect structural parity, passing `scripts/check-ms-vocabulary.js` with 0 errors and verified by `src/__tests__/kids/subject-lessons-stages.test.ts` (144 checks). [VERIFIED: scripts/check-ms-vocabulary.js:1-162] |
</phase_requirements>

## Summary

Phase 37 authors 4 authentic, engaging Year 3 (Tahun 3) KSSR interactive prompt-learning lessons spanning the gas and ice giants of our outer Solar System: **Musytari (Jupiter - Sains 10.3)**, **Zuhal (Saturn - Sejarah 11.3)**, **Uranus (RBT 12.3)**, and **Neptun (Neptune - PSV 13.3)**.

Each lesson is grounded in real planetary geography as established in `src/lib/kids/planets.ts`:
- **Musytari (10.3 - Sains)**: `north-temperate-belt` (Jalur Suhu Utara) — dark atmospheric band at lat 30.0°, lon 45.0°, elevation "-12 km jetstream depression", characterized by high-speed eastward atmospheric jet streams. Cadets explore animal eating habits (Herbivor, Karnivor, Omnivor), dental anatomy (gigi kacip, gigi taring, gigi geraham), and plant traits to craft multi-attribute biological classification prompts. [VERIFIED: src/lib/kids/planets.ts:1217-1237]
- **Zuhal (11.3 - Sejarah)**: `encke-gap-horizon` (Jurang Encke) — clean 325-kilometer orbital lane in the outer A Ring maintained by shepherd moon Pan. Cadets explore local settlement history, community leaders (penghulu/ketua kampung), and state heritage symbols, learning chronological framing ("Zaman dahulu" vs "Masa kini") and anti-anachronism constraints. [VERIFIED: src/lib/kids/planets.ts:1414-1434]
- **Uranus (12.3 - RBT)**: `retrograde-cloud-belt` (Jalur Awan Retrograd) — counter-rotating atmospheric stream flowing opposite to planet rotation at lat -30.0°, lon 110.0°. Cadets master sequential computational thinking (Algoritma, Pseudokod, Carta Alir) and circuit component specifications (sel kering, suis, wayar, mentol/LED, buzzer) using step-by-step logic prompts. [VERIFIED: src/lib/kids/planets.ts:1611-1631]
- **Neptun (13.3 - PSV)**: `scooter-cirrus-clouds` (Awan Sirus Pantas) — supersonic methane cloud plumes orbiting at +15 km altitude. Cadets explore mixed media art techniques (kolaj, montaj, capan, gurisan) and rhythmic pattern composition (irama dan pergerakan, imbangan), mastering multimodal aesthetic and texture prompts. [VERIFIED: src/lib/kids/planets.ts:1808-1828]

All 8 files (`4 lessons x 2 languages`) adhere strictly to the canonical 7-stage `<Section>` interactive architecture. Each lesson concludes with `<LevelComplete levelSlug="..." stars={3} />`. Compliance is guarded by automated test suites (`src/__tests__/kids/subject-lessons-stages.test.ts`) and vocabulary guards (`scripts/check-ms-vocabulary.js`).

**Primary recommendation:** Author the 8 MDX files adhering to the 7-stage canonical progression, add the 4 new slugs (`10-3-sains-haiwan-gigi-tumbuhan`, `11-3-sejarah-kawasan-pemimpin`, `12-3-rbt-algoritma-litar-elektrik`, `13-3-psv-media-campuran-corak`) to `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts`, and verify via `node scripts/check-ms-vocabulary.js` and `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| **Curriculum Narrative & Pedagogy** | Static Content Tier (`src/content/kids/`) | MDX Compiler (`@next/mdx`) | MDX content files define narrative, KSSR learning standards, and prompt formulas statically. [VERIFIED: package.json:26] |
| **Interactive Widget Execution** | Client Component Tier (`src/components/kids/elements/`) | Level Context Provider (`LevelProvider`) | Widgets enforce step completion, section registration, and interactive validation state. [VERIFIED: src/components/kids/elements/word-predictor.tsx:1-40] |
| **Speech Audio Synthesis** | Client Speech Provider (`SpeechProvider` / `useSpeech`) | DOM Text Extractor (`extractTextContent`) | Reads dialogue from `<Panel>` nodes cleanly via native Web Speech Synthesis API. [VERIFIED: src/hooks/use-speech.ts:1-50] |
| **Vocabulary & Linguistic Gatekeeper** | Automated CI Scripts (`scripts/check-ms-vocabulary.js`) | Test Runner (`vitest`) | Prevents commits containing banned words (`bodil`, `bedtime`, `superhero`, bare `level`) or untranslated English residuals. [VERIFIED: scripts/check-ms-vocabulary.js:1-162] |
| **Lesson Architecture Certification** | Test Runner (`vitest`) | `subject-lessons-stages.test.ts` | Enforces that each registered lesson has ≥7 `<Section>` blocks and terminates with `<LevelComplete>`. [VERIFIED: src/__tests__/kids/subject-lessons-stages.test.ts:30-68] |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| **React** | `19.2.0` [VERIFIED: package.json:36] | UI Component Engine | Core component framework for all interactive widgets. |
| **Next.js** | `^16.0.10` [VERIFIED: package.json:33] | Static Site Generation & Routing | Supports `output: 'export'` with static MDX page compilation. |
| `@next/mdx` | `^16.1.1` [VERIFIED: package.json:26] | MDX Compiler & Component Hydration | Binds interactive React components within markdown lesson narratives. |
| **Vitest** | `^2.1.9` [VERIFIED: package.json:59] | Test Runner & Verification Suite | Rapid unit and integration testing engine. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **next-intl** | `^4.5.8` [VERIFIED: package.json:34] | Internationalization | Locale routing and language isolation. |
| **lucide-react** | `^0.556.0` [VERIFIED: package.json:32] | UI Icons | Used inside interactive widgets for checkmarks, arrows, and status. |
| **canvas-confetti** | `^1.9.4` [VERIFIED: package.json:62] | Celebration Animation | Triggered by `<LevelComplete>` upon completing Stage 7. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Hand-authored MDX lessons | CMS or Database backend | MDX enables 100% static export (`output: 'export'`), zero backend latency, and complete versioning alongside codebase. |
| Dynamic machine translation | Dedicated bilingual authoring | Direct human authoring avoids awkward machine phrasing and guarantees strict KSSR DSKP terminology. |

**Installation:**
No new packages are needed. All components and libraries are already installed in `node_modules`.

## Package Legitimacy Audit

No external npm packages are installed in this phase. All dependencies are internal project packages vetted in previous phases.

| Package | Registry | Age | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|-----|-----------|-------------|---------|-------------|
| N/A | npm | N/A | N/A | N/A | [OK] | No packages installed |

## Architecture Patterns

### Component Blueprint & Canonical 7-Stage Flow

Each MDX lesson is structured strictly into 7 `<Section>` blocks:

```
Section 1: Pengenalan & Misi Angkasa (Briefing & Discovery)
   └─ <Panel character="peromfu" mood="excited"> ... </Panel>
   └─ <WordPredictor title="..." instruction="..." sentence="..." options={[...]} correctAnswer="..." explanation="..." aiThinking="..." successMessage="..." />

Section 2: Analisis Konsep & Kata Kunci (Concept Anatomy)
   └─ <Panel character="peromfu" mood="thinking"> ... </Panel>
   └─ <MagicWords title="..." sentence="..." blanks={[...]} successMessage="..." />
      (or interactive concept drill / comparison)

Section 3: Membaiki Arahan Lemah (Prompt Doctor)
   └─ Subheading / Context
   └─ <PromptDoctor title="..." brokenPrompt="..." problems={[...]} healedPrompt="..." successMessage="..." />

Section 4: Membina Arahan Tersusun (Structured Prompt Building)
   └─ Subheading / Context
   └─ <DragDropPrompt title="..." instruction="..." pieces={[...]} correctOrder={[0, 1, 2, ...]} successMessage="..." />

Section 5: Logik & Cabaran Berturutan (Step-by-Step Logic / Contrast)
   └─ Subheading / Context
   └─ <StepByStep title="..." problem="..." wrongAnswer="..." steps={[...]} rightAnswer="..." magicWords="..." successMessage="..." />
      (or multi-factor evaluation)

Section 6: Perbandingan Pintar vs Silap (Contrast & Fine-Tuning)
   └─ Subheading / Context
   └─ <PromptVsMistake question="..." good="..." bad="..." explanation="..." peromfuMessage="..." />

Section 7: Kejayaan Misi & Pentauliahan Bintang (Level Complete)
   └─ <Panel character="peromfu" mood="celebrating"> ... </Panel>
   └─ <LevelComplete levelSlug="..." stars={3} message="..." />
```

### Lesson 1: Musytari (Jupiter - Sains 10.3)
- **Slug:** `10-3-sains-haiwan-gigi-tumbuhan`
- **Location:** North Temperate Belt (`north-temperate-belt`, Jalur Suhu Utara).
- **KSSR DSKP Alignment:**
  - Standard Kandungan: 3.1 Tabiat Pemakanan Haiwan, 3.2 Struktur Kegigian, 4.1 Ciri-ciri Tumbuhan.
  - Standard Pembelajaran:
    - 3.1.2 Mengelas haiwan mengikut tabiat pemakanan (Herbivor, Karnivor, Omnivor).
    - 3.2.1 Memerihalkan struktur kegigian bagi haiwan karnivor (taring tajam mengoyak daging), herbivor (kacip memotong, geraham melumatkan tumbuhan), dan omnivor (ketiga-tiga jenis gigi lengkap).
    - 4.1.1 Memerihalkan ciri tumbuhan: urat daun (jejala vs selari), jenis akar (tunjang vs serabut), cara membiak, habitat (darat vs air).
- **Prompt-Fu Focus:**
  - Multi-attribute biological classification.
  - Specifying precise anatomical features while avoiding cross-category confusion (Negative Constraints: "Tanpa mencampurkan ciri herbivor").

### Lesson 2: Zuhal (Saturn - Sejarah 11.3)
- **Slug:** `11-3-sejarah-kawasan-pemimpin`
- **Location:** Encke Gap Horizon (`encke-gap-horizon`, Jurang Encke).
- **KSSR DSKP Alignment:**
  - Standard Kandungan: 5.1 Sejarah Tempat Tinggal, 5.2 Tokoh Tempatan, 6.1 Lambang Kemegahan Negeri.
  - Standard Pembelajaran:
    - 5.1.2 Menjelaskan asal usul nama tempat kediaman dan mercu tanda geografi setempat.
    - 5.2.2 Menghuraikan peranan dan sumbangan pemimpin tempatan (Ketua Kampung / Penghulu / Tok Puan) dalam memelihara kesejahteraan komuniti.
    - 6.1.1 Mengenal pasti jata negeri, bendera negeri, dan lagu negeri sebagai lambang kedaulatan dan identiti bersama.
- **Prompt-Fu Focus:**
  - Chronological era framing ("Zaman dahulu vs Kini").
  - Anti-anachronism constraints (ensuring AI does not introduce modern gadgets into historical narratives).
  - Respectful biographical prompt extraction.

### Lesson 3: Uranus (RBT 12.3)
- **Slug:** `12-3-rbt-algoritma-litar-elektrik`
- **Location:** Retrograde Cloud Belt (`retrograde-cloud-belt`, Jalur Awan Retrograd).
- **KSSR DSKP Alignment:**
  - Standard Kandungan: 1.1 Asas Pengaturcaraan, 2.1 Aplikasi Litar Elektrik.
  - Standard Pembelajaran:
    - 1.1.1 Menyatakan maksud algoritma, pseudokod, dan carta alir.
    - 1.1.2 Menulis algoritma dan menterjemahkannya kepada pseudokod serta carta alir menggunakan simbol piawai (Terminal Mula/Tamat, Input/Output, Proses, Syarat/Pilihan).
    - 2.1.1 Mengenal pasti komponen litar elektrik asas: sel kering (bekalan tenaga), wayar penyambung (laluan arus), suis (buka/tutup litar), dan beban (mentol, motor, pembaz).
- **Prompt-Fu Focus:**
  - Sequential step-by-step logic ("Langkah demi langkah: Mula -> Syarat -> Proses -> Tamat").
  - Specifying hardware attributes and polarities without skipped steps.
  - Debugging broken flowcharts and incomplete circuit prompts.

### Lesson 4: Neptun (Neptune - PSV 13.3)
- **Slug:** `13-3-psv-media-campuran-corak`
- **Location:** Scooter Cirrus Clouds (`scooter-cirrus-clouds`, Awan Sirus Pantas).
- **KSSR DSKP Alignment:**
  - Standard Kandungan: 1.1 Bahasa Seni Visual (Prinsip Rekaan: Irama & Pergerakan, Imbangan), 2.1 Kemahiran Seni Visual (Modul Menggambar: Media Campuran, Kolaj & Montaj).
  - Standard Pembelajaran:
    - 1.1.1 Mengenal pasti bahasa seni visual: garisan beralun/berlingkar yang menimbulkan irama dan pergerakan, imbangan simetri dan tidak simetri.
    - 2.1.1 Meneroka pelbagai media campuran dengan menggabungkan teknik kolaj (tampalan cebisan bahan fizikal) dan montaj (cantuman potongan imej foto).
- **Prompt-Fu Focus:**
  - Sensory and artistic texture descriptors (kertas carik, warna legap, jalinan sentuh vs jalinan tampak).
  - Compositional constraints (specifying visual rhythm, alternating motif repetition, and focal balance).

## Vocabulary Safeguards & MS Linguistic Integrity

Per `scripts/check-ms-vocabulary.js` and UAT standards:
1. **Zero forbidden words:**
   - ❌ `bodil` → ✔️ `lawak` / `jenaka`
   - ❌ `bedtime` → ✔️ `sebelum tidur` / `waktu tidur`
   - ❌ `superhero` → ✔️ `adiwira`
   - ❌ bare `level` → ✔️ `tahap` (unless in code attribute like `levelSlug="..."`)
2. **Zero English residuals:**
   - ❌ `bahasa inggeris`, `The cat sat`, `on the mat`
3. **Natural Malaysian BM phrasing:**
   - Use standard KSSR Dewan Bahasa dan Pustaka terminology: *taring, geraham, kacip, herbivor, karnivor, omnivor, algoritma, carta alir, pseudokod, pembaz, kolaj, montaj, jalinan, imbangan*.
4. **Dialogue suitability for Web Speech:**
   - Spoken text within `<Panel>` tags must be clean, natural Malay/English sentences free of markdown symbols or awkward abbreviations.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Interactive drag-and-drop sequencing | Custom drag events / touch handlers | `<DragDropPrompt>` | Handles keyboard navigation, touch events, and dynamic re-ordering out of the box. [VERIFIED: src/components/kids/elements/drag-drop-prompt.tsx] |
| Multi-step error diagnosing | Custom collapsible accordions | `<PromptDoctor>` | Provides standardized issue/symptom/fix progression and healed prompt synthesis. [VERIFIED: src/components/kids/elements/prompt-doctor.tsx] |
| Word prediction & fill-in-the-blank | Custom form inputs | `<WordPredictor>` / `<MagicWords>` | Manages visual feedback, audio effects, and AI thinking bubbles seamlessly. [VERIFIED: src/components/kids/elements/word-predictor.tsx] |
| Lesson completion & star rewards | Custom modal or page transition | `<LevelComplete>` | Interacts directly with `LevelProvider`, writes persistence state, and fires celebratory confetti. [VERIFIED: src/components/kids/elements/level-complete.tsx] |

## Common Pitfalls

### Pitfall 1: Level Slug Mismatch in `<LevelComplete>`
**What goes wrong:** The test runner `subject-lessons-stages.test.ts` fails with "culminates in a <LevelComplete> targeting its levelSlug in the final section".
**Why it happens:** Typing errors in `levelSlug` or pointing to a different planet's slug.
**How to avoid:** Double-check exact slug match:
- Musytari: `levelSlug="10-3-sains-haiwan-gigi-tumbuhan"`
- Zuhal: `levelSlug="11-3-sejarah-kawasan-pemimpin"`
- Uranus: `levelSlug="12-3-rbt-algoritma-litar-elektrik"`
- Neptun: `levelSlug="13-3-psv-media-campuran-corak"`

### Pitfall 2: Bare English Word `level` in Malay MDX Content
**What goes wrong:** `npm run check:vocab` fails with `[level (use 'tahap')] matched: "level"`.
**Why it happens:** Writing "level ini" or "level seterusnya" in Malay explanations instead of "tahap ini" or "peringkat ini". Note that JSX attributes like `levelSlug="..."` are exempted or matched specifically, but prose content must never use bare `level`.
**How to avoid:** Use `tahap` or `peringkat` in all Malay sentences.

### Pitfall 3: Section Count Deficiency (< 7 `<Section>` tags)
**What goes wrong:** `subject-lessons-stages.test.ts` reports fewer than 7 `<Section>` elements.
**Why it happens:** Combining introduction and concept into one `<Section>`, or forgetting to wrap an interactive widget in its own `<Section>`.
**How to avoid:** Strictly author exactly 7 `<Section>` tags with their closing `</Section>` tags in every file.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js / build / test | ✓ | v22.21.1 | — |
| npm | Package management | ✓ | 10.9.4 | — |
| Vitest | Stage verification | ✓ | 2.1.9 | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest 2.1.9 [VERIFIED: package.json:59] |
| Config file | `vitest.config.ts` [VERIFIED: vitest.config.ts] |
| Quick run command | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts` |
| Full suite command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CURR-OUT-01 | Musytari 10.3 lesson in North Temperate Belt has 7 sections and LevelComplete | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "10-3-sains-haiwan-gigi-tumbuhan"` | ❌ Wave 0 (needs slug registration in test) |
| CURR-OUT-02 | Zuhal 11.3 lesson in Encke Gap Horizon has 7 sections and LevelComplete | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "11-3-sejarah-kawasan-pemimpin"` | ❌ Wave 0 (needs slug registration in test) |
| CURR-OUT-03 | Uranus 12.3 lesson in Retrograde Cloud Belt has 7 sections and LevelComplete | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "12-3-rbt-algoritma-litar-elektrik"` | ❌ Wave 0 (needs slug registration in test) |
| CURR-OUT-04 | Neptun 13.3 lesson in Scooter Cirrus Clouds has 7 sections and LevelComplete | integration | `npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts -t "13-3-psv-media-campuran-corak"` | ❌ Wave 0 (needs slug registration in test) |
| CURR-OUT-05 | All 8 MDX files pass Malay vocabulary check with 0 violations | regression/lint | `node scripts/check-ms-vocabulary.js` | ✅ |

### Sampling Rate
- **Per task commit:** `node scripts/check-ms-vocabulary.js && npx vitest run src/__tests__/kids/subject-lessons-stages.test.ts`
- **Phase gate:** All 144 checks in `subject-lessons-stages.test.ts` passing green, vocabulary checker passing clean, `npx tsc --noEmit` green.

### Wave 0 Gaps
- [ ] Add the 4 outer planet slugs to `SUBJECT_SLUGS` in `src/__tests__/kids/subject-lessons-stages.test.ts`:
  - `10-3-sains-haiwan-gigi-tumbuhan`
  - `11-3-sejarah-kawasan-pemimpin`
  - `12-3-rbt-algoritma-litar-elektrik`
  - `13-3-psv-media-campuran-corak`

## Sources

### Primary (HIGH confidence)
- `src/lib/kids/planets.ts` — Cartographic coordinates, geological profiles, and badges for outer planet Feature 3 landmarks (`north-temperate-belt`, `encke-gap-horizon`, `retrograde-cloud-belt`, `scooter-cirrus-clouds`). [VERIFIED: src/lib/kids/planets.ts:1217-1828]
- `scripts/check-ms-vocabulary.js` — Source-of-truth vocabulary rules and regex boundaries. [VERIFIED: scripts/check-ms-vocabulary.js:1-162]
- `src/__tests__/kids/subject-lessons-stages.test.ts` — Canonical test harness checking file existence, 7 `<Section>` elements, and `<LevelComplete>`. [VERIFIED: src/__tests__/kids/subject-lessons-stages.test.ts:1-69]
- `37-CONTEXT.md` — Pedagogical and thematic grounding for KSSR Semakan 2017 Tahun 3 outer planets. [VERIFIED: .planning/phases/37-outer-planets-tahun-3-kssr-curricula/37-CONTEXT.md:1-90]
- `36-RESEARCH.md` — Inner planet reference blueprint for 7-stage MDX authoring. [VERIFIED: .planning/phases/36-inner-planets-tahun-3-kssr-curricula/36-RESEARCH.md:1-439]

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Verified in `package.json` and existing lessons.
- Architecture: HIGH - Identical 7-stage pattern proven in Phases 32 and 36.
- Pitfalls: HIGH - Identified via automated test suite constraints and vocabulary guard checks.

**Research date:** 2026-11-23
**Valid until:** 2026-12-23 (Stable internal architecture)
