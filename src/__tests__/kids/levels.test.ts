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
  it("retrieves levels by slug accurately", () => {
    const level61 = getLevelBySlug("6-1-bm-kucing-peromfu");
    expect(level61).toBeDefined();
    expect(level61?.world).toBe(6);
    expect(level61?.levelNumber).toBe(1);

    const level62 = getLevelBySlug("6-2-tatabahasa-kata-adjektif");
    expect(level62).toBeDefined();
    expect(level62?.world).toBe(6);
    expect(level62?.levelNumber).toBe(2);
    expect(level62?.concepts).toContain("kata-adjektif");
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

  it("routes adjacent levels under Option A (6.1 proceeds directly to 6.2)", () => {
    const adj61 = getAdjacentLevels("6-1-bm-kucing-peromfu");
    expect(adj61.next?.slug).toBe("6-2-tatabahasa-kata-adjektif");

    const adj62 = getAdjacentLevels("6-2-tatabahasa-kata-adjektif");
    expect(adj62.prev?.slug).toBe("6-1-bm-kucing-peromfu");
    expect(adj62.next?.slug).toBe("7-1-english-colorful-toys");
  });

  it("retrieves world by number", () => {
    const world6 = getWorldByNumber(6);
    expect(world6).toBeDefined();
    expect(world6?.slug).toBe("bulan-bm");
    expect(world6?.levels.map((l) => l.slug)).toContain("6-2-tatabahasa-kata-adjektif");
  });

  it("calculates level indices accurately", () => {
    const idx61 = getLevelIndex("6-1-bm-kucing-peromfu");
    const idx62 = getLevelIndex("6-2-tatabahasa-kata-adjektif");
    expect(idx62).toBe(idx61 + 1);
  });
});
