import { Fragment } from "react";

const EMAIL = /([\w.+-]+@[\w-]+\.[\w.]+[a-z])/i;

/** Paragraph text with any email address turned into a mailto link (text unchanged). */
export function LegalBody({ text }: { text: string }) {
  const parts = text.split(EMAIL);
  return (
    <p>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a key={i} href={`mailto:${part}`}>
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </p>
  );
}
