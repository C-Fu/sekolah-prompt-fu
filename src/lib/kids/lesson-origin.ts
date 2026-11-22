/**
 * Lesson Origin Tracking Contract
 *
 * Enforces a closed allowlist of hub origins:
 * - "map" -> "/map"
 * - "planets" -> "/planets"
 *
 * Security / Robustness:
 * - Direct or invalid inputs (e.g. unknown values, external URLs, hostile payloads)
 *   always deterministically resolve to "map" and destination "/map".
 * - Never returns a caller-controlled URL.
 * - Static export / SSR friendly.
 */

export type LessonOrigin = "map" | "planets";

export const DEFAULT_LESSON_ORIGIN: LessonOrigin = "map";

export const ORIGIN_ROUTES: Record<LessonOrigin, string> = {
  map: "/map",
  planets: "/planets",
};

/**
 * Parses and validates a raw origin string.
 * Returns "map" or "planets". Any unrecognized, empty, or URL-shaped value resolves to "map".
 */
export function parseLessonOrigin(raw: string | null | undefined): LessonOrigin {
  if (!raw) return DEFAULT_LESSON_ORIGIN;
  const normalized = raw.trim().toLowerCase();
  if (normalized === "planets") {
    return "planets";
  }
  return "map";
}

/**
 * Resolves the safe internal return route for an origin.
 * When origin is "planets" and a world slug is provided, returns "/planets?world=[slug]".
 */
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

/**
 * Constructs a lesson path with the allowlisted origin query parameter.
 * Preserves the exact /level/{slug} pathname and appends world when origin is planets.
 */
export function buildLessonUrl(
  slug: string,
  origin: LessonOrigin = "map",
  world?: string | null | undefined
): string {
  const safeOrigin = parseLessonOrigin(origin);
  let url = `/level/${slug}?origin=${safeOrigin}`;
  if (safeOrigin === "planets" && world && typeof world === "string") {
    const sanitizedWorld = world.trim();
    if (sanitizedWorld) {
      url += `&world=${encodeURIComponent(sanitizedWorld)}`;
    }
  }
  return url;
}

/**
 * Appends origin query param to an already existing lesson route.
 * When origin is planets and world is provided, also appends &world=[slug].
 */
export function attachOriginToRoute(
  route: string,
  origin: LessonOrigin = "map",
  world?: string | null | undefined
): string {
  const safeOrigin = parseLessonOrigin(origin);
  const separator = route.includes("?") ? "&" : "?";
  let result = `${route}${separator}origin=${safeOrigin}`;
  if (safeOrigin === "planets" && world && typeof world === "string") {
    const sanitizedWorld = world.trim();
    if (sanitizedWorld) {
      result += `&world=${encodeURIComponent(sanitizedWorld)}`;
    }
  }
  return result;
}
