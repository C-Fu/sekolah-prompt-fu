import { describe, it, expect } from "vitest";
import {
  parseLessonOrigin,
  resolveOriginRoute,
  buildLessonUrl,
  attachOriginToRoute,
  DEFAULT_LESSON_ORIGIN,
} from "@/lib/kids/lesson-origin";

describe("Lesson Origin Helper Contract (CLAR-03)", () => {
  it("parses valid map and planets values strictly", () => {
    expect(parseLessonOrigin("map")).toBe("map");
    expect(parseLessonOrigin("MAP")).toBe("map");
    expect(parseLessonOrigin("planets")).toBe("planets");
    expect(parseLessonOrigin("PLANETS")).toBe("planets");
  });

  it("deterministically falls back to map for empty, unknown, or hostile URL inputs", () => {
    expect(parseLessonOrigin(null)).toBe(DEFAULT_LESSON_ORIGIN);
    expect(parseLessonOrigin(undefined)).toBe(DEFAULT_LESSON_ORIGIN);
    expect(parseLessonOrigin("")).toBe(DEFAULT_LESSON_ORIGIN);
    expect(parseLessonOrigin("random-string")).toBe("map");
    expect(parseLessonOrigin("https://evil.com")).toBe("map");
    expect(parseLessonOrigin("/evil-path")).toBe("map");
    expect(parseLessonOrigin("javascript:alert(1)")).toBe("map");
  });

  it("resolves exact internal routes for allowlisted origins", () => {
    expect(resolveOriginRoute("map")).toBe("/map");
    expect(resolveOriginRoute("planets")).toBe("/planets");
    expect(resolveOriginRoute("invalid")).toBe("/map");
    expect(resolveOriginRoute(null)).toBe("/map");
  });

  it("builds lesson URLs preserving pathname and setting validated origin", () => {
    expect(buildLessonUrl("1-1-meet-peromfu", "map")).toBe("/level/1-1-meet-peromfu?origin=map");
    expect(buildLessonUrl("6-1-bm-kucing-peromfu", "planets")).toBe("/level/6-1-bm-kucing-peromfu?origin=planets");
    // Invalid falls back to map
    expect(buildLessonUrl("1-2-first-words", "attacker" as any)).toBe("/level/1-2-first-words?origin=map");
  });

  it("attaches origin to existing mission routes without breaking existing query parameters", () => {
    expect(attachOriginToRoute("/level/6-1-bm-kucing-peromfu", "planets")).toBe(
      "/level/6-1-bm-kucing-peromfu?origin=planets"
    );
    expect(attachOriginToRoute("/level/6-1-bm-kucing-peromfu?feature=1", "planets")).toBe(
      "/level/6-1-bm-kucing-peromfu?feature=1&origin=planets"
    );
  });

  it("attaches world parameter when origin is planets and formats safe return routes (D-03, T-33-03)", () => {
    // resolveOriginRoute with world parameter
    expect(resolveOriginRoute("planets", "moon-bm")).toBe("/planets?world=moon-bm");
    expect(resolveOriginRoute("planets", "mars-english")).toBe("/planets?world=mars-english");
    // World is ignored when origin is map
    expect(resolveOriginRoute("map", "moon-bm")).toBe("/map");
    // Malicious or special characters in world parameter are properly encoded
    expect(resolveOriginRoute("planets", "test world / payload?x=1")).toBe(
      `/planets?world=${encodeURIComponent("test world / payload?x=1")}`
    );

    // buildLessonUrl with world parameter
    expect(buildLessonUrl("6-2-tatabahasa-kata-adjektif", "planets", "moon-bm")).toBe(
      "/level/6-2-tatabahasa-kata-adjektif?origin=planets&world=moon-bm"
    );
    expect(buildLessonUrl("1-1-meet-peromfu", "map", "moon-bm")).toBe(
      "/level/1-1-meet-peromfu?origin=map"
    );

    // attachOriginToRoute with world parameter
    expect(attachOriginToRoute("/level/6-2-tatabahasa-kata-adjektif", "planets", "moon-bm")).toBe(
      "/level/6-2-tatabahasa-kata-adjektif?origin=planets&world=moon-bm"
    );
    expect(
      attachOriginToRoute("/level/6-2-tatabahasa-kata-adjektif?mode=test", "planets", "moon-bm")
    ).toBe("/level/6-2-tatabahasa-kata-adjektif?mode=test&origin=planets&world=moon-bm");
  });
});
