# Feature Landscape: KSSR Primary Curriculum (Tahun 4–6) & Celestial Cartography

**Domain:** Gamified Prompt Engineering & Malaysian Primary Curriculum (KSSR Semakan Tahap II / KBAT)  
**Project:** Sekolah Prompt-Fu  
**Target Scope:** KSSR Tahun 4, Tahun 5, and Tahun 6 across 8 Celestial Worlds (Features 4, 5, and 6)  
**Researched:** 2026-11-24  
**Overall Confidence:** HIGH (verified against KSSR Semakan Dokumen Standard Kurikulum dan Pentaksiran [DSKP] Tahap II, existing `planets.ts` celestial schema, and 7-stage interactive pedagogical engine)

---

## Executive Summary

Sekolah Prompt-Fu expands from Lower Primary (Tahap I: Tahun 1–3) to Upper Primary (Tahap II: Tahun 4–6). In Malaysian primary education, Tahun 4 to 6 marks the pivotal developmental transition from foundational literacy and basic arithmetic to Kemahiran Berfikir Aras Tinggi (KBAT — Higher Order Thinking Skills: Mengaplikasi, Menganalisis, Menilai, and Mencipta).

In Sekolah Prompt-Fu, prompt engineering is never taught in a vacuum. Instead, prompt engineering constructs are symmetrically fused with authentic academic subjects mapped to 8 celestial planetary worlds:
- **Bulan (Moon):** Bahasa Melayu (Formal formats, proverbs, critical discourse)
- **Marikh (Mars):** English Language (Tenses & role-play, environmental advocacy, idioms & debates)
- **Zuhrah (Venus):** Matematik (Decimals/percentages, mixed operations/ratios, data interpretation & financial literacy)
- **Utarid (Mercury):** Pendidikan Moral (Multicultural harmony, moral courage & digital ethics, patriotic civic unity)
- **Musytari (Jupiter):** Sains (States of matter & water cycles, energy transformations & electricity, ecosystem equilibrium & adaptations)
- **Zuhal (Saturn):** Sejarah (Early maritime kingdoms, independence struggle & sovereignty, formation of Malaysia 1963)
- **Uranus:** Reka Bentuk & Teknologi / RBT (Design constraints & ergonomics, microcontroller logic & flowcharts, robotics & electro-mechanical systems)
- **Neptun (Neptune):** Pendidikan Seni Visual / PSV (Tonal gradients & perspective, traditional crafts & songket/batik symmetry, cinematic visual storytelling & composition)

This document establishes the **table stakes**, **differentiators**, **anti-features**, and the **pedagogical breakdown** for all 24 new feature levels (8 worlds × 3 standards) across Features 4, 5, and 6.

---

## Pedagogical Progression: Tahap I vs Tahap II (Tahun 4–6)

| Dimension | Tahap I (Tahun 1–3) | Tahap II: Tahun 4 | Tahap II: Tahun 5 | Tahap II: Tahun 6 |
|---|---|---|---|---|
| **Cognitive Tier (Bloom/KBAT)** | Mengingat & Memahami (Recall, Describe) | Mengaplikasi (Apply structured formats & constraints) | Menganalisis (Analyze multi-variable rules & logic) | Menilai & Mencipta (Critique, balance perspectives, synthesize) |
| **Prompt Complexity** | 1–2 clause instructions; single modifier | Multi-clause constraints; structured template formatting | Conditional branch prompts ("If X, then Y, else Z"); role-play persona | Meta-prompting; error-inversion; chain-of-thought; objective counter-arguments |
| **Prompt Widgets Used** | `WordPredictor`, basic `DragDropPrompt` | `DragDropPrompt`, `PromptDoctor`, `MagicWords` | Multi-step `PromptDoctor`, `MagicWords` variable fills | Advanced `PromptDoctor` (reconstructing flawed logic), evaluation rubric checks |
| **Language Nuance** | Basic vocabulary & adjectives | Formal vs informal registers, connectors (*penanda wacana*) | Figurative metaphors, proverbs (*peribahasa*), persuasive rhetoric | Dialectical debate, unbiased analytical tone, rigorous grammatical precision |

---

## Table Stakes (Expected Features)

Features students, teachers, and curriculum evaluators expect for upper primary KSSR implementation. Omitting any of these compromises educational authenticity or system stability.

| Feature | Why Expected | Complexity | Implementation Notes & Quality Gate |
|---------|--------------|:----------:|-------------------------------------|
| **24 Authentic KSSR Tahap II Prompt Lessons** | Covers all 8 subject worlds across Tahun 4, 5, and 6 in full alignment with KSSR Semakan DSKP. | High | 8 worlds × 3 standards = 24 interactive MDX lessons in both BM (`src/content/kids/ms/`) and EN (`src/content/kids/en/`) (48 total files). |
| **Canonical 7-Stage Interactive Lesson Architecture** | Consistency with established Sekolah Prompt-Fu format prevents cognitive friction. | Medium | Every lesson must adhere strictly to the 7 canonical `<Section>` stages: Intro, Concept, Challenge 1 (`WordPredictor`), Challenge 2 (`DragDropPrompt`), Challenge 3 (`MagicWords`), Challenge 4 (`PromptDoctor`), Stage 7 Capstone (`LevelComplete`). |
| **Planetary Cartographic HUD Activation (Features 4, 5, 6)** | Features 4, 5, and 6 currently exist in `planets.ts` with `hasMission: false`. They must be activated and playable. | Medium | Update `src/lib/kids/planets.ts` to set `hasMission: true` with exact `missionSlug` paths (`4-4-x`, `5-5-x`, `6-6-x`), connecting pin clicks in `planetary-hud.tsx`. |
| **Authentic Malaysian DSKP & KBAT Vocabulary** | Upper primary teachers and students expect official terminology (*Kosa Kata*, *Nilai Murni*, *BODMAS/KUBURBAGITAMBAHTOLAK*, *Rukun Negara*, *Mikropengawal*). | Medium | Strict validation against `scripts/check-vocab.js` and formal MOE DSKP glossaries. Zero colloquialisms or invalid loanwords. |
| **Bilingual Parity with Zero Silent Fallbacks** | School instruction in Malaysia operates in dual language contexts (DLP for Math/Science, standard BM/EN). | Medium | 100% parity across `messages/ms.json`, `messages/en.json`, and all MDX pairs. No untranslated English strings in BM mode. |
| **Deterministic Client-Side Simulation** | Static GitHub Pages deployment prohibits live backend LLM calls. | Medium | AI responses inside interactive widgets (`PromptDoctor`, `WordPredictor`) are pre-authored, responsive to user choices, and 100% deterministic. |
| **Client-Side Progress & Telemetry Tracking** | Upper primary learners need to track stars and completed levels across all 24 new missions. | Low | Extend `localStorage` schema in `progress.ts` to seamlessly handle level completion keys for Worlds 6–13 across standards 4, 5, and 6. |

---

## Differentiators (Value-Add Features)

Innovative features that elevate Sekolah Prompt-Fu above standard gamified educational apps.

| Feature | Value Proposition | Complexity | Implementation Notes |
|---------|-------------------|:----------:|----------------------|
| **Authentic Geological & Atmospheric Landmark Integration** | Connects academic learning directly to planetary science, teaching real astronomy alongside language and prompt literacy. | Low | Every lesson narrative takes place on its authentic celestial landmark (e.g. *Rachmaninoff Basin* on Mercury, *Beta Regio* on Venus, *Adams Ring Arcs* on Neptune). |
| **KBAT Reasoning & Cognitive Prompt Deconstruction** | Teaches kids *why* prompts fail (missing context, conflicting constraints, hallucinations, lack of tone definition). | Medium | `PromptDoctor` challenges at Tahun 5 & 6 diagnose complex prompt pitfalls: ambiguous pronouns, mathematical omission of order of operations, anachronistic historical prompts. |
| **Subject-Integrated Computational Thinking (CT)** | Connects RBT, Science, and Math prompts to core CT pillars (Decomposition, Pattern Recognition, Abstraction, Algorithms). | Medium | Interactive algorithmic block arrangement for microcontrollers (Uranus F5) and water cycle system flows (Jupiter F4). |
| **Cultural Heritage & Civic Ethics Preservation** | Fosters genuine appreciation for Malaysian multiculturalism, traditional arts (Songket/Batik), and national history. | Low | Dedicated ethical role-playing on Utarid (Moral), historical inquiry on Zuhal (Sejarah), and traditional motif composition on Neptun (PSV). |
| **Peromfu Astronaut Copilot Evolution** | Peromfu's character reactions and guidance mature appropriately from playful in Tahun 1–3 to analytical and strategic in Tahun 4–6. | Low | Contextual panel dialogue and celebratory messages reflecting mature upper-primary achievements. |

---

## Anti-Features (Explicitly NOT Build)

Technological or pedagogical directions explicitly rejected to maintain quality, accessibility, and static architecture.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Live Unconstrained LLM API Calls** | Incurs variable API costs, introduces latency, causes unpredictable responses inappropriate for primary schoolers, and breaks 100% static hosting. | Deterministic, multi-branch client-side interactive widgets with pre-tested AI feedback. |
| **Bypassing Lower Standards (Tahun 1–3 Gating Bypass)** | While navigation should remain open for educators, jumping directly to Tahun 6 without prompt fundamentals confuses learners. | Maintain accessible direct navigation while visually indicating recommended progression via badges and telemetry HUD. |
| **Overly Complex Text Editors or Code Terminals** | Requiring kids to write raw Python/JavaScript or essay-length prompts from scratch causes high drop-off and frustration. | Scaffolding through structured UI blocks, slot-based prompts (`MagicWords`), ordered tokens (`DragDropPrompt`), and diagnostic healing (`PromptDoctor`). |
| **Heavy Video Cutscenes or Asset Bloat** | Violates fast loading on low-spec Malaysian school Chromebooks and rural mobile broadband. | Keep 100% procedural Three.js, lightweight SVG/WebP assets (<50 KB each), and procedural Web Audio. |

---

## Full Pedagogical Mapping: Standards 4, 5, 6 Across 8 Worlds

### 1. Bulan (Moon) — Bahasa Melayu

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **Near-Side Southern Highlands**<br>`[-40.0, 0.0]` | **Format Surat & Dialog Temubual**<br>DSKP 3.3.1: Menulis surat kiriman, catatan harian & dialog berhemah | **Structured Formatting & Tone Constraints**<br>Instructing AI with explicit salutations, formal vs informal tone, and paragraph delimiters. | Structuring an AI prompt to compose a polite letter of appreciation to a lunar expedition commander with correct date and sign-off. |
| **Feature 5 (Tahun 5)** | **Far-Side Highlands**<br>`[0.0, 180.0]` | **Karangan Kreatif, Peribahasa & Pantun**<br>DSKP 4.2.1: Melafazkan & mencipta pantun empat kerat, peribahasa | **Stylistic & Metaphorical Prompting**<br>Directing AI to generate rhyming couplets (*pembayang & maksud*) and integrate proverbs (*bagai aur dengan tebing*) naturally. | Directing AI to write a 4-line lunar pantun with strict A-B-A-B rhyme scheme and rhythmic syllable counts (8–12 syllables). |
| **Feature 6 (Tahun 6)** | **Near-Side Northern Highlands**<br>`[60.0, 0.0]` | **Ulasan Kritis & Wacana Tatabahasa**<br>DSKP 3.2.2: Menghasilkan ulasan berdasarkan bahan grafik | **Analytical Synthesis & Linker Constraints**<br>Prompting AI to synthesize data charts using cohesive connectors (*penanda wacana: oleh itu, sehubungan dengan itu*). | Transforming raw data points about lunar energy reserves into a coherent 3-paragraph critical review without conversational fluff. |

---

### 2. Marikh (Mars) — English Language

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **Hellas Planitia**<br>`[-42.7, 70.0]` | **Past & Future Tenses, Role-Plays**<br>DSKP 2.1.2: Narrate past holiday events & future plans | **Temporal Constraints & Persona Prompting**<br>Enforcing strict grammatical tense adherence (*Past Simple* vs *Future "Going to"*) in role-play prompts. | Instructing AI to role-play as a Mars rover historian recounting past discoveries using regular and irregular past verbs exclusively. |
| **Feature 5 (Tahun 5)** | **Tharsis Rise**<br>`[0.0, -100.0]` | **Environmental Advocacy & Speeches**<br>DSKP 1.2.3: Express opinions on eco-friendly practices & conservation | **Persuasive Rhetoric & Emotional Modifiers**<br>Prompting AI to construct persuasive speeches with call-to-action hooks, evidence support, and ethical appeal. | Directing AI to draft a 2-minute speech urging Mars colonists to recycle atmospheric water, enforcing persuasive rhetorical questions. |
| **Feature 6 (Tahun 6)** | **Arabia Terra Highlands**<br>`[20.0, 30.0]` | **Figurative Language, Idioms & Debates**<br>DSKP 4.3.1: Use similes, idioms, and balanced argument essays | **Dialectical Prompting & Idiomatic Accuracy**<br>Guiding AI to present balanced two-sided debates (*pros vs cons*) while weaving figurative idioms correctly. | Prompting AI to argue both sides of interplanetary exploration while incorporating idioms (*"cost an arm and a leg"*, *"once in a blue moon"*). |

---

### 3. Zuhrah (Venus) — Matematik

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **Beta Regio**<br>`[25.3, -77.2]` | **Decimals, Percentages & Angles**<br>DSKP 2.0 / 6.0: Perpuluhan, peratusan, perimeter, dan luas | **Precision Number Constraints & Step-by-Step**<br>Demanding exact numerical calculations, zero estimation hallucination, and line-by-line verification. | Instructing AI to calculate the exact perimeter and tile area of a Venus solar array, verifying that decimal additions sum to 100%. |
| **Feature 5 (Tahun 5)** | **Lada Terra**<br>`[-60.0, 20.0]` | **Mixed Operations, Ratios & Coordinates**<br>DSKP 1.0 / 7.0: Operasi bergabung (BODMAS), nisbah, dan satah koordinat | **Algorithmic Rule Stacking (Order of Operations)**<br>Providing strict PEMDAS/BODMAS execution rules within the prompt to eliminate order-of-operation errors. | Healing a broken math prompt where AI failed to multiply before adding, specifying parenthetical priority in fuel calculations. |
| **Feature 6 (Tahun 6)** | **Ishtar Terra**<br>`[70.4, 27.5]` | **Data Handling & Financial Literacy**<br>DSKP 3.0 / 8.0: Untung/rugi, diskaun, dividen, dan carta pai | **Multi-Variable Financial Modeling**<br>Constraining AI to compute net profit, margin percentages, and budget balance sheets from raw transactions. | Guiding AI to construct a balanced station budget, factoring in a 15% equipment discount and computing final surplus without arithmetic slips. |

---

### 4. Utarid (Mercury) — Pendidikan Moral

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **Rachmaninoff Basin**<br>`[27.6, 57.4]` | **Menghargai Jiran & Kepelbagaian Budaya**<br>DSKP Unit 1–3: Menghormati amalan masyarakat pelbagai kaum | **Inclusivity & Cultural Sensitivity Prompting**<br>Instructing AI to respect diverse Malaysian cultural traditions (*Hari Raya, Deepavali, Tahun Baharu Cina, Kaamatan, Gawai*). | Directing AI to draft a community festival program where diverse traditional dietary and festive customs are authentically honored. |
| **Feature 5 (Tahun 5)** | **Raditladi Basin**<br>`[27.3, -64.7]` | **Keberanian Menolak Kezaliman & Etika Digital**<br>DSKP Unit 4 & 9: Keberanian moral dan adab berkomunikasi di alam maya | **Ethical Boundary Constraints & Anti-Bullying Filters**<br>Prompting AI to identify online harassment, provide empathetic mediator advice, and reject toxic behaviors. | Instructing AI to analyze an online forum conflict and generate constructive, calm, and ethical mediation responses that stop cyberbullying. |
| **Feature 6 (Tahun 6)** | **Antipodal Chaotic Terrain**<br>`[-25.0, 168.0]` | **Toleransi, Perpaduan & Patriotisme**<br>DSKP Unit 10–14: Mengekalkan perpaduan nasional dan kedaulatan negara | **Perspective-Taking & Civic Unity Prompting**<br>Prompting AI to balance diverse viewpoints while anchoring responses in shared constitutional values (*Rukun Negara*). | Directing AI to author an inter-school unity pledge celebrating multicultural teamwork, strictly upholding Rukun Negara principles. |

---

### 5. Musytari (Jupiter) — Sains

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **South Equatorial Belt**<br>`[-20.0, 0.0]` | **Sifat Jirim & Kitaran Air**<br>DSKP Tema 5: Jirim (pepejal, cecair, gas), peleburan, kondensasi | **State-Change Mapping & Scientific Accuracy**<br>Instructing AI to simulate state transitions and water cycles with precise temperature conditions and molecular states. | Directing AI to simulate water evaporation and condensation inside a closed Jovian atmospheric dome, enforcing physical terminology. |
| **Feature 5 (Tahun 5)** | **Polar Cyclone Ring**<br>`[80.0, 0.0]` | **Perubahan Tenaga & Elektrik**<br>DSKP Tema 3: Sumber tenaga, litar bersiri & selari, pantulan cahaya | **System Architecture & Causal Flow Prompts**<br>Constructing prompts that trace energy transformations (*Tenaga Suria → Elektrik → Haba*) with cause-and-effect clauses. | Prompting AI to explain electrical circuit failure in a rover, demanding a diagnostic flowchart distinguishing series vs parallel paths. |
| **Feature 6 (Tahun 6)** | **White Ovals Domain**<br>`[-35.0, 60.0]` | **Keseimbangan Ekosistem & Adaptasi**<br>DSKP Tema 2: Siratan makanan, interaksi simbiosis, kemandirian spesies | **Ecosystem Modeling & Strict Schema Constraints**<br>Directing AI to produce structured tables detailing predator-prey dynamics and symbiotic relationships without food chain breaks. | Guiding AI to construct an alien biosphere food web, enforcing producer-consumer energy transfers and identifying apex vulnerabilities. |

---

### 6. Zuhal (Saturn) — Sejarah

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **Great White Spot**<br>`[40.0, 0.0]` | **Kerajaan Melayu Awal & Kedaulatan**<br>DSKP Tajuk 4: Kerajaan Melayu Awal (Kedah Tua, Chih-Tu, Majapahit, Melaka) | **Historical Authenticity & Anachronism Filters**<br>Constraining AI to historical timeframes, forbidding modern technology references in ancient maritime trading narratives. | Directing AI to narrate a spice merchant's arrival in the Port of Melaka in the 15th century, filtering out any modern anachronisms. |
| **Feature 5 (Tahun 5)** | **Dragon Storm Expanse**<br>`[-35.0, 120.0]` | **Perjuangan Kemerdekaan Negara**<br>DSKP Tajuk 7: Tokoh pejuang tempatan (Rentap, Mat Salleh, Tok Janggut, Tunku Abdul Rahman) | **Biographical Fidelity & Historical Narrative**<br>Guiding AI to summarize historical patriot movements with factual respect, exact dates (31 Ogos 1957), and zero fictional distortion. | Prompting AI to generate an accurate biography of Rentap, highlighting the defense of Bukit Sadok without fabricated dates. |
| **Feature 6 (Tahun 6)** | **Equatorial Jet Stream**<br>`[0.0, 0.0]` | **Pembentukan Malaysia 1963 & Demokrasi**<br>DSKP Tajuk 10: Pembentukan Malaysia 16 September 1963, Yang di-Pertuan Agong | **Institutional Roleplay & Constitutional Structure**<br>Prompting AI to explain the constitutional monarchy and parliamentary democracy mechanisms in clear educational terms. | Directing AI to explain the significance of the Cobbold Commission and 16 September 1963 in forming Malaysia, structured as a civic Q&A. |

---

### 7. Uranus — Reka Bentuk & Teknologi (RBT)

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **Methane Fog Plains**<br>`[-25.0, -45.0]` | **Kekangan Reka Bentuk & Ergonomik**<br>DSKP Modul 2: Reka bentuk produk, lakaran idea, analisis fungsi | **Design Constraint Prompting (Specs & Requirements)**<br>Providing AI with strict product parameters: material constraints, ergonomic grip dimensions, and safety criteria. | Instructing AI to produce a product design brief for an astronaut thermos flask, specifying exact dimensions, thermal insulation, and kid grip. |
| **Feature 5 (Tahun 5)** | **Epsilon Ring Shard**<br>`[0.0, 90.0]` | **Logik Pengawal Mikro & Carta Alir**<br>DSKP Modul 6: Asas mikropengawal, papan mikropengawal, carta alir pseudokod | **Algorithmic Pseudocode & Branching Logic**<br>Structuring prompts with conditional IF-THEN-ELSE statements and input-process-output (IPO) tables. | Prompting AI to write microcontroller pseudocode to activate planetary hazard floodlights only when ambient light < 20% and motion detected. |
| **Feature 6 (Tahun 6)** | **South Pole Aurora Trench**<br>`[-75.0, 180.0]` | **Sistem Robotik & Elektro-Mekanikal**<br>DSKP Modul 5: Robotik, motor DC, motor servo, sensor inframerah/ultrasonik | **Multi-Step System Architecture Prompting**<br>Directing AI to coordinate multi-sensor robotics pipelines with error handling and fallback states. | Guiding AI to design a robotic planetary rover routine that navigates around obstacles using ultrasonic sensors and dual servo wheels. |

---

### 8. Neptun (Neptune) — Pendidikan Seni Visual (PSV)

| Feature / Standard | Landmark & Coordinates | KSSR Semakan & KBAT Topic | Prompt Engineering Concept | Interactive Challenge Focus |
|---|---|---|---|---|
| **Feature 4 (Tahun 4)** | **Adams Ring Arcs**<br>`[-62.0, 35.0]` | **Ton Warna, Kontra & Perspektif**<br>DSKP Modul 1: Bahasa seni visual (ton, kontra, ruang satu titik lenyap) | **Visual Detail & Lighting Directives**<br>Prompting image-generation AI with precise lighting directions, color grading (*complementary, warm/cool*), and atmospheric depth. | Crafting an AI art prompt for a Neptune deep-ocean station, specifying single-point perspective, cobalt blue tonal shadows, and glowing rim light. |
| **Feature 5 (Tahun 5)** | **South Polar Vortex**<br>`[-88.0, 0.0]` | **Kraf Tradisional & Simetri Corak**<br>DSKP Modul 4: Mengenal kraf tradisional (batik canting, songket bunga tabur) | **Geometric Symmetry & Cultural Motif Prompting**<br>Directing AI to generate authentic Malaysian cultural motifs (*pucuk rebung, awan larat*) with mathematical symmetry. | Directing AI to design a modern celestial batik pattern incorporating *motif pucuk rebung* with repeating geometric symmetry and gold foil highlights. |
| **Feature 6 (Tahun 6)** | **Azure Jet Stream**<br>`[-15.0, 75.0]` | **Komposisi & Penceritaan Visual**<br>DSKP Modul 1 & 2: Karya gabungan, sudut kamera sinematik, suasana emosi | **Cinematic Composition & Narrative Atmosphere**<br>Guiding AI to establish rule of thirds, dramatic low-angle camera framing, volumetric god rays, and emotional mood. | Structuring a complete cinematic prompt for an adventurous space station docking sequence with dynamic foreground action and moody rim lighting. |

---

## 7-Stage Interactive Structure Alignment for Tahap II

Each of the 24 new lessons implements the standard 7-stage engine with escalated cognitive depth:

```mermaid
flowchart TD
    S1["Stage 1: Pendaratan & Konteks\n(Narrative Briefing at Celestial Landmark)"] --> S2["Stage 2: Konsep KBAT & Formula Prompt\n(Explicit Pedagogical Rule + Prompt Template)"]
    S2 --> S3["Stage 3: Cabaran 1 — WordPredictor\n(Vocabulary Precision / Formats / Terminology)"]
    S3 --> S4["Stage 4: Cabaran 2 — DragDropPrompt\n(Clause Sequencing / Algorithmic Flow)"]
    S4 --> S5["Stage 5: Cabaran 3 — MagicWords\n(Multi-variable Parameter Injection / Constraints)"]
    S5 --> S6["Stage 6: Cabaran 4 — PromptDoctor\n(Diagnosing & Healing High-Level Fallacies)"]
    S6 --> S7["Stage 7: Cabaran Unggul & LevelComplete\n(Mastery Celebration, Star Rating & Orbit Return)"]
```

1. **Stage 1: Pendaratan & Konteks (Landing & Context):**
   - Peromfu introduces the authentic geological/atmospheric landmark on the planet.
   - Sets the thematic mission objective (e.g. drafting a formal communique on the Moon or programming a rover on Uranus).
2. **Stage 2: Konsep KBAT & Formula Prompt (Concept & Formula):**
   - Introduces the curriculum concept paired with the prompt engineering principle.
   - Provides a clear template structure (e.g. `[Peranan/Role] + [Kekangan/Constraint] + [Format/Struktur]`).
3. **Stage 3: Cabaran 1 — WordPredictor (Vocabulary Precision):**
   - Focuses on selecting the most accurate academic term, polite greeting, or scientific modifier.
   - Explains *why* non-standard or vague terms cause AI misunderstanding.
4. **Stage 4: Cabaran 2 — DragDropPrompt (Structured Sequencing):**
   - Arranges prompt building blocks in logical order (e.g. chronological narrative markers, mathematical step ordering, or pseudocode IF-THEN clauses).
5. **Stage 5: Cabaran 3 — MagicWords (Parameter Injection):**
   - Fills multiple blanks with specific constraints, parameters, or stylistic keywords.
   - Teaches students how fine-tuning variables drastically refines AI output.
6. **Stage 6: Cabaran 4 — PromptDoctor (Diagnosing & Healing Fallacies):**
   - Highest KBAT stage: presents a broken, vague, biased, or hallucination-prone prompt.
   - Student diagnoses the exact defect (e.g. missing boundary conditions, lack of historical accuracy, order of operation error) and applies the healed prompt.
7. **Stage 7: Cabaran Unggul & LevelComplete (Mastery Celebration):**
   - Evaluates total performance, awards 3 stars, and provides the orbital return transition.

---

## Milestone Implementation Recommendations

1. **Wave 1 — Core Infrastructure & Scheme Synchronization:**
   - Verify all 24 feature landmarks in `src/lib/kids/planets.ts`.
   - Update `hasMission: true` and configure canonical slugs (`[worldNumber]-[standard]-[slug]`).
   - Register route entries in `src/lib/kids/levels.ts`, `level-content.ts`, and `section-titles.ts`.
2. **Wave 2 — Inner Planets Content Delivery (Bulan, Marikh, Zuhrah, Utarid):**
   - Author 12 MDX files in `src/content/kids/ms/` and 12 MDX files in `src/content/kids/en/`.
   - Run Malay vocabulary guard (`npm run check:vocab`) continuously.
3. **Wave 3 — Outer Planets Content Delivery (Musytari, Zuhal, Uranus, Neptun):**
   - Author remaining 12 MDX files in BM and 12 MDX files in EN.
   - Verify mathematical, scientific, and RBT pseudocode interactive logic.
4. **Wave 4 — Quality Gate Certification:**
   - Execute full test suite (`npm test`), verify 100% static export (`npm run build`), and run closure guard (`npm run check:closure`).
