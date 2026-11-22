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
  it("scales total level count to exactly 35 levels", () => {
    expect(getTotalLevels()).toBe(35);
    const all = getAllLevels();
    expect(all).toHaveLength(35);
    const slugs = all.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(35);
  });

  it("retrieves levels by slug accurately across all newly added Year 2 lessons", () => {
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

  it("enforces that Worlds 6 through 13 each contain exactly 2 levels (levelNumber 1 and 2)", () => {
    for (let w = 6; w <= 13; w++) {
      const world = getWorldByNumber(w);
      expect(world).toBeDefined();
      expect(world?.levels).toHaveLength(2);
      expect(world?.levels[0].levelNumber).toBe(1);
      expect(world?.levels[1].levelNumber).toBe(2);
    }
  });

  it("traverses adjacent levels under Option A sequential progression", () => {
    const expectedSequence = [
      "6-1-bm-kucing-peromfu",
      "6-2-tatabahasa-kata-adjektif",
      "7-1-english-colorful-toys",
      "7-2-creative-writing-routines",
      "8-1-matematik-tambah-bintang",
      "8-2-matematik-darab-bahagi",
      "9-1-moral-sahabat-prihatin",
      "9-2-moral-keharmonian-keluarga",
      "10-1-sains-benda-hidup",
      "10-2-sains-deria-tumbesaran",
      "11-1-sejarah-garis-masa",
      "11-2-sejarah-sekolah-komuniti",
      "12-1-rbt-bentuk-asas",
      "12-2-rbt-alatan-cantuman",
      "13-1-psv-warna-imaginasi",
      "13-2-psv-warna-sekunder-jalinan",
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
    const lastLevel = getAdjacentLevels("13-2-psv-warna-sekunder-jalinan");
    expect(lastLevel.next).toBeUndefined();
  });

  it("calculates level indices sequentially matching total catalog", () => {
    const all = getAllLevels();
    all.forEach((lvl, idx) => {
      expect(getLevelIndex(lvl.slug)).toBe(idx);
    });
  });
});
