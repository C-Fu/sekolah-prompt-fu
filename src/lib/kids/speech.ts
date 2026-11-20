import React from "react";

/**
 * Web Speech Synthesis engine tailored for kids in Sekolah Prompt-Fu.
 *
 * Implements:
 * - Strict Malay voice discovery (ms-MY, ms) refusing id-ID or en fallback per D-01.
 * - Kid-friendly acoustic tuning (pitch: 1.15, rate: 0.88) per D-02, D-03.
 * - Utterance retention in activeUtterances Set to prevent Chromium GC cuts per D-07.
 * - Text length safety guard (< 500 chars) per T-30-01.
 * - Cancel functionality clearing activeUtterances per D-07.
 * - Safe plain text extraction from React/MDX children per T-30-04.
 */

export const DEFAULT_KIDS_PITCH = 1.15;
export const DEFAULT_KIDS_RATE = 0.88;
export const MAX_TEXT_LENGTH = 500;

export interface VoiceResolution {
  voice: SpeechSynthesisVoice | null;
  isVisualOnly: boolean;
}

export interface SpeechOptions {
  pitch?: number;
  rate?: number;
  volume?: number;
  voice?: SpeechSynthesisVoice | null;
  locale?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: unknown) => void;
}

/**
 * Recursively extracts plain text from React nodes, stripping emoji characters,
 * markdown syntax, and extraneous whitespace for clean speech synthesis (T-30-04).
 */
export function extractTextContent(node: React.ReactNode): string {
  function traverse(child: React.ReactNode): string {
    if (child == null || typeof child === "boolean") {
      return "";
    }
    if (typeof child === "string" || typeof child === "number") {
      return String(child);
    }
    if (Array.isArray(child)) {
      return child.map(traverse).join(" ");
    }
    if (React.isValidElement(child)) {
      const props = child.props as { children?: React.ReactNode };
      return props.children ? traverse(props.children) : "";
    }
    return "";
  }

  const raw = traverse(node);
  return raw
    // Strip emojis (pictographic symbols & variation selectors)
    .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "")
    // Strip markdown formatting characters: * _ # ` ~
    .replace(/[*_#`~]/g, "")
    // Normalize whitespace
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Retains active SpeechSynthesisUtterance instances in memory to prevent
 * Chromium from prematurely garbage-collecting them mid-playback (D-07).
 */
export const activeUtterances = new Set<SpeechSynthesisUtterance>();

/**
 * Returns true if Web Speech Synthesis is supported in the current environment.
 * Safe for SSR and Next.js static export.
 */
export function isSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.speechSynthesis !== "undefined"
  );
}

/**
 * Asynchronously discovers available voices.
 * If voices are already populated, returns them immediately.
 * Otherwise, listens for the `voiceschanged` event with a 500ms safety timeout fallback.
 */
export function getAvailableVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!isSpeechSupported()) {
    return Promise.resolve([]);
  }

  return new Promise((resolve) => {
    const currentVoices = window.speechSynthesis.getVoices();
    if (currentVoices && currentVoices.length > 0) {
      resolve(currentVoices);
      return;
    }

    let settled = false;
    let timer: NodeJS.Timeout | null = null;

    const handler = () => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      window.speechSynthesis.removeEventListener("voiceschanged", handler);
      resolve(window.speechSynthesis.getVoices() || []);
    };

    window.speechSynthesis.addEventListener("voiceschanged", handler);

    timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener("voiceschanged", handler);
      resolve(window.speechSynthesis.getVoices() || []);
    }, 500);
  });
}

/**
 * Resolves the appropriate voice for a given locale according to pedagogical rules.
 *
 * - Bahasa Melayu (`locale.startsWith("ms")`): strictly matches `ms-MY`, `ms-*`, or `ms`.
 *   Refuses Indonesian (`id-ID`) or English (`en`) fallbacks per D-01.
 *   Returns `{ voice: null, isVisualOnly: true }` if no authentic Malay voice exists.
 * - English (`locale.startsWith("en")`): prioritizes `en-US` and `en-GB`, then any English voice per D-02.
 *   Returns `{ voice: null, isVisualOnly: true }` if no English voice is found.
 */
export function resolveVoice(
  voices: SpeechSynthesisVoice[],
  locale: string = "ms"
): VoiceResolution {
  const normLocale = (locale || "").toLowerCase().replace("_", "-");

  if (normLocale.startsWith("ms")) {
    const malayVoice = voices.find((v) => {
      const lang = (v.lang || "").toLowerCase().replace("_", "-");
      return lang === "ms-my" || lang.startsWith("ms-") || lang === "ms";
    });

    if (malayVoice) {
      return { voice: malayVoice, isVisualOnly: false };
    }

    // STRICT ms-MY RULE per D-01: refuse id-ID or en fallback, enable visual highlight mode
    return { voice: null, isVisualOnly: true };
  }

  if (normLocale.startsWith("en")) {
    const enUsOrGb = voices.find((v) => {
      const lang = (v.lang || "").toLowerCase().replace("_", "-");
      return lang === "en-us" || lang === "en-gb";
    });

    if (enUsOrGb) {
      return { voice: enUsOrGb, isVisualOnly: false };
    }

    const anyEn = voices.find((v) => {
      const lang = (v.lang || "").toLowerCase().replace("_", "-");
      return lang === "en" || lang.startsWith("en-");
    });

    if (anyEn) {
      return { voice: anyEn, isVisualOnly: false };
    }

    return { voice: null, isVisualOnly: true };
  }

  // Generic fallback for other supported locales (if any)
  const matched = voices.find((v) => {
    const lang = (v.lang || "").toLowerCase().replace("_", "-");
    return lang === normLocale || lang.startsWith(`${normLocale}-`);
  });

  return {
    voice: matched || null,
    isVisualOnly: !matched,
  };
}

/**
 * Cancels any ongoing speech synthesis and clears all retained utterance references.
 */
export function cancelSpeech(): void {
  if (!isSpeechSupported()) return;
  activeUtterances.clear();
  window.speechSynthesis.cancel();
}

/**
 * Synthesizes spoken audio using Web Speech API with kid-friendly tuning and GC protection.
 * Cancels any existing speech prior to playback to prevent audio overlap.
 */
export function speakText(
  text: string,
  options?: SpeechOptions
): { utterance?: SpeechSynthesisUtterance; isVisualOnly: boolean } {
  if (!isSpeechSupported()) {
    return { isVisualOnly: true };
  }

  // Cancel any active speech to enforce strict single-audio rule
  cancelSpeech();

  // Enforce text length guard per T-30-01 (< 500 characters)
  const sanitizedText = (text || "").slice(0, MAX_TEXT_LENGTH).trim();
  if (!sanitizedText) {
    return { isVisualOnly: false };
  }

  // Voice resolution if not explicitly passed
  let resolvedVoice = options?.voice ?? null;
  if (!resolvedVoice && options?.locale) {
    const voices = window.speechSynthesis.getVoices() || [];
    const resolution = resolveVoice(voices, options.locale);
    if (resolution.isVisualOnly || !resolution.voice) {
      return { isVisualOnly: true };
    }
    resolvedVoice = resolution.voice;
  }

  const utterance = new SpeechSynthesisUtterance(sanitizedText);
  utterance.pitch = options?.pitch ?? DEFAULT_KIDS_PITCH;
  utterance.rate = options?.rate ?? DEFAULT_KIDS_RATE;
  if (typeof options?.volume === "number") {
    utterance.volume = options.volume;
  }
  if (resolvedVoice) {
    utterance.voice = resolvedVoice;
  }

  // Add to activeUtterances Set to prevent Chromium garbage collection (D-07)
  activeUtterances.add(utterance);

  const cleanUp = () => {
    activeUtterances.delete(utterance);
  };

  utterance.addEventListener("start", () => {
    options?.onStart?.();
  });

  utterance.addEventListener("end", () => {
    cleanUp();
    options?.onEnd?.();
  });

  utterance.addEventListener("error", (e) => {
    cleanUp();
    options?.onError?.(e);
  });

  window.speechSynthesis.speak(utterance);

  return { utterance, isVisualOnly: false };
}
