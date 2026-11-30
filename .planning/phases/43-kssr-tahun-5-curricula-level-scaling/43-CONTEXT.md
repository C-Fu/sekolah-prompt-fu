# Phase 43 Context: KSSR Tahun 5 Curricula & Level Scaling

**Phase**: 43
**Name**: KSSR Tahun 5 Curricula & Level Scaling
**Milestone**: v1.8
**Date**: 2026-11-30

---

## Curricular Blueprint (8 Lessons, 16 MDX Files)
1. **Bulan (Moon) - BM**:
   - Slug: `6-5-bm-penulisan-karangan-wacana`
   - Landmark: Far-Side Highlands (`farside-highlands` / `far-side-highlands`)
   - Topics: Penulisan karangan berformat (fakta / syarahan), perenggan isi, penanda wacana ("Oleh itu", "Selain itu", "Sehubungan dengan itu"), dan kosa kata aras tinggi.

2. **Marikh (Mars) - English**:
   - Slug: `7-5-english-conditionals-persuasion`
   - Landmark: Tharsis Rise (`tharsis-rise`)
   - Topics: First & Second Conditionals ("If we conserve power, we will reach...", "If the rover detected water, it would signal..."), persuasive rhetoric, and evidence backing.

3. **Zuhrah (Venus) - Matematik**:
   - Slug: `8-5-matematik-peratus-nisbah`
   - Landmark: Lada Terra (`lada-terra`)
   - Topics: Peratusan diskaun/keuntungan, nisbah dan kadaran (1:3, 2:5) dalam pengurusan bekalan stesen angkasa.

4. **Utarid (Mercury) - Moral**:
   - Slug: `9-5-moral-keadilan-keberanian`
   - Landmark: Raditladi Basin (`raditladi-basin`)
   - Topics: Keadilan dalam pengagihan tugas komuniti, keberanian mempertahankan kebenaran, dan ketelusan integriti.

5. **Musytari (Jupiter) - Sains**:
   - Slug: `10-5-sains-tenaga-sistem-suria`
   - Landmark: Polar Cyclone Ring (`polar-cyclone-ring`)
   - Topics: Bentuk tenaga (kinetik, keupayaan, suria), sumber tenaga boleh baharu, dan putaran serta peredaran planet dalam Sistem Suria.

6. **Zuhal (Saturn) - Sejarah**:
   - Slug: `11-5-sejarah-tokoh-terbilang-kedaulatan`
   - Landmark: Dragon Storm Expanse (`dragon-storm-expanse`)
   - Topics: Tokoh Terbilang Kesultanan Melayu Melaka (Parameswara, Bendahara Tun Perak, Laksamana Hang Tuah) dan sistem pembesar empat lipatan.

7. **Uranus - RBT**:
   - Slug: `12-5-rbt-reka-bentuk-elektrik-akuaponik`
   - Landmark: Epsilon Ring Shard (`epsilon-ring-shard`)
   - Topics: Litar elektrik bergambar, komponen suis/mentol/motor, dan sistem kitaran akuaponik (simbiosis ikan dan tumbuhan hidroponik).

8. **Neptun - PSV**:
   - Slug: `13-5-psv-catan-mobail`
   - Landmark: South Polar Vortex (`south-polar-vortex`)
   - Topics: Teknik catan cat air (basah atas basah, basah atas kering) dan arca mobail imbangan kinetik angkasa.

## Registry Scaling
- Update `src/lib/kids/levels.ts` with level 5 for Worlds 6–13 (scaling registered levels from 51 to 59).
- Update `src/lib/kids/level-content.ts` with lazy imports for all 8 lessons in `en` and `ms`.
- Update `src/lib/kids/section-titles.ts` with 7-stage section titles for all 8 lessons in both locales.
