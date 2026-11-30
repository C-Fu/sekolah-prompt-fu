# Phase 42 Context: KSSR Tahun 4 Outer Planets Curricula & Registry Expansion

**Phase**: 42
**Name**: KSSR Tahun 4 Outer Planets Curricula & Registry Expansion
**Milestone**: v1.8
**Date**: 2026-11-30

---

## Curricular Blueprint
1. **Musytari (Jupiter) - Sains**:
   - Slug: `10-4-sains-sifat-bahan-fotosintesis`
   - Landmark: South Equatorial Belt (`south-equatorial-belt`)
   - Pedagogical Scope: Sifat bahan (kalis air, menyerap air, kekenyalan) dan keperluan fotosintesis (cahaya suria, klorofil, karbon dioksida, air) dalam kubah hidroponik gas gergasi.
   - Prompt Concept: Multi-variable scientific constraint prompting (menguji kesan pemboleh ubah sains dalam simulasi prompt).

2. **Zuhal (Saturn) - Sejarah**:
   - Slug: `11-4-sejarah-prasejarah-kerajaan-awal`
   - Landmark: Great White Spot (`great-white-spot`)
   - Pedagogical Scope: Zaman Prasejarah (Paleolitik, Mesolitik, Neolitik, Logam) dan kemunculan Kerajaan Melayu Awal (Kedah Tua, Chih-Tu, Gangga Nagara).
   - Prompt Concept: Chronological historical prompt framing & evidence-based prompt synthesis.

3. **Uranus - RBT**:
   - Slug: `12-4-rbt-pengaturcaraan-asas-scratch`
   - Landmark: Methane Fog Plains (`methane-fog-plains`)
   - Pedagogical Scope: Pengaturcaraan visual blok (Scratch), struktur kawalan jujukan, algoritma, dan carta alir navigasi rover ais.
   - Prompt Concept: Algorithmic pseudo-code prompting (mengajar AI mengikut susunan blok logik langkah demi langkah tanpa melangkau syarat).

4. **Neptun - PSV**:
   - Slug: `13-4-psv-kolaj-cetakan`
   - Landmark: Adams Ring Arcs (`adams-ring-arcs`)
   - Pedagogical Scope: Seni visual menghasilkan corak menerusi teknik kolaj, cetakan timbul, dan jalinan tampak di stesen reka bentuk gelung ais.
   - Prompt Concept: Aesthetic style constraints & multi-texture descriptive prompt synthesis.

## Registry Scaling Contract
- `src/lib/kids/levels.ts`: Append level 4 for Worlds 6–13 (scaling registered levels from 43 to 51).
- `src/lib/kids/level-content.ts`: Add lazy imports for the 8 new lessons in `loaders.en` and `loaders.ms`.
- `src/lib/kids/section-titles.ts`: Add exact 7-stage section titles for levels 6.4 through 13.4 in both EN and MS.
