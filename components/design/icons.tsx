import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Arrow(props: Props) {
  return (
    <svg viewBox="0 0 16 16" strokeWidth={1.5} {...line} aria-hidden {...props}>
      <path d="M2.5 8h11M9.2 3.7 13.5 8l-4.3 4.3" />
    </svg>
  );
}

export function Chevron(props: Props) {
  return (
    <svg viewBox="0 0 10 10" strokeWidth={1.4} {...line} aria-hidden {...props}>
      <path d="M2 3.6 5 6.6l3-3" />
    </svg>
  );
}

export function Play(props: Props) {
  return (
    <svg viewBox="0 0 16 16" strokeWidth={1.6} {...line} aria-hidden {...props}>
      <path d="M5 3.4v9.2L12.4 8z" />
    </svg>
  );
}

export function ChipIcon(props: Props) {
  const pins = [7, 9.5, 12, 14.5, 17];
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.1} {...line} aria-hidden {...props}>
      <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="3" />
      {pins.map((p) => (
        <path key={p} d={`M${p} 2v1.4M${p} 20.6V22M2 ${p}h1.4M20.6 ${p}H22`} />
      ))}
      <rect x="8.4" y="8.4" width="7.2" height="7.2" rx="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ShieldIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.2} {...line} aria-hidden {...props}>
      <path d="M12 2.2c2.6 1.7 5.3 2.5 8.3 2.6v8.1c0 4.3-3.5 7-8.3 8.9-4.8-1.9-8.3-4.6-8.3-8.9V4.8c3-.1 5.7-.9 8.3-2.6Z" />
      <path d="M12 4.7c1.9 1.1 3.9 1.7 6.1 1.9v6.3c0 3-2.4 5-6.1 6.5-3.7-1.5-6.1-3.5-6.1-6.5V6.6c2.2-.2 4.2-.8 6.1-1.9Z" opacity=".45" />
      <path d="m9 12.2 2.1 2 3.9-4.2" />
    </svg>
  );
}

/** The outline of Algeria, simplified from Natural Earth (public domain). */
export function AlgeriaIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.3} {...line} aria-hidden {...props}>
      <path d="M18.7 2.2L18.4 4.6L17.7 5.6L19.2 7.5L19.9 10.7L20 13.5L19.5 14L20.3 15.7L21.6 16L22 16.9L16.1 21.3L13.6 21.8L13.4 20.9L12.1 20.4L11.5 19.5L2 12.7L2 11.2L6.9 8.7L6.8 7.9L9.2 7.5L8.3 4.2L11.6 2.6Z" />
    </svg>
  );
}

export function BarsIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.3} {...line} aria-hidden {...props}>
      <rect x="2.6" y="14.6" width="3.6" height="6.4" rx="1.7" />
      <rect x="7.7" y="11" width="3.6" height="10" rx="1.7" />
      <rect x="12.8" y="7.4" width="3.6" height="13.6" rx="1.7" />
      <rect x="17.9" y="3" width="3.6" height="18" rx="1.7" />
    </svg>
  );
}

const glyphs = {
  linkedin:
    "M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 18.7H5.2V9.7H8v9ZM6.6 8.4a1.6 1.6 0 1 1 0-3.3 1.6 1.6 0 0 1 0 3.3Zm12.2 10.3H16v-4.4c0-1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3v4.5H10v-9h2.7v1.2c.4-.7 1.3-1.5 2.7-1.5 2.8 0 3.4 1.9 3.4 4.3v5Z",
  github:
    "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 2.9.9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z",
  youtube:
    "M19 3.5H5A3 3 0 0 0 2 6.5v11a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-11a3 3 0 0 0-3-3ZM10 15.3V8.7l5.7 3.3-5.7 3.3Z",
  x: "M17.9 2.8h3.1l-6.8 7.8 8 10.6h-6.3l-4.9-6.4-5.6 6.4H2.3l7.3-8.3L1.9 2.8h6.4l4.4 5.9 5.2-5.9Zm-1.1 16.6h1.7L7.3 4.5H5.4l11.4 14.9Z",
} as const;

export type SocialName = keyof typeof glyphs;

export function SocialIcon({ name, ...props }: Props & { name: SocialName }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d={glyphs[name]} />
    </svg>
  );
}
