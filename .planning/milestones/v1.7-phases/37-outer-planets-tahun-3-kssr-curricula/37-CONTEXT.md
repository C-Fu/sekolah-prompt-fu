# Phase 37 Context: Outer Planets Tahun 3 KSSR Curricula

## Executive Overview
Phase 37 authors authentic, engaging Year 3 (Tahun 3) KSSR prompt-learning lessons for the 4 outer planetary bodies in Sekolah Prompt-Fu:
1. **Musytari (Jupiter - Sains):** Feature 3 `north-temperate-belt` (Jalur Suhu Utara) — `10-3-sains-haiwan-gigi-tumbuhan` (Tabiat Pemakanan Haiwan, Struktur Gigi & Ciri Tumbuhan).
2. **Zuhal (Saturn - Sejarah):** Feature 3 `encke-gap-horizon` (Jurang Encke) — `11-3-sejarah-kawasan-pemimpin` (Sejarah Tempat Tinggal, Tokoh Tempatan & Lambang Negeri).
3. **Uranus (RBT):** Feature 3 `retrograde-cloud-belt` (Jalur Awan Retrograd) — `12-3-rbt-algoritma-litar-elektrik` (Algoritma, Pseudokod/Carta Alir & Litar Elektrik Asas).
4. **Neptun (PSV):** Feature 3 `scooter-cirrus-clouds` (Awan Sirus Pantas) — `13-3-psv-media-campuran-corak` (Media Campuran, Kolaj/Montaj & Corak Irama Visual).

Each lesson is written in both Bahasa Melayu (`src/content/kids/ms/`) and English (`src/content/kids/en/`), adhering to the canonical 7 `<Section>` progression and ending with `<LevelComplete levelSlug="..." stars={3} />`.

---

## Pedagogical & Thematic Grounding (KSSR Semakan 2017 Tahun 3)

### 1. Musytari (Jupiter) — Sains Tahun 3
- **Slug:** `10-3-sains-haiwan-gigi-tumbuhan`
- **Location:** North Temperate Belt (`north-temperate-belt`, Jalur Suhu Utara).
- **Core Topics:**
  - Tabiat Pemakanan Haiwan: Herbivor (tumbuh-tumbuhan), Karnivor (daging/haiwan lain), Omnivor (tumbuhan & daging).
  - Struktur Kegigian: Gigi kacip (memotong), Gigi taring (mengoyak), Gigi geraham (melumatkan makanan).
  - Ciri Tumbuhan: Urat daun jejala/selari, akar tunjang/serabut, berbunga/tidak berbunga, habitat air/darat.
- **Prompt-Fu Skills:**
  - Precision in biological descriptors (e.g. "Gigi taring runcing untuk haiwan karnivor").
  - Negative constraints & comparative classification (e.g. "Tanpa mencampurkan ciri herbivor").

### 2. Zuhal (Saturn) — Sejarah Tahun 3
- **Slug:** `11-3-sejarah-kawasan-pemimpin`
- **Location:** Encke Gap Horizon (`encke-gap-horizon`, Jurang Encke).
- **Core Topics:**
  - Sejarah Tempat Tinggal & Kawasan Setempat (asal usul nama tempat, bentuk muka bumi, mercu tanda).
  - Tokoh Pemimpin Tempatan & Tokoh Terbilang (peranan penghulu/ketua kampung, sumbangan kepada masyarakat).
  - Lambang Kemegahan & Warisan Negeri (bendera negeri, jata, bunga raya, identiti bersama).
- **Prompt-Fu Skills:**
  - Chronological context setting ("Zaman dahulu", "Sekarang").
  - Respectful biographical prompt framing and structured historical attribute extraction.

### 3. Uranus — Reka Bentuk & Teknologi (RBT) Tahun 3
- **Slug:** `12-3-rbt-algoritma-litar-elektrik`
- **Location:** Retrograde Cloud Belt (`retrograde-cloud-belt`, Jalur Awan Retrograd).
- **Core Topics:**
  - Konsep Asas Pengaturcaraan: Algoritma, Pseudokod, dan Carta Alir (Simbol: Mula/Tamat, Input/Output, Proses, Syarat/Pilihan).
  - Komponen Asas Elektrik & Elektronik: Sel kering, suis, wayar penyambung, mentol/LED, motor, dan pembaz (buzzer).
- **Prompt-Fu Skills:**
  - Sequential step-by-step logic ("Langkah demi langkah: Mula -> Masukkan arahan -> Proses -> Tamat").
  - Hardware specification prompting (specifying components, voltage constraints, and clear circuit polarity).

### 4. Neptun (Neptune) — Pendidikan Seni Visual (PSV) Tahun 3
- **Slug:** `13-3-psv-media-campuran-corak`
- **Location:** Scooter Cirrus Clouds (`scooter-cirrus-clouds`, Awan Sirus Pantas).
- **Core Topics:**
  - Menggambar Menggunakan Media Campuran (Kolaj, Montaj, Gurisan, Capan).
  - Corak & Rekaan: Corak Terancang vs Tidak Terancang, Prinsip Irama, Pergerakan & Imbangan.
- **Prompt-Fu Skills:**
  - Sensory and artistic texture descriptors (kertas warna carik, cat poster pekat, susunan berulang).
  - Aesthetic prompt composition (specifying visual rhythm, contrasting silhouettes, and dynamic movement).

---

## 7-Stage Architectural Blueprint

Each MDX lesson is strictly structured into 7 sections:
1. **Section 1: Pengenalan & Misi Angkasa (Briefing & Discovery)**
   - Guided dialogue with Captain Fu and planetary landing context.
   - Interactive widget: `WordPredictor` (identifying core subject terminology).
2. **Section 2: Analisis Konsep & Kata Kunci (Concept Anatomy)**
   - Breaking down subject vocabulary and prompt mechanics.
   - Interactive widget: `MagicWords` (unlocking high-signal constraint keywords).
3. **Section 3: Membaiki Arahan Lemah (Prompt Doctor)**
   - Analyzing vague/incomplete prompt examples and fixing missing attributes.
   - Interactive widget: `PromptDoctor` (remedying fuzzy directives with domain parameters).
4. **Section 4: Membina Arahan Tersusun (Structured Prompt Building)**
   - Assembling complete prompts with role, context, task, and constraints.
   - Interactive widget: `DragDropPrompt` (drag-and-drop sequencing).
5. **Section 5: Logik & Cabaran Berturutan (Step-by-Step Logic)**
   - Solving structured domain problems.
   - Interactive widget: `StepByStep` (multi-step procedural validation).
6. **Section 6: Perbandingan Pintar vs Silap (Contrast & Fine-Tuning)**
   - Identifying nuanced mistakes and negative prompt discipline.
   - Interactive widget: `PromptVsMistake` (dissecting why a flawed prompt misleads AI).
7. **Section 7: Kejayaan Misi & Pentauliahan Bintang (Level Complete)**
   - Summary, mission debrief, and star ceremony.
   - Interactive widget: `<LevelComplete levelSlug="..." stars={3} />`.

---

## Quality & Compliance Invariants
- **Vocabulary Guard:** Strictly 0 forbidden anglicisms (`scripts/check-ms-vocabulary.js`). No `bodil`, `bedtime`, `superhero`, bare `level` (use `tahap`).
- **Static Export:** 100% Next.js client-side execution with zero external asset downloads.
- **Test Invariant:** Expand `src/__tests__/kids/subject-lessons-stages.test.ts` to include all 4 new slugs (144 total checks across 24 lessons).
