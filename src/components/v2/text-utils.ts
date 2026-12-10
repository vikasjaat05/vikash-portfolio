const NBSP = " ";

/** Heading content given as one line or as explicit lines (each line gets its own reveal mask). */
export type HeadingLines = string | readonly string[];

export function toLines(title: HeadingLines): string[] {
  return typeof title === "string" ? [title] : [...title];
}

/**
 * Joins the last two words with a non-breaking space so a heading line never ends with one
 * word alone (design rule 8). Lines of one or two words, and tails longer than MAX_TAIL
 * characters, are left alone so they can still wrap on narrow phones. `text-wrap: balance`
 * does the rest. The joined pair cannot wrap: a heading in a narrow column needs a size that
 * fits it (SectionHeading size="compact").
 */
const MAX_TAIL = 24;

export function keepTail(line: string): string {
  const words = line.trim().split(/\s+/);
  if (words.length < 3) return line;
  if (words.slice(-2).join(" ").length > MAX_TAIL) return line;
  return `${words.slice(0, -1).join(" ")}${NBSP}${words[words.length - 1]}`;
}

/** toLines + keepTail on every line. */
export function headingLines(title: HeadingLines): string[] {
  return toLines(title).map(keepTail);
}
