import type { SVGProps } from "react";
import type { SocialLink } from "../data";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Vikash monogram: a soft geometric V with a lime tip. */
export function LogoMark({ size = 24, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path d="M5.5 7.5 13 24.2c.9 2 3.6 2 4.5 0" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M26.5 7.5 20.6 20.6" stroke="#d4f53c" strokeWidth="4.2" strokeLinecap="round" />
    </svg>
  );
}

export function WordPressIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#21759B"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.99 10c0-1.3.28-2.54.78-3.66l4.29 11.75A9 9 0 0 1 3.01 12Zm8.99 8.99c-.88 0-1.73-.13-2.54-.37l2.7-7.84 2.77 7.58.06.13a8.96 8.96 0 0 1-2.99.5Zm1.24-13.2c.54-.03 1.03-.09 1.03-.09.48-.06.43-.77-.06-.74 0 0-1.46.11-2.4.11-.88 0-2.37-.11-2.37-.11-.49-.03-.54.71-.06.74 0 0 .46.06.94.09l1.4 3.83-1.96 5.89L6.5 7.79c.54-.03 1.03-.09 1.03-.09.48-.06.43-.77-.06-.74 0 0-1.46.11-2.4.11l-.58-.01A8.98 8.98 0 0 1 18.07 5.4h-.11c-.88 0-1.51.77-1.51 1.6 0 .74.43 1.37.88 2.11.34.6.74 1.37.74 2.48 0 .77-.3 1.66-.68 2.9l-.9 3-3.25-9.7Zm3.29 12.01 2.74-7.93c.51-1.28.68-2.3.68-3.21 0-.33-.02-.64-.06-.92a8.99 8.99 0 0 1-3.36 12.06Z"
      />
    </svg>
  );
}

function GithubGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1.6a10.4 10.4 0 0 0-3.3 20.27c.52.1.71-.22.71-.5v-1.76c-2.9.63-3.5-1.4-3.5-1.4-.48-1.2-1.16-1.53-1.16-1.53-.95-.65.07-.63.07-.63 1.05.07 1.6 1.08 1.6 1.08.93 1.6 2.44 1.14 3.04.87.09-.68.36-1.14.66-1.4-2.31-.27-4.74-1.16-4.74-5.14 0-1.14.4-2.07 1.08-2.8-.1-.27-.47-1.33.1-2.76 0 0 .88-.28 2.86 1.07a9.9 9.9 0 0 1 5.2 0c1.98-1.35 2.86-1.07 2.86-1.07.57 1.43.21 2.49.1 2.76.67.73 1.07 1.66 1.07 2.8 0 3.99-2.43 4.87-4.75 5.13.37.32.7.95.7 1.92v2.85c0 .28.19.6.72.5A10.4 10.4 0 0 0 12 1.6Z" />
    </svg>
  );
}

function LinkedinGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h3.96V21H3V9.75Zm6.46 0h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.06V21h-3.96v-5.06c0-1.2-.02-2.76-1.68-2.76-1.69 0-1.95 1.32-1.95 2.67V21H9.46V9.75Z" />
    </svg>
  );
}

function WhatsappGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2.1 22l5.16-1.35A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.06.8.82-2.98-.2-.31a8.22 8.22 0 1 1 6.93 3.82Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.74 6.74 0 0 1-3.37-2.95c-.25-.44.25-.41.72-1.36.08-.16.04-.31-.02-.43l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04c0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.2 3.7 1.56.68 2.17.74 2.95.62.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}

function XGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
    </svg>
  );
}

function MailGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const SOCIAL_GLYPHS = {
  github: GithubGlyph,
  linkedin: LinkedinGlyph,
  whatsapp: WhatsappGlyph,
  x: XGlyph,
  mail: MailGlyph,
} as const;

export function SocialIcon({ icon, size = 16 }: { icon: SocialLink["icon"]; size?: number }) {
  const Glyph = SOCIAL_GLYPHS[icon];
  return <Glyph width={size} height={size} />;
}
