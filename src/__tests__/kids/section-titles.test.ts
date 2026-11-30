import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import {
  ALL_LESSON_SECTION_TITLES,
  getSectionTitle,
  getAllSectionTitles,
} from "@/lib/kids/section-titles";

const ALL_67_LESSON_SLUGS = [
  // World 1
  "1-1-meet-peromfu",
  "1-2-first-words",
  "1-3-being-clear",
  // World 2
  "2-1-missing-details",
  "2-2-who-and-what",
  "2-3-when-and-where",
  "2-4-detail-detective",
  // World 3
  "3-1-setting-the-scene",
  "3-2-show-dont-tell",
  "3-3-format-finder",
  "3-4-context-champion",
  // World 4
  "4-1-pretend-time",
  "4-2-story-starters",
  "4-3-character-creator",
  "4-4-world-builder",
  // World 5
  "5-1-perfect-prompt",
  "5-2-fix-it-up",
  "5-3-prompt-remix",
  "5-4-graduation-day",
  // Worlds 6-9 (Planetary Missions - Year 1, 2, 3)
  "6-1-bm-kucing-peromfu",
  "6-2-tatabahasa-kata-adjektif",
  "6-3-tatabahasa-imbuhan-cerita",
  "7-1-english-colorful-toys",
  "7-2-creative-writing-routines",
  "7-3-creative-writing-past-events",
  "8-1-matematik-tambah-bintang",
  "8-2-matematik-darab-bahagi",
  "8-3-matematik-darab-bajet",
  "9-1-moral-sahabat-prihatin",
  "9-2-moral-keharmonian-keluarga",
  "9-3-moral-kerjasama-komuniti",
  // Worlds 10-13 (Outer Planet Missions - Year 1, 2, 3)
  "10-1-sains-benda-hidup",
  "10-2-sains-deria-tumbesaran",
  "10-3-sains-haiwan-gigi-tumbuhan",
  "11-1-sejarah-garis-masa",
  "11-2-sejarah-sekolah-komuniti",
  "11-3-sejarah-kawasan-pemimpin",
  "12-1-rbt-bentuk-asas",
  "12-2-rbt-alatan-cantuman",
  "12-3-rbt-algoritma-litar-elektrik",
  "13-1-psv-warna-imaginasi",
  "13-2-psv-warna-sekunder-jalinan",
  "13-3-psv-media-campuran-corak",
  "6-4-bm-ayat-majmuk-peribahasa",
  "7-4-english-past-continuous-adverbs",
  "8-4-matematik-pecahan-perpuluhan",
  "9-4-moral-tanggungjawab-komuniti",
  "10-4-sains-sifat-bahan-fotosintesis",
  "11-4-sejarah-prasejarah-kerajaan-awal",
  "12-4-rbt-pengaturcaraan-asas-scratch",
  "13-4-psv-kolaj-cetakan",
  "6-5-bm-penulisan-karangan-wacana",
  "7-5-english-conditionals-persuasion",
  "8-5-matematik-peratus-nisbah",
  "9-5-moral-keadilan-keberanian",
  "10-5-sains-tenaga-sistem-suria",
  "11-5-sejarah-tokoh-terbilang-kedaulatan",
  "12-5-rbt-reka-bentuk-elektrik-akuaponik",
  "13-5-psv-catan-mobail",
  "6-6-bm-bahasa-kiasan-tatabahasa",
  "7-6-english-idiomatic-critical-analysis",
  "8-6-matematik-koordinat-kebolehjadian",
  "9-6-moral-integriti-global",
  "10-6-sains-mikroorganisma-daya-geseran",
  "11-6-sejarah-pembentukan-malaysia",
  "12-6-rbt-robotik-mikropengawal",
  "13-6-psv-arca-stabil-seni-digital",
];

function countMdxSections(locale: "en" | "ms", slug: string): number {
  const filePath = path.join(process.cwd(), "src", "content", "kids", locale, `${slug}.mdx`);
  const content = fs.readFileSync(filePath, "utf8");
  const matches = content.match(/<Section\b/g);
  return matches ? matches.length : 0;
}

describe("Complete Lesson Section Titles Registry (Plan 14-08, 28-02, 33-01 & 38-01)", () => {
  it("covers all 67 registered lesson slugs across Earth and Planetary missions", () => {
    expect(ALL_67_LESSON_SLUGS).toHaveLength(67);
    for (const slug of ALL_67_LESSON_SLUGS) {
      expect(ALL_LESSON_SECTION_TITLES[slug]).toBeDefined();
    }
  });

  it("matches MDX section count exactly for both EN and MS in all 67 lessons", () => {
    for (const slug of ALL_67_LESSON_SLUGS) {
      const enMdxCount = countMdxSections("en", slug);
      const msMdxCount = countMdxSections("ms", slug);

      expect(enMdxCount).toBeGreaterThan(0);
      expect(msMdxCount).toBe(enMdxCount);

      const enTitles = getAllSectionTitles("en", slug);
      const msTitles = getAllSectionTitles("ms", slug);

      expect(enTitles).toBeDefined();
      expect(msTitles).toBeDefined();

      expect(enTitles?.length).toBe(enMdxCount);
      expect(msTitles?.length).toBe(msMdxCount);

      // Verify each title is non-empty, non-trivial, and matches getSectionTitle
      enTitles?.forEach((t, idx) => {
        expect(t.trim().length).toBeGreaterThan(2);
        expect(getSectionTitle("en", slug, idx)).toBe(t);
      });

      msTitles?.forEach((t, idx) => {
        expect(t.trim().length).toBeGreaterThan(2);
        expect(getSectionTitle("ms", slug, idx)).toBe(t);
      });
    }
  });

  it("returns undefined for unknown locale, unknown slug, or out-of-bounds index without cross-locale fallback", () => {
    // Unknown locale
    expect(getSectionTitle("fr", "4-1-pretend-time", 0)).toBeUndefined();
    expect(getAllSectionTitles("de", "5-1-perfect-prompt")).toBeUndefined();

    // Unknown slug
    expect(getSectionTitle("en", "unknown-slug-123", 0)).toBeUndefined();
    expect(getAllSectionTitles("ms", "unknown-slug-123")).toBeUndefined();

    // Out of bounds index
    expect(getSectionTitle("en", "6-1-bm-kucing-peromfu", -1)).toBeUndefined();
    expect(getSectionTitle("en", "6-1-bm-kucing-peromfu", 999)).toBeUndefined();
    expect(getSectionTitle("ms", "9-1-moral-sahabat-prihatin", 100)).toBeUndefined();
  });
});
