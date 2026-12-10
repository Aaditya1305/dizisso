export const NAME_LIMIT = 22;
export const CLUE_LIMIT = 120;

const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("pt-BR", { granularity: "grapheme" })
    : undefined;

export function limitDisplayText(value: string, limit: number): string {
  if (value.length <= limit) return value;
  let result = "";
  const parts = segmenter ? segmenter.segment(value) : value;
  for (const part of parts) {
    const text = typeof part === "string" ? part : part.segment;
    if (result.length + text.length > limit) break;
    result += text;
  }
  return result;
}

export function cleanDisplayText(value: string, limit: number): string {
  const text = value
    .replace(/\s/gu, " ")
    .replace(/[\p{Bidi_Control}\p{Cc}\p{Cs}\u200b\u2060]/gu, "")
    .normalize("NFC")
    .trim()
    .replace(/ +/g, " ");
  return limitDisplayText(text, limit).trimEnd();
}
