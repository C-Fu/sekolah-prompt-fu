# Phase 38: Planetary HUD Feature 3 Activation, Level Registry & Origin Routing - Research

**Researched:** 2026-11-23  
**Domain:** Cartography Navigation, Level Registries, Cosmic Warp Transition Routing, Next.js Static Routing  
**Confidence:** HIGH  

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Planetary Feature 3 Activation (`src/lib/kids/planets.ts`):**
  - Enable `hasMission: true` and assign `missionSlug` on `featureNumber: 3` across all 8 planets:
    - Bulan (Moon): `6-3-tatabahasa-imbuhan-cerita` (Eastern Maria / `eastern-maria`) [VERIFIED: src/lib/kids/planets.ts:237]
    - Marikh (Mars): `7-3-creative-writing-past-events` (Syrtis Major Planum / `syrtis-major-planum`) [VERIFIED: src/lib/kids/planets.ts:435]
    - Zuhrah (Venus): `8-3-matematik-darab-bajet` (Aphrodite Terra / `aphrodite-terra`) [VERIFIED: src/lib/kids/planets.ts:630]
    - Utarid (Mercury): `9-3-moral-kerjasama-komuniti` (Beethoven Basin / `beethoven-basin`) [VERIFIED: src/lib/kids/planets.ts:823]
    - Musytari (Jupiter): `10-3-sains-haiwan-gigi-tumbuhan` (North Temperate Belt / `north-temperate-belt`) [VERIFIED: src/lib/kids/planets.ts:1021]
    - Zuhal (Saturn): `11-3-sejarah-kawasan-pemimpin` (Encke Gap Horizon / `encke-gap-horizon`) [VERIFIED: src/lib/kids/planets.ts:1218]
    - Uranus: `12-3-rbt-algoritma-litar-elektrik` (Retrograde Cloud Belt / `retrograde-cloud-belt`) [VERIFIED: src/lib/kids/planets.ts:1415]
    - Neptun (Neptune): `13-3-psv-media-campuran-corak` (Scooter Cirrus Clouds / `scooter-cirrus-clouds`) [VERIFIED: src/lib/kids/planets.ts:1612]
- **Static Level Registries Scaling (35 -> 43 levels):**
  - `src/lib/kids/levels.ts`: Append 8 level metadata objects (6.3 through 13.3), scaling registered levels from 35 to 43. Worlds 6 through 13 each scale from 2 levels to 3 levels.
  - `src/lib/kids/level-content.ts`: Add lazy imports for the 8 new lessons in `ms` and `en` (16 dynamic import loaders) and register them in `LEVEL_CONTENT_LOADERS`.
  - `src/lib/kids/section-titles.ts`: Add canonical Malaysian and English section titles for all 7 stages across the 8 lessons (56 stage titles).
- **Planetary HUD Mission Launch & Cosmic Flight Integration (`src/components/kids/planets/planetary-hud.tsx` & `planetary-explorer.tsx`):**
  - Display "Tahun 3 / Year 3" mission badge and launch trigger on Feature 3 when selected.
  - Wire mission launch to trigger `CosmicWarpOverlay` (`direction="departure"`) warp animation before routing to `/level/[slug]?origin=planets&world=[worldSlug]`.
- **Bidirectional Origin & Return Routing (`src/components/kids/elements/level-complete.tsx` / `return-to-cartography`):**
  - When exiting or completing a mission launched from cartography, preserve `origin=planets` and return to the specific planet view with smooth arrival warp (`direction="arrival"`).

### the agent's Discretion
- State management for departure and arrival warp transitions: manage warp overlay state within `PlanetaryExplorer` (departure) and `LevelContentWrapper` / `LevelComplete` (arrival).
- Year badge generalization: update `PlanetaryHud` to dynamically display the active feature's year badge (`Tahun {year}` / `Year {year}`) for Year 2 and Year 3, or generalized for any valid `year` property.
- Test suite updates: update all level count assertions from 35 to 43 across `levels.test.ts`, `level-locale.test.tsx`, `section-titles.test.ts`, `planetary-hud.test.tsx`, and `planetary-explorer.test.tsx`.

### Deferred Ideas (OUT OF SCOPE)
- Year 4-6 lessons (Features 4-6) are not yet authored.
- Feature 7 Capstone Boss missions are not yet authored.
- Any modification to Earth worlds 1-5 (remain 19 levels).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| **NAV-01** | Planetary HUD Feature 3 Activation & Level Registries: wire Feature 3 on all 8 celestial bodies in cartography to launch newly authored Year 3 missions, registering levels 6.3–13.3 in static lookup registries, scaling total levels from 35 to 43. | Verified all 8 Year 3 MDX lessons exist on disk in both `ms` and `en`. Detailed exact schemas for `planets.ts`, `levels.ts`, `level-content.ts`, and `section-titles.ts`. |
| **NAV-02** | Bidirectional Cosmic Flight Transition Wiring: departure warp from cartography `onLaunchMission`, arrival warp/crossfade on returning from level complete or level back button. | Verified `CosmicWarpOverlay` component API (`isOpen`, `direction`, `destinationName`, `destinationColor`, `onComplete`). Confirmed origin routing via `LessonOriginProvider` and `attachOriginToRoute`. |
</phase_requirements>

---

## Executive Summary

Phase 38 delivers the comprehensive integration layer for Milestone v1.7. In preceding phases (Phases 36 and 37), all 8 Tahun 3 (Year 3) subject lessons (6.3 through 13.3) were fully authored, translated, pedagogical-reviewed, and vocabulary-checked. In Phase 35, the standalone Three.js `CosmicWarpOverlay` transition engine was built and verified with procedural Web Audio synthesis. Phase 38 connects these components into a seamless, bidirectional spatial progression loop:

1. **Planetary Feature 3 Activation (`src/lib/kids/planets.ts`):** Feature 3 on all 8 celestial bodies (Moon, Mars, Venus, Mercury, Jupiter, Saturn, Uranus, Neptune) is activated with `hasMission: true` and mapped to its respective lesson slug.
2. **Static Registries Scaling (`levels.ts`, `level-content.ts`, `section-titles.ts`):** The catalog expands from 35 to 43 registered levels, adding 16 dynamic imports and 56 section titles across 7 pedagogical stages per lesson.
3. **Planetary HUD Year 3 Badge & Departure Warp:** `PlanetaryHud` is upgraded to render `year-3-badge` (or generalized `year-{n}-badge`), and `PlanetaryExplorer` triggers `CosmicWarpOverlay` (`direction="departure"`) before navigating to `/level/[slug]?origin=planets&world=[worldId]`.
4. **Return Flight & Arrival Warp:** When returning from a planetary lesson (via header back button or `LevelComplete`), arrival warp (`direction="arrival"`) completes the loop into the specific planet's cartography view.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Static Level Metadata | Static Module (`levels.ts`) | Next.js SSG | Single source of truth for total levels (43), concepts, world numbers, and progression order. |
| MDX Code Splitting & Loading | Client Module (`level-content.ts`) | Next.js Dynamic Import | Bounded statically analyzable imports ensuring each lesson chunk loads on demand with fallback. |
| Section Navigation Titles | Static Module (`section-titles.ts`) | UI Header & Breadcrumb | Discrete 0-based titles for all 7 stages per lesson in both `en` and `ms`. |
| Geological Hotspot Activation | Static Data (`planets.ts`) | Three.js Mesh Pins | Enables `hasMission: true` and `missionSlug` on Feature 3 for all 8 planets. |
| Departure Warp Flight | Client Orchestrator (`PlanetaryExplorer`) | React Portal (`CosmicWarpOverlay`) | Triggers starfield acceleration and audio before calling `router.push()`. |
| Return Origin Route & Arrival | Client Providers (`LessonOriginContext`) | React Component (`LevelComplete`) | Preserves `origin=planets` and `world` query parameters; renders arrival transition back to orbit. |

---

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | `^16.0.10` [VERIFIED: package.json] | Static Routing & Page Pre-rendering | Configured for static export (`output: 'export'`), handles pre-rendering of all 43 level routes. |
| React | `19.2.0` [VERIFIED: package.json] | Client State & Context | Reactive state for warp transitions, portal mounting, and origin resolution. |
| Three.js | `^0.187.0` [VERIFIED: package.json] | 3D Starfield & Cartography Canvas | Powers `CosmicWarpOverlay` and planetary spherical mapping without React Three Fiber wrappers. |
| Web Audio API | Browser Native | Real-Time Procedural Sound | Procedural sound engine in `src/lib/kids/sound.ts` synthesizes warp audio with zero static file assets. |
| next-intl | `^4.8.2` [VERIFIED: package.json] | Internationalization | Bilingual support (`ms` and `en`) across HUD, badges, section titles, and lesson MDX. |

---

## Technical Specifications & Exact Wiring Plan

### 1. Planetary Feature 3 Activation (`src/lib/kids/planets.ts`)

In `src/lib/kids/planets.ts`, all 8 planets have 7 features defined. For each planet, `featureNumber: 3` (`features[2]`) currently has `hasMission: false` and no `missionSlug`.

We activate all 8:
- **Moon (`moon-bm`):** `id: "eastern-maria"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "6-3-tatabahasa-imbuhan-cerita"`
- **Mars (`mars-english`):** `id: "syrtis-major-planum"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "7-3-creative-writing-past-events"`
- **Venus (`venus-matematik`):** `id: "aphrodite-terra"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "8-3-matematik-darab-bajet"`
- **Mercury (`mercury-moral`):** `id: "beethoven-basin"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "9-3-moral-kerjasama-komuniti"`
- **Jupiter (`jupiter-sains`):** `id: "north-temperate-belt"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "10-3-sains-haiwan-gigi-tumbuhan"`
- **Saturn (`saturn-sejarah`):** `id: "encke-gap-horizon"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "11-3-sejarah-kawasan-pemimpin"`
- **Uranus (`uranus-rbt`):** `id: "retrograde-cloud-belt"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "12-3-rbt-algoritma-litar-elektrik"`
- **Neptune (`neptune-psv`):** `id: "scooter-cirrus-clouds"`, `featureNumber: 3`, `year: 3`
  - Set `hasMission: true`
  - Set `missionSlug: "13-3-psv-media-campuran-corak"`

Also verify `resolveMissionRoute`:
```typescript
// src/lib/kids/planets.ts:1961-1964
export function resolveMissionRoute(planetId: PlanetId | string, feature?: PlanetFeature): string {
  if (feature?.missionSlug) {
    return `/level/${feature.missionSlug}`;
  }
  // fallback ...
}
```
Because `resolveMissionRoute` immediately checks `feature?.missionSlug`, assigning `missionSlug` on Feature 3 instantly routes correctly.

---

### 2. Static Level Registry Scaling (`src/lib/kids/levels.ts`)

In `src/lib/kids/levels.ts`, worlds 6 through 13 each receive their 3rd level (`levelNumber: 3`):

1. **World 6 (`bulan-bm`):**
   ```typescript
   {
     slug: "6-3-tatabahasa-imbuhan-cerita",
     title: "Imbuhan Awalan, Akhiran & Kata Hubung Gabungan",
     titleKey: "kids.levels.6_3_tatabahasa_imbuhan_cerita.title",
     description: "Bimbing AI membina arahan prompt gabungan menggunakan imbuhan awalan, akhiran, dan kata hubung jitu",
     descriptionKey: "kids.levels.6_3_tatabahasa_imbuhan_cerita.description",
     world: 6,
     levelNumber: 3,
     concepts: ["imbuhan-awalan", "imbuhan-akhiran", "kata-hubung"],
   }
   ```
2. **World 7 (`marikh-english`):**
   ```typescript
   {
     slug: "7-3-creative-writing-past-events",
     title: "Past Simple Verbs & Chronological Logs",
     titleKey: "kids.levels.7_3_creative_writing_past_events.title",
     description: "Guide AI in recording past Mars expedition logs with accurate past tense and chronological connectors",
     descriptionKey: "kids.levels.7_3_creative_writing_past_events.description",
     world: 7,
     levelNumber: 3,
     concepts: ["past-simple-verbs", "chronological-connectors", "expedition-log"],
   }
   ```
3. **World 8 (`zuhrah-matematik`):**
   ```typescript
   {
     slug: "8-3-matematik-darab-bajet",
     title: "Pendaraban Bersiri & Pengurusan Bajet Stesen",
     titleKey: "kids.levels.8_3_matematik_darab_bajet.title",
     description: "Bimbing AI mengira perolehan bekalan stesen dan mengurus kekangan bajet sehingga RM10,000",
     descriptionKey: "kids.levels.8_3_matematik_darab_bajet.description",
     world: 8,
     levelNumber: 3,
     concepts: ["pendaraban-nombor", "pengurusan-bajet", "kiraan-langkah-demi-langkah"],
   }
   ```
4. **World 9 (`utarid-moral`):**
   ```typescript
   {
     slug: "9-3-moral-kerjasama-komuniti",
     title: "Kerjasama Warga Sekolah & Nada Santun Komuniti",
     titleKey: "kids.levels.9_3_moral_kerjasama_komuniti.title",
     description: "Bimbing AI menggunakan bahasa santun dan menyusun formula kepimpinan inklusif bagi aktiviti gotong-royong",
     descriptionKey: "kids.levels.9_3_moral_kerjasama_komuniti.description",
     world: 9,
     levelNumber: 3,
     concepts: ["kerjasama-sekolah", "bahasa-santun", "kepimpinan-inklusif"],
   }
   ```
5. **World 10 (`musytari-sains`):**
   ```typescript
   {
     slug: "10-3-sains-haiwan-gigi-tumbuhan",
     title: "Kegigian Haiwan & Ciri Tumbuhan Saintifik",
     titleKey: "kids.levels.10_3_sains_haiwan_gigi_tumbuhan.title",
     description: "Bimbing AI mengelaskan struktur kegigian haiwan dan ciri penyesuaian tumbuhan dengan kata kunci saintifik",
     descriptionKey: "kids.levels.10_3_sains_haiwan_gigi_tumbuhan.description",
     world: 10,
     levelNumber: 3,
     concepts: ["kegigian-haiwan", "ciri-tumbuhan", "pengelasan-saintifik"],
   }
   ```
6. **World 11 (`zuhal-sejarah`):**
   ```typescript
   {
     slug: "11-3-sejarah-kawasan-pemimpin",
     title: "Sejarah Kawasan Setempat & Peranan Pemimpin",
     titleKey: "kids.levels.11_3_sejarah_kawasan_pemimpin.title",
     description: "Bimbing AI meneroka asal-usul kawasan tempat tinggal dan menghargai sumbangan jasa pemimpin tempatan",
     descriptionKey: "kids.levels.11_3_sejarah_kawasan_pemimpin.description",
     world: 11,
     levelNumber: 3,
     concepts: ["sejarah-kawasan", "pemimpin-tempatan", "fakta-kronologi"],
   }
   ```
7. **World 12 (`uranus-rbt`):**
   ```typescript
   {
     slug: "12-3-rbt-algoritma-litar-elektrik",
     title: "Algoritma Berurutan & Komponen Litar Elektrik",
     titleKey: "kids.levels.12_3_rbt_algoritma_litar_elektrik.title",
     description: "Bimbing AI menyusun algoritma berurutan dan menentukan komponen litar elektrik berfungsi dengan selamat",
     descriptionKey: "kids.levels.12_3_rbt_algoritma_litar_elektrik.description",
     world: 12,
     levelNumber: 3,
     concepts: ["algoritma-berurutan", "litar-elektrik", "transduser-kawalan"],
   }
   ```
8. **World 13 (`neptun-psv`):**
   ```typescript
   {
     slug: "13-3-psv-media-campuran-corak",
     title: "Karya Media Campuran & Eksplorasi Corak Visual",
     titleKey: "kids.levels.13_3_psv_media_campuran_corak.title",
     description: "Bimbing AI menghasilkan karya gubahan media campuran dan susunan corak visual berulang yang harmoni",
     descriptionKey: "kids.levels.13_3_psv_media_campuran_corak.description",
     world: 13,
     levelNumber: 3,
     concepts: ["media-campuran", "corak-visual", "harmoni-seni"],
   }
   ```

**Invariants:**
- `getTotalLevels()` returns 43 (Earth 19 + Worlds 6-13 * 3 = 19 + 24 = 43).
- `getEarthLevels()` strictly returns 19.
- Worlds 6 through 13 each contain exactly 3 levels.
- Sequential progression `getAdjacentLevels()` links `6.2 -> 6.3 -> 7.1 -> 7.2 -> 7.3 -> ... -> 13.2 -> 13.3`. Last level `13.3` has `next: undefined`.

---

### 3. Dynamic MDX Content Loader Scaling (`src/lib/kids/level-content.ts`)

In `src/lib/kids/level-content.ts`:
- Add 8 loaders for `en`:
  ```typescript
  const L_en__6_3_tatabahasa_imbuhan_cerita = () => import("@/content/kids/en/6-3-tatabahasa-imbuhan-cerita.mdx");
  const L_en__7_3_creative_writing_past_events = () => import("@/content/kids/en/7-3-creative-writing-past-events.mdx");
  const L_en__8_3_matematik_darab_bajet = () => import("@/content/kids/en/8-3-matematik-darab-bajet.mdx");
  const L_en__9_3_moral_kerjasama_komuniti = () => import("@/content/kids/en/9-3-moral-kerjasama-komuniti.mdx");
  const L_en__10_3_sains_haiwan_gigi_tumbuhan = () => import("@/content/kids/en/10-3-sains-haiwan-gigi-tumbuhan.mdx");
  const L_en__11_3_sejarah_kawasan_pemimpin = () => import("@/content/kids/en/11-3-sejarah-kawasan-pemimpin.mdx");
  const L_en__12_3_rbt_algoritma_litar-elektrik = () => import("@/content/kids/en/12-3-rbt-algoritma-litar-elektrik.mdx");
  const L_en__13_3_psv_media_campuran_corak = () => import("@/content/kids/en/13-3-psv-media-campuran-corak.mdx");
  ```
- Add 8 loaders for `ms`:
  ```typescript
  const L_ms__6_3_tatabahasa_imbuhan_cerita = () => import("@/content/kids/ms/6-3-tatabahasa-imbuhan-cerita.mdx");
  const L_ms__7_3_creative_writing_past_events = () => import("@/content/kids/ms/7-3-creative-writing-past-events.mdx");
  const L_ms__8_3_matematik_darab_bajet = () => import("@/content/kids/ms/8-3-matematik-darab-bajet.mdx");
  const L_ms__9_3_moral_kerjasama_komuniti = () => import("@/content/kids/ms/9-3-moral-kerjasama-komuniti.mdx");
  const L_ms__10_3_sains_haiwan_gigi_tumbuhan = () => import("@/content/kids/ms/10-3-sains-haiwan-gigi-tumbuhan.mdx");
  const L_ms__11_3_sejarah_kawasan_pemimpin = () => import("@/content/kids/ms/11-3-sejarah-kawasan-pemimpin.mdx");
  const L_ms__12_3_rbt_algoritma_litar_elektrik = () => import("@/content/kids/ms/12-3-rbt-algoritma-litar-elektrik.mdx");
  const L_ms__13_3_psv_media_campuran_corak = () => import("@/content/kids/ms/13-3-psv-media-campuran-corak.mdx");
  ```
- Register all 16 in `LEVEL_CONTENT_LOADERS["en"]` and `LEVEL_CONTENT_LOADERS["ms"]`.

---

### 4. Localized Section Titles Scaling (`src/lib/kids/section-titles.ts`)

Each of the 8 lessons contains exactly 7 `<Section>` elements (Stages 1 through 7):
- Stage 1: Intro / Story immersion panel
- Stage 2: Concept explainer panel
- Stage 3: Interactive Challenge 1 (Predictor / Choice)
- Stage 4: Interactive Challenge 2 (Drag & Drop / Formula Builder)
- Stage 5: Interactive Challenge 3 (Compare / Matcher)
- Stage 6: Interactive Challenge 4 (Prompt Doctor)
- Stage 7: Mastery Boss / Level Complete

Add the 8 entries to `ALL_LESSON_SECTION_TITLES` in `src/lib/kids/section-titles.ts`:

1. `"6-3-tatabahasa-imbuhan-cerita"`:
   - `en`: ["Welcome to the Moon: Bahasa Melayu Mission", "Simultaneous Conjunctions & Action Expansion", "Challenge 1: Choose the Simultaneous Conjunction", "Challenge 2: Build a Compound Sequence Prompt", "Challenge 3: Scientific Affix Verbs", "Challenge 4: Prompt Doctor — Heal the Vague Command", "Mastery Boss: Lunar Grammar Champion"]
   - `ms`: ["Selamat Datang ke Bulan: Misi Bahasa Melayu", "Kata Hubung Serentak & Huraian Tindakan", "Cabaran 1: Pilih Kata Hubung Serentak", "Cabaran 2: Bina Prompt Kembangan Bersiri", "Cabaran 3: Kata Berimbuhan Saintifik", "Cabaran 4: Doktor Prompt — Rawat Arahan Kabur", "Cabaran Unggul: Jaguh Tatabahasa Bulan"]

2. `"7-3-creative-writing-past-events"`:
   - `en`: ["Welcome to Mars: English Expedition Log", "Past Simple Verbs & Chronological Flow", "Challenge 1: Choose the Past Simple Verb", "Challenge 2: Assemble the Chronological Expedition Chain", "Challenge 3: Compare Chronological Precision", "Challenge 4: Prompt Doctor — Heal the Expedition Log", "Mastery Boss: Mars Storytelling Champion"]
   - `ms`: ["Selamat Datang ke Marikh: Log Ekspedisi Bahasa Inggeris", "Kata Kerja Bentuk Lampau & Aliran Kronologi", "Cabaran 1: Pilih Kata Kerja Bentuk Lampau", "Cabaran 2: Susun Rantaian Ekspedisi Kronologi", "Cabaran 3: Bandingkan Ketepatan Kronologi", "Cabaran 4: Doktor Prompt — Rawat Log Ekspedisi", "Cabaran Unggul: Jaguh Penceritaan Marikh"]

3. `"8-3-matematik-darab-bajet"`:
   - `en`: ["Welcome to Venus: Mathematics Mission", "Multiplication & Station Budget Constraints", "Challenge 1: Calculate Meal Ration Supplies Step by Step", "Challenge 2: Assemble the Logistics Budget Prompt", "Challenge 3: Prompt vs Mistake — Station Supply Procurement", "Challenge 4: Prompt Doctor — Heal Station Battery Procurement", "Mastery Boss: Venus Budget Master"]
   - `ms`: ["Selamat Datang ke Zuhrah: Misi Matematik", "Pendaraban Bersiri & Had Belanjawan Stesen", "Cabaran 1: Kira Pesanan Bekalan Makanan Langkah Demi Langkah", "Cabaran 2: Susun Prompt Kekangan Bajet Logistik", "Cabaran 3: Prompt vs Kesilapan — Senarai Barangan Stesen", "Cabaran 4: Doktor Prompt — Rawat Belanjawan Bateri Stesen", "Cabaran Unggul: Pakar Pengurus Bajet Zuhrah"]

4. `"9-3-moral-kerjasama-komuniti"`:
   - `en`: ["Welcome to Mercury: Civic & Moral Education Mission", "Community Cooperation & Courteous Tone", "Challenge 1: Choose a Courteous Tone with School Staff", "Challenge 2: Assemble the Empathetic Leadership Formula", "Challenge 3: Prompt vs Mistake — Inclusive Leadership vs Demands", "Challenge 4: Prompt Doctor — Heal Bossy Demands into Community Harmony", "Mastery Boss: Mercury Community Ambassador"]
   - `ms`: ["Selamat Datang ke Utarid: Misi Pendidikan Moral & Sivik", "Kerjasama Komuniti & Bahasa Santun Warga Sekolah", "Cabaran 1: Pilih Nada Santun Bersama Warga Sekolah", "Cabaran 2: Susun Formula Prompt Kepimpinan Prihatin", "Cabaran 3: Prompt vs Kesilapan — Kepimpinan Inklusif vs Paksaan", "Cabaran 4: Doktor Prompt — Rawat Arahan Kasar Menjadi Muafakat Komuniti", "Cabaran Unggul: Duta Kerjasama Komuniti Utarid"]

5. `"10-3-sains-haiwan-gigi-tumbuhan"`:
   - `en`: ["Welcome to Jupiter: Science Mission", "Animal Dentition & Plant Adaptive Characteristics", "Challenge 1: Identify Carnivore Dental Function", "Challenge 2: Scientific Classification Prompt vs Mistake", "Challenge 3: Assemble the Jupiter Biology Prompt Formula", "Challenge 4: Prompt Doctor — Heal the Biology Prompt", "Mastery Boss: North Temperate Belt Science Champion"]
   - `ms`: ["Selamat Datang ke Musytari: Misi Sains", "Kegigian Haiwan & Ciri Penyesuaian Tumbuhan", "Cabaran 1: Pilih Fungsi Struktur Kegigian Karnivor", "Cabaran 2: Prompt Pengelasan Sains vs Kesilapan", "Cabaran 3: Susun Formula Prompt Biologi Musytari", "Cabaran 4: Doktor Prompt — Rawat Arahan Biologi", "Cabaran Unggul: Jaguh Sains Jalur Suhu Utara"]

6. `"11-3-sejarah-kawasan-pemimpin"`:
   - `en`: ["Welcome to Saturn: History Mission", "Local Heritage & Community Leadership", "Challenge 1: Identify Local Leadership Roles", "Challenge 2: Historical Authenticity Prompt vs Anachronism", "Challenge 3: Assemble the Local History Prompt Formula", "Challenge 4: Prompt Doctor — Heal the Local Heritage Prompt", "Mastery Boss: Encke Gap Horizon History Champion"]
   - `ms`: ["Selamat Datang ke Zuhal: Misi Sejarah", "Warisan Tempatan & Kepimpinan Komuniti", "Cabaran 1: Kenal Pasti Peranan Pemimpin Tempatan", "Cabaran 2: Prompt Sejarah Tulen vs Kesilapan Anakronisme", "Cabaran 3: Susun Formula Prompt Sejarah Tempatan", "Cabaran 4: Doktor Prompt — Rawat Sejarah Kawasan Setempat", "Cabaran Unggul: Jaguh Sejarah Jurang Encke"]

7. `"12-3-rbt-algoritma-litar-elektrik"`:
   - `en`: ["Welcome to Uranus: Design & Technology Mission", "Sequential Algorithms & Electric Circuit Components", "Challenge 1: Choose the Acoustic Warning Transducer", "Challenge 2: Sequential Algorithm Prompt vs Mistake", "Challenge 3: Assemble the D&T Algorithm & Circuit Formula", "Challenge 4: Prompt Doctor — Repair the Electric Circuit Prompt", "Mastery Boss: Retrograde Cloud Belt D&T Champion"]
   - `ms`: ["Selamat Datang ke Uranus: Misi Reka Bentuk & Teknologi", "Algoritma Berurutan & Komponen Litar Elektrik", "Cabaran 1: Pilih Komponen Transduser Isyarat Bunyi", "Cabaran 2: Prompt Algoritma Berurutan vs Kesilapan", "Cabaran 3: Susun Formula Algoritma & Litar RBT", "Cabaran 4: Doktor Prompt — Rawat Arahan Litar Elektrik", "Cabaran Unggul: Jaguh RBT Jalur Awan Retrograd"]

8. `"13-3-psv-media-campuran-corak"`:
   - `en`: ["Welcome to Neptune: Visual Arts Mission", "Mixed-Media Composition & Visual Patterns", "Challenge 1: Identify Themed Photomontage Technique", "Challenge 2: Rich Mixed-Media Texture vs Mistake", "Challenge 3: Assemble the Mixed-Media Art Formula", "Challenge 4: Prompt Doctor — Repair the Decorative Pattern Prompt", "Mastery Boss: Scooter Cirrus Clouds PSV Champion"]
   - `ms`: ["Selamat Datang ke Neptun: Misi Seni Visual", "Karya Media Campuran & Eksplorasi Corak Visual", "Cabaran 1: Kenal Pasti Teknik Cantuman Gambar Montaj", "Cabaran 2: Prompt Media Campuran Tekstur vs Kesilapan", "Cabaran 3: Susun Formula Seni Media Campuran", "Cabaran 4: Doktor Prompt — Rawat Arahan Corak Seni", "Cabaran Unggul: Jaguh PSV Awan Sirus Pantas"]

---

### 5. Planetary HUD Year 3 Badge Upgrade (`src/components/kids/planets/planetary-hud.tsx`)

In `PlanetaryHud`:
Currently lines 276-284 have:
```tsx
{activeFeature.year === 2 && (
  <span
    data-testid="year-2-badge"
    className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-normal normal-case bg-slate-900/85 text-amber-300 border border-amber-400/50 shadow-sm"
  >
    {isMs ? 'Tahun 2' : 'Year 2'}
  </span>
)}
```
We update this so that:
- When `activeFeature.year === 2`: render `data-testid="year-2-badge"` (maintains backwards compatibility for tests).
- When `activeFeature.year === 3`: render `data-testid="year-3-badge"`, text: `{isMs ? 'Tahun 3' : 'Year 3'}`.
- Or generalize: render `data-testid={`year-${activeFeature.year}-badge`}` with text `{isMs ? `Tahun ${activeFeature.year}` : `Year ${activeFeature.year}`}`.
- Also, in the top header info card badge (lines 210-216), `activeFeature.year === 3` renders with cyan/amber styling according to year hierarchy.

---

### 6. Bidirectional Cosmic Flight Transition Wiring (`PlanetaryExplorer` & `LevelComplete`)

#### A. Departure Warp from Cartography (`src/components/kids/planets/planetary-explorer.tsx`):
1. Add warp state in `PlanetaryExplorer`:
   ```typescript
   const [warpState, setWarpState] = useState<{
     isOpen: boolean;
     direction: "departure" | "arrival";
     destinationName?: string;
     destinationColor?: string;
     targetRoute?: string;
   }>({ isOpen: false, direction: "departure" });
   ```
2. When launching a mission from HUD:
   ```typescript
   const handleLaunchMission = useCallback(
     (feature: PlanetFeature) => {
       if (feature.hasMission === false) return;
       if (onLaunchMission) {
         onLaunchMission(activePlanet, feature);
         return;
       }
       const destRoute = resolveMissionRoute(activePlanet.id, feature);
       const fullRoute = attachOriginToRoute(destRoute, 'planets', activePlanet.id);

       // Check if warp is enabled / not reduced motion
       setWarpState({
         isOpen: true,
         direction: "departure",
         destinationName: isMs ? feature.nameMs : feature.name,
         destinationColor: feature.accentColor || activePlanet.accentColor,
         targetRoute: fullRoute,
       });
     },
     [activePlanet, onLaunchMission, isMs]
   );
   ```
3. When `CosmicWarpOverlay` onComplete fires (or skip button / Esc pressed):
   ```typescript
   const handleWarpComplete = useCallback(() => {
     const route = warpState.targetRoute;
     setWarpState((prev) => ({ ...prev, isOpen: false }));
     if (route) {
       router.push(route);
     }
   }, [warpState.targetRoute, router]);
   ```
4. Render `CosmicWarpOverlay` inside `PlanetaryExplorer`:
   ```tsx
   <CosmicWarpOverlay
     isOpen={warpState.isOpen}
     direction={warpState.direction}
     destinationName={warpState.destinationName}
     destinationColor={warpState.destinationColor}
     onComplete={handleWarpComplete}
   />
   ```

#### B. Arrival Warp on Returning to Cartography:
When returning from `/level/[slug]?origin=planets&world=[worldId]`:
1. In `src/app/planets/page.tsx` or `PlanetaryExplorer`:
   - When mounting with `?origin=planets&world=...` or when returning with `?warp=arrival`, or detecting return:
   - `PlanetaryExplorer`'s `useEffect` checks URL parameters:
     ```typescript
     const params = new URLSearchParams(window.location.search);
     const worldParam = params.get('world');
     const warpArrival = params.get('warp') === 'arrival';
     ```
   - If returning with `warp=arrival` (or triggered on navigation back from level completion / back button), trigger `CosmicWarpOverlay` with `direction="arrival"`:
     - `destinationName`: planet celestial body name (`Bulan`, `Marikh`, etc.)
     - `destinationColor`: planet accent color.
2. In `src/components/kids/elements/level-complete.tsx`:
   - When `origin === "planets"`, return buttons route to `/planets?world=${world}&warp=arrival` (or clean origin route resolved with `warp=arrival`).
   - If user clicks "Kembali ke Orbit" / "Return to Planetary System", or if LevelComplete optionally shows an arrival warp before navigating.
   - Let's check `resolveOriginRoute` in `src/lib/kids/lesson-origin.ts`:
     ```typescript
     export function resolveOriginRoute(
       origin: LessonOrigin | string | null | undefined,
       world?: string | null | undefined
     ): string {
       const valid = parseLessonOrigin(origin);
       if (valid === "planets" && world && typeof world === "string") {
         const sanitizedWorld = world.trim();
         if (sanitizedWorld) {
           return `/planets?world=${encodeURIComponent(sanitizedWorld)}`;
         }
       }
       return ORIGIN_ROUTES[valid];
     }
     ```
   - If returning to `/planets?world=...`, `PlanetaryExplorer` mounts in `mode: 'planet-cartography'` with `activePlanetId: found.id`. If a return query param like `warp=arrival` or a session flag is present (or query param `warp=arrival`), `PlanetaryExplorer` triggers `CosmicWarpOverlay` in `direction="arrival"`.
   - Furthermore, in `level-complete.tsx`, when `origin === "planets"`, clicking the return button can either directly trigger departure or route to `/planets?world=[slug]&warp=arrival` so `PlanetaryExplorer` plays arrival deceleration into orbit.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Warp Animation & Shaders | Custom canvas / CSS keyframe hack | `CosmicWarpOverlay` (`src/components/kids/transitions/cosmic-warp-overlay.tsx`) | Already built, tested, supports reduced motion bypass, Three.js Starfield streaks, FOV expansion, audio ducking, and skip controls. |
| Procedural Sound Synthesis | External audio files (`.mp3`/`.wav`) | `playWarpSound` in `src/lib/kids/sound.ts` | Zero asset size, native Web Audio API, automatically cancels speech synthesis. |
| URL Origin Sanitation | Regex string replacement | `attachOriginToRoute` & `resolveOriginRoute` in `src/lib/kids/lesson-origin.ts` | Enforces closed allowlist (`map` \| `planets`), blocks arbitrary open redirects, SSR/static export safe. |

---

## Common Pitfalls

### Pitfall 1: Level Count Discrepancies in Tests
**What goes wrong:** Adding 8 levels causes hardcoded test assertions (`expect(getTotalLevels()).toBe(35)`) to fail across multiple test files.  
**Why it happens:** In Phase 34/35, `levels.test.ts`, `level-locale.test.tsx`, and `section-titles.test.ts` locked the catalog count to 35.  
**How to avoid:** Update assertions systematically from 35 to 43 in:
- `src/__tests__/kids/levels.test.ts`: test count 35 -> 43; verify Worlds 6-13 contain 3 levels; test sequential sequence from 6.1 through 13.3.
- `src/__tests__/kids/level-locale.test.tsx`: `generateStaticParams` test count 35 -> 43; effectiveLocale 'ms' count 35 -> 43.
- `src/__tests__/kids/section-titles.test.ts`: `ALL_35_LESSON_SLUGS` -> `ALL_43_LESSON_SLUGS` with length 43.
- `src/__tests__/kids/planetary-hud.test.tsx`: add test cases verifying Feature 3 activation and Year 3 badge across all 8 planets.

### Pitfall 2: Double WebGL Context in Warp Transition
**What goes wrong:** Rendering `CosmicWarpOverlay` while `PlanetaryCanvas` is actively rendering Three.js animation frames can hit GPU limits on mobile devices.  
**Why it happens:** Two Three.js WebGLRenderers active simultaneously.  
**How to avoid:** `CosmicWarpOverlay` renders as a fixed React Portal over `document.body` with its own ephemeral renderer. Keep particle count $\le 2000$. On warp launch, `PlanetaryCanvas` can remain mounted underneath or pause animation. `CosmicWarpOverlay` cleanly disposes its renderer on unmount (`onComplete`).

### Pitfall 3: Next.js Static Export Navigation Hang
**What goes wrong:** Calling `router.push()` while an overlay is animating can cause visual stutter or premature unmount if navigation completes asynchronously.  
**How to avoid:** Execute `router.push(targetRoute)` in `onComplete` after the warp cutscene completes (or when user clicks Skip/Esc). In reduced-motion mode (`prefers-reduced-motion` or `kids-warp-enabled=false`), `CosmicWarpOverlay` completes in $<150$ms automatically.

---

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest 2.1.9 + React Testing Library |
| Config file | `vitest.config.ts` |
| Quick run command | `npx vitest run src/__tests__/kids/levels.test.ts src/__tests__/kids/section-titles.test.ts src/__tests__/kids/planetary-hud.test.tsx` |
| Full suite command | `npm test` |

### Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| NAV-01 | All 8 planets activate Feature 3 with `hasMission: true` & valid `missionSlug` | unit | `npx vitest run src/__tests__/kids/planetary-hud.test.tsx` | ✅ (extend test suite) |
| NAV-01 | Total levels scale from 35 to 43 across `levels.ts` | unit | `npx vitest run src/__tests__/kids/levels.test.ts` | ✅ (update test suite) |
| NAV-01 | Static params and locale resolution covers all 43 levels | integration | `npx vitest run src/__tests__/kids/level-locale.test.tsx` | ✅ (update test suite) |
| NAV-01 | Section titles registry has 7 stages for all 43 levels | unit | `npx vitest run src/__tests__/kids/section-titles.test.ts` | ✅ (update test suite) |
| NAV-02 | Planetary HUD launches mission with departure warp transition | component | `npx vitest run src/__tests__/kids/planetary-explorer.test.tsx` | ✅ (extend test suite) |
| NAV-02 | Level return preserves `origin=planets` and triggers arrival back to orbit | component | `npx vitest run src/__tests__/kids/level-complete-origin.test.tsx` | ✅ (extend test suite) |

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `warp=arrival` query parameter is the cleanest mechanism to trigger arrival warp cutscene on returning to `/planets` | Architecture Patterns | Low. If omitted, returning to cartography returns smoothly to orbit/cartography view without arrival cutscene. Adding `warp=arrival` makes the flight feel truly bidirectional. |

---

## Metadata

**Research date:** 2026-11-23  
**Confidence:** HIGH  
**Valid until:** Permanent for Milestone v1.7
