import { useId } from "react";

/**
 * Brand-colored placeholder artwork. Each variant is a self-contained SVG so
 * sections look finished before real photography is ready.
 */
export type ArtworkVariant =
  | "orbs"
  | "rings"
  | "grid"
  | "waves"
  | "pin"
  | "mesh"
  | "blocks"
  | "arc"
  | "dots"
  | "browser";

type Props = {
  variant: ArtworkVariant;
  className?: string;
  /** Darker background treatment */
  tone?: "light" | "dark" | "orange";
  label?: string;
};

const O = "#ff957a";
const K = "#1e1d1d";

const tones = {
  light: { bg: "#f3ebe7", fg: K, soft: "#ffd9ce" },
  dark: { bg: "#2a2828", fg: "#ffffff", soft: "#3a3636" },
  orange: { bg: O, fg: K, soft: "#ffb8a6" },
};

export function Artwork({ variant, className = "", tone = "light", label }: Props) {
  const t = tones[tone];
  const id = `art${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="0 0 600 600"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <radialGradient id={`${id}-g1`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="45%" stopColor={O} />
          <stop offset="100%" stopColor="#d9644a" />
        </radialGradient>
        <radialGradient id={`${id}-g2`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#6b6464" />
          <stop offset="60%" stopColor={K} />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <linearGradient id={`${id}-l1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={O} />
          <stop offset="100%" stopColor={t.soft} />
        </linearGradient>
        <pattern id={`${id}-p`} width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="2" fill={t.fg} opacity="0.18" />
        </pattern>
      </defs>
      <rect width="600" height="600" fill={t.bg} />
      {render(variant, id, t)}
    </svg>
  );
}

function render(variant: ArtworkVariant, id: string, t: (typeof tones)["light"]) {
  switch (variant) {
    case "orbs":
      return (
        <>
          <circle cx="330" cy="300" r="150" fill={`url(#${id}-g1)`} />
          <circle cx="190" cy="190" r="70" fill={`url(#${id}-g2)`} />
          <circle cx="450" cy="440" r="55" fill={`url(#${id}-g2)`} />
          <circle cx="170" cy="430" r="28" fill={`url(#${id}-g1)`} />
          <line x1="190" y1="190" x2="330" y2="300" stroke={t.fg} strokeWidth="6" opacity="0.6" />
          <line x1="450" y1="440" x2="330" y2="300" stroke={t.fg} strokeWidth="6" opacity="0.6" />
          <line x1="170" y1="430" x2="330" y2="300" stroke={t.fg} strokeWidth="6" opacity="0.6" />
        </>
      );
    case "rings":
      return (
        <g fill="none" stroke={O} strokeWidth="2">
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx="300" cy="300" rx={60 + i * 20} ry={30 + i * 12} transform={`rotate(${i * 8} 300 300)`} opacity={1 - i * 0.06} />
          ))}
          <circle cx="300" cy="300" r="46" fill={`url(#${id}-g1)`} stroke="none" />
        </g>
      );
    case "grid":
      return (
        <>
          <rect width="600" height="600" fill={`url(#${id}-p)`} />
          <rect x="120" y="140" width="220" height="220" rx="36" fill={`url(#${id}-g2)`} />
          <rect x="260" y="250" width="220" height="220" rx="110" fill={`url(#${id}-g1)`} />
        </>
      );
    case "waves":
      return (
        <g fill="none" strokeWidth="18" strokeLinecap="round">
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              d={`M-40 ${150 + i * 50} C 120 ${70 + i * 50}, 240 ${250 + i * 50}, 340 ${160 + i * 50} S 560 ${80 + i * 50}, 660 ${180 + i * 50}`}
              stroke={i % 2 ? t.fg : O}
              opacity={i % 2 ? 0.85 : 1}
            />
          ))}
        </g>
      );
    case "pin":
      return (
        <>
          <circle cx="300" cy="470" rx="0" r="0" />
          <ellipse cx="300" cy="480" rx="120" ry="24" fill={t.fg} opacity="0.12" />
          <path d="M300 110c-88 0-160 68-160 154 0 112 160 216 160 216s160-104 160-216c0-86-72-154-160-154Z" fill={`url(#${id}-g1)`} />
          <circle cx="300" cy="262" r="62" fill={t.bg} />
          <circle cx="300" cy="262" r="30" fill={`url(#${id}-g2)`} />
        </>
      );
    case "mesh":
      return (
        <>
          <circle cx="160" cy="160" r="240" fill={O} opacity="0.85" />
          <circle cx="480" cy="460" r="260" fill={t.soft} opacity="0.9" />
          <circle cx="470" cy="140" r="140" fill={t.fg} opacity="0.85" />
          <rect width="600" height="600" fill={`url(#${id}-p)`} />
        </>
      );
    case "blocks":
      return (
        <>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const k = r * 3 + c;
              const fill = k % 4 === 0 ? `url(#${id}-g1)` : k % 3 === 0 ? `url(#${id}-g2)` : t.soft;
              return <rect key={k} x={90 + c * 145} y={90 + r * 145} width="130" height="130" rx={k % 2 ? 65 : 26} fill={fill} />;
            }),
          )}
        </>
      );
    case "arc":
      return (
        <>
          <path d="M60 600 A240 240 0 0 1 540 600Z" fill={`url(#${id}-g1)`} />
          <path d="M150 600 A150 150 0 0 1 450 600Z" fill={t.bg} />
          <circle cx="300" cy="200" r="70" fill={`url(#${id}-g2)`} />
        </>
      );
    case "dots":
      return (
        <g>
          {Array.from({ length: 10 }, (_, r) =>
            Array.from({ length: 10 }, (_, c) => {
              const d = Math.hypot(r - 4.5, c - 4.5);
              return <circle key={`${r}-${c}`} cx={57 + c * 54} cy={57 + r * 54} r={Math.max(3, 22 - d * 3.6)} fill={d < 3 ? O : t.fg} opacity={d < 3 ? 1 : 0.5} />;
            }),
          )}
        </g>
      );
    case "browser":
      return (
        <>
          <rect x="70" y="110" width="460" height="380" rx="24" fill={tones.dark.bg} />
          <circle cx="104" cy="142" r="8" fill={O} />
          <circle cx="130" cy="142" r="8" fill="#ffffff" opacity="0.4" />
          <circle cx="156" cy="142" r="8" fill="#ffffff" opacity="0.4" />
          <rect x="100" y="190" width="220" height="26" rx="13" fill="#ffffff" />
          <rect x="100" y="230" width="160" height="26" rx="13" fill={O} />
          <rect x="100" y="290" width="120" height="12" rx="6" fill="#ffffff" opacity="0.4" />
          <rect x="100" y="312" width="150" height="12" rx="6" fill="#ffffff" opacity="0.4" />
          <rect x="100" y="360" width="110" height="36" rx="18" fill={O} />
          <circle cx="420" cy="290" r="80" fill={`url(#${id}-g1)`} />
        </>
      );
  }
}
