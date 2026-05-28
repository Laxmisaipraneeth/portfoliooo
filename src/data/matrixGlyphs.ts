/**
 * Source mantras whose Devanagari characters seed the Matrix rain.
 * The rain draws individual grapheme clusters drawn at random from this pool,
 * so consonant + matra combinations stay visually intact.
 */
export const matrixMantras: string[] = [
  "यद् भावं तद् भवति",
  "यथा दृष्टिः तथा सृष्टिः",
  "आत्मदीपो भव",
  "अप्रमत्तो भव",
  "चरैवेति",
  "सा विद्या या विमुक्तये",
  "योगः कर्मसु कौशलम्",
  "समत्वं योग उच्यते",
  "तत्त्वमसि",
  "अहं ब्रह्मास्मि",
];

function buildPool(): string[] {
  const text = matrixMantras.join(" ");
  let units: string[];
  const SegmenterCtor = (Intl as unknown as { Segmenter?: unknown }).Segmenter;
  if (typeof SegmenterCtor === "function") {
    const seg = new (SegmenterCtor as new (
      locale: string,
      opts: { granularity: string }
    ) => { segment: (s: string) => Iterable<{ segment: string }> })("hi", {
      granularity: "grapheme",
    });
    units = Array.from(seg.segment(text), (s) => s.segment);
  } else {
    // Fallback: split by code point (matras render detached but still legible)
    units = Array.from(text);
  }
  const cleaned = units
    .map((u) => u.trim())
    .filter((u) => u.length > 0 && u !== "।" && u !== "॥");
  return Array.from(new Set(cleaned));
}

/** Unique Devanagari grapheme clusters used by the rain. */
export const matrixGlyphs: string[] = buildPool();
