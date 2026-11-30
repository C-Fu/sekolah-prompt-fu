# Phase 44 Context: KSSR Tahun 6 Curricula & Level Scaling

**Phase**: 44
**Name**: KSSR Tahun 6 Curricula & Level Scaling
**Milestone**: v1.8
**Date**: 2026-11-30

---

## Curricular Blueprint (8 Lessons, 16 MDX Files)
1. **Bulan (Moon) - BM**:
   - Slug: `6-6-bm-bahasa-kiasan-tatabahasa`
   - Landmark: Near-Side Northern Highlands (`nearside-northern-highlands` / `near-side-north-highlands`)
   - Topics: Bahasa kiasan (metafora, personifikasi, hiperbola), peribahasa mendalam, dan sintaksis ayat pasif songsang dalam prompt penceritaan kawah utara.

2. **Marikh (Mars) - English**:
   - Slug: `7-6-english-idiomatic-critical-analysis`
   - Landmark: Arabia Terra (`arabia-terra`)
   - Topics: Advanced idioms ("break the ice", "burn the midnight oil", "reach for the stars"), balanced dialectical argumentation, and critical evaluation prompts.

3. **Zuhrah (Venus) - Matematik**:
   - Slug: `8-6-matematik-koordinat-kebolehjadian`
   - Landmark: Ishtar Terra (`ishtar-terra`)
   - Topics: Satah Cartes (sukuan pertama, jarak mengufuk dan mencancang), koordinat (x, y), dan kebolehjadian (pasti, mustahil, sama kemungkinan).

4. **Utarid (Mercury) - Moral**:
   - Slug: `9-6-moral-integriti-global`
   - Landmark: Antipodal Weird Terrain (`antipodal-chaotic-terrain` / `antipodal-weird-terrain`)
   - Topics: Integriti peribadi, etika saintifik antarabangsa, kelestarian sejagat, dan kewarganegaraan global dalam penjelajahan angkasa lepas.

5. **Musytari (Jupiter) - Sains**:
   - Slug: `10-6-sains-mikroorganisma-daya-geseran`
   - Landmark: White Ovals Domain (`white-ovals-domain`)
   - Topics: Mikroorganisma berfaedah (yis, bakteria penapaian), daya geseran (daya bertentangan gerakan), dan pusat graviti serta kestabilan struktur kenderaan rover.

6. **Zuhal (Saturn) - Sejarah**:
   - Slug: `11-6-sejarah-pembentukan-malaysia`
   - Landmark: Equatorial Jet Stream (`equatorial-jet-stream`)
   - Topics: Garis masa Pembentukan Malaysia 1963 (Suruhanjaya Cobbold, Perjanjian Malaysia, Pengisytiharan 16 September), kemakmuran integrasi nasional, dan lambang kebangsaan.

7. **Uranus - RBT**:
   - Slug: `12-6-rbt-robotik-mikropengawal`
   - Landmark: South Pole Aurora Trench (`south-pole-aurora-trench`)
   - Topics: Papan mikropengawal (microcontroller), penderia digital/analog, peranti output (motor servo, OLED, buzzer), dan sistem robotik pintar berautonomi.

8. **Neptun - PSV**:
   - Slug: `13-6-psv-arca-stabil-seni-digital`
   - Landmark: Azure Jet Stream (`azure-jet-stream`)
   - Topics: Arca stabil berstruktur tapak kukuh, seni visual digital dan perisian reka bentuk grafik, serta apresiasi seni instalasi moden.

## Registry Scaling
- Update `src/lib/kids/levels.ts` with level 6 for Worlds 6–13 (scaling registered levels from 59 to 67).
- Update `src/lib/kids/level-content.ts` with lazy imports for all 8 lessons in `en` and `ms`.
- Update `src/lib/kids/section-titles.ts` with 7-stage section titles for all 8 lessons in both locales.
