import { describe, it, expect } from "vitest";
import {
  getAllLevels,
  getEarthLevels,
  getLevelBySlug,
  getWorldByNumber,
  getAdjacentLevels,
  getLevelIndex,
  getTotalLevels,
} from "@/lib/kids/levels";

describe("Levels Registry & Progression (Option A: Subject Mastery)", () => {
  it("scales total level count to exactly 67 levels", () => {
    expect(getTotalLevels()).toBe(67);
    const all = getAllLevels();
    expect(all).toHaveLength(67);
    const slugs = all.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(67);
  });

  it("retrieves levels by slug accurately across all newly added Year 2, 3, 4, 5, and 6 lessons", () => {
    const year2Slugs = [
      "6-2-tatabahasa-kata-adjektif",
      "7-2-creative-writing-routines",
      "8-2-matematik-darab-bahagi",
      "9-2-moral-keharmonian-keluarga",
      "10-2-sains-deria-tumbesaran",
      "11-2-sejarah-sekolah-komuniti",
      "12-2-rbt-alatan-cantuman",
      "13-2-psv-warna-sekunder-jalinan",
    ];

    for (let i = 0; i < year2Slugs.length; i++) {
      const slug = year2Slugs[i];
      const worldNum = i + 6;
      const level = getLevelBySlug(slug);
      expect(level).toBeDefined();
      expect(level?.world).toBe(worldNum);
      expect(level?.levelNumber).toBe(2);
      expect(level?.concepts.length).toBeGreaterThan(0);
    }

    const year3Slugs = [
      "6-3-tatabahasa-imbuhan-cerita",
      "7-3-creative-writing-past-events",
      "8-3-matematik-darab-bajet",
      "9-3-moral-kerjasama-komuniti",
      "10-3-sains-haiwan-gigi-tumbuhan",
      "11-3-sejarah-kawasan-pemimpin",
      "12-3-rbt-algoritma-litar-elektrik",
      "13-3-psv-media-campuran-corak",
    ];

    for (let i = 0; i < year3Slugs.length; i++) {
      const slug = year3Slugs[i];
      const worldNum = i + 6;
      const level = getLevelBySlug(slug);
      expect(level).toBeDefined();
      expect(level?.world).toBe(worldNum);
      expect(level?.levelNumber).toBe(3);
      expect(level?.concepts.length).toBeGreaterThan(0);
    }

    const year4Slugs = [
      "6-4-bm-ayat-majmuk-peribahasa",
      "7-4-english-past-continuous-adverbs",
      "8-4-matematik-pecahan-perpuluhan",
      "9-4-moral-tanggungjawab-komuniti",
      "10-4-sains-sifat-bahan-fotosintesis",
      "11-4-sejarah-prasejarah-kerajaan-awal",
      "12-4-rbt-pengaturcaraan-asas-scratch",
      "13-4-psv-kolaj-cetakan",
    ];

    for (let i = 0; i < year4Slugs.length; i++) {
      const slug = year4Slugs[i];
      const worldNum = i + 6;
      const level = getLevelBySlug(slug);
      expect(level).toBeDefined();
      expect(level?.world).toBe(worldNum);
      expect(level?.levelNumber).toBe(4);
      expect(level?.concepts.length).toBeGreaterThan(0);
    }

    const year5Slugs = [
      "6-5-bm-penulisan-karangan-wacana",
      "7-5-english-conditionals-persuasion",
      "8-5-matematik-peratus-nisbah",
      "9-5-moral-keadilan-keberanian",
      "10-5-sains-tenaga-sistem-suria",
      "11-5-sejarah-tokoh-terbilang-kedaulatan",
      "12-5-rbt-reka-bentuk-elektrik-akuaponik",
      "13-5-psv-catan-mobail",
    ];

    for (let i = 0; i < year5Slugs.length; i++) {
      const slug = year5Slugs[i];
      const worldNum = i + 6;
      const level = getLevelBySlug(slug);
      expect(level).toBeDefined();
      expect(level?.world).toBe(worldNum);
      expect(level?.levelNumber).toBe(5);
      expect(level?.concepts.length).toBeGreaterThan(0);
    }

    const year6Slugs = [
      "6-6-bm-bahasa-kiasan-tatabahasa",
      "7-6-english-idiomatic-critical-analysis",
      "8-6-matematik-koordinat-kebolehjadian",
      "9-6-moral-integriti-global",
      "10-6-sains-mikroorganisma-daya-geseran",
      "11-6-sejarah-pembentukan-malaysia",
      "12-6-rbt-robotik-mikropengawal",
      "13-6-psv-arca-stabil-seni-digital",
    ];

    for (let i = 0; i < year6Slugs.length; i++) {
      const slug = year6Slugs[i];
      const worldNum = i + 6;
      const level = getLevelBySlug(slug);
      expect(level).toBeDefined();
      expect(level?.world).toBe(worldNum);
      expect(level?.levelNumber).toBe(6);
      expect(level?.concepts.length).toBeGreaterThan(0);
    }
  });

  it("returns undefined for unknown slug", () => {
    expect(getLevelBySlug("unknown-level-xyz")).toBeUndefined();
  });

  it("preserves Earth levels strictly to Worlds 1-5 (19 levels)", () => {
    const earthLevels = getEarthLevels();
    expect(earthLevels).toHaveLength(19);
    for (const lvl of earthLevels) {
      expect(lvl.world).toBeLessThanOrEqual(5);
    }
  });

  it("enforces that Worlds 6 through 13 each contain exactly 6 levels (levelNumber 1 through 6)", () => {
    for (let w = 6; w <= 13; w++) {
      const world = getWorldByNumber(w);
      expect(world).toBeDefined();
      expect(world?.levels).toHaveLength(6);
      for (let num = 1; num <= 6; num++) {
        expect(world?.levels[num - 1].levelNumber).toBe(num);
      }
    }
  });

  it("traverses adjacent levels under Option A sequential progression", () => {
    const expectedSequence = [
      // World 6 (BM)
      "6-1-bm-kucing-peromfu",
      "6-2-tatabahasa-kata-adjektif",
      "6-3-tatabahasa-imbuhan-cerita",
      "6-4-bm-ayat-majmuk-peribahasa",
      "6-5-bm-penulisan-karangan-wacana",
      "6-6-bm-bahasa-kiasan-tatabahasa",
      // World 7 (English)
      "7-1-english-colorful-toys",
      "7-2-creative-writing-routines",
      "7-3-creative-writing-past-events",
      "7-4-english-past-continuous-adverbs",
      "7-5-english-conditionals-persuasion",
      "7-6-english-idiomatic-critical-analysis",
      // World 8 (Matematik)
      "8-1-matematik-tambah-bintang",
      "8-2-matematik-darab-bahagi",
      "8-3-matematik-darab-bajet",
      "8-4-matematik-pecahan-perpuluhan",
      "8-5-matematik-peratus-nisbah",
      "8-6-matematik-koordinat-kebolehjadian",
      // World 9 (Moral)
      "9-1-moral-sahabat-prihatin",
      "9-2-moral-keharmonian-keluarga",
      "9-3-moral-kerjasama-komuniti",
      "9-4-moral-tanggungjawab-komuniti",
      "9-5-moral-keadilan-keberanian",
      "9-6-moral-integriti-global",
      // World 10 (Sains)
      "10-1-sains-benda-hidup",
      "10-2-sains-deria-tumbesaran",
      "10-3-sains-haiwan-gigi-tumbuhan",
      "10-4-sains-sifat-bahan-fotosintesis",
      "10-5-sains-tenaga-sistem-suria",
      "10-6-sains-mikroorganisma-daya-geseran",
      // World 11 (Sejarah)
      "11-1-sejarah-garis-masa",
      "11-2-sejarah-sekolah-komuniti",
      "11-3-sejarah-kawasan-pemimpin",
      "11-4-sejarah-prasejarah-kerajaan-awal",
      "11-5-sejarah-tokoh-terbilang-kedaulatan",
      "11-6-sejarah-pembentukan-malaysia",
      // World 12 (RBT)
      "12-1-rbt-bentuk-asas",
      "12-2-rbt-alatan-cantuman",
      "12-3-rbt-algoritma-litar-elektrik",
      "12-4-rbt-pengaturcaraan-asas-scratch",
      "12-5-rbt-reka-bentuk-elektrik-akuaponik",
      "12-6-rbt-robotik-mikropengawal",
      // World 13 (PSV)
      "13-1-psv-warna-imaginasi",
      "13-2-psv-warna-sekunder-jalinan",
      "13-3-psv-media-campuran-corak",
      "13-4-psv-kolaj-cetakan",
      "13-5-psv-catan-mobail",
      "13-6-psv-arca-stabil-seni-digital",
    ];

    for (let i = 0; i < expectedSequence.length - 1; i++) {
      const currentSlug = expectedSequence[i];
      const nextSlug = expectedSequence[i + 1];

      const currentAdjacent = getAdjacentLevels(currentSlug);
      expect(currentAdjacent.next?.slug).toBe(nextSlug);

      const nextAdjacent = getAdjacentLevels(nextSlug);
      expect(nextAdjacent.prev?.slug).toBe(currentSlug);
    }

    // Last level in application has no next level
    const lastLevel = getAdjacentLevels("13-6-psv-arca-stabil-seni-digital");
    expect(lastLevel.next).toBeUndefined();
  });

  it("calculates level indices sequentially matching total catalog", () => {
    const all = getAllLevels();
    all.forEach((lvl, idx) => {
      expect(getLevelIndex(lvl.slug)).toBe(idx);
    });
  });
});
