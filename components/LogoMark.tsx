/**
 * LogoMark.tsx — Inline SVG logo components for ATTIMI Wedding Experience.
 * Using inline SVGs avoids external file loading issues (MIME type, basePath, etc.)
 */

interface LogoProps {
  className?: string;
  color?: string;
}

interface LogoColorProps {
  className?: string;
  textColor?: string;
  accentColor?: string;
}

/** Three-arc abstract symbol */
export function AttimiSymbol({ className, color = "#C7B299" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={className}
      fill="none"
      role="img"
      aria-label="ATTIMI"
    >
      <path
        d="M 22,18 Q 30,10 38,18"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 13,30 Q 30,16 47,30"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 22,42 Q 30,34 38,42"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Geometric A-monogram inside a circle */
export function AttimiMonogram({ className, color = "#C7B299" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      role="img"
      aria-label="ATTIMI"
    >
      <circle cx="40" cy="40" r="34" stroke={color} strokeWidth="1" />
      <line
        x1="40" y1="11" x2="14" y2="67"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"
      />
      <line
        x1="40" y1="11" x2="66" y2="67"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"
      />
      <line
        x1="22" y1="49" x2="34" y2="49"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"
      />
      <line
        x1="46" y1="49" x2="58" y2="49"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"
      />
    </svg>
  );
}

/** Full horizontal logo — symbol + ATTIMI + WEDDING EXPERIENCE */
export function AttimiLogoHorizontal({
  className,
  textColor = "#F8E9D8",
  accentColor = "#C7B299",
}: LogoColorProps) {
  return (
    <svg
      viewBox="0 0 300 72"
      className={className}
      fill="none"
      role="img"
      aria-label="ATTIMI Wedding Experience"
    >
      {/* Three-arc symbol */}
      <g transform="translate(0,6)">
        <path
          d="M 16,22 Q 22,14 28,22"
          stroke={accentColor} strokeWidth="1.4" strokeLinecap="round"
        />
        <path
          d="M 9,33 Q 22,21 35,33"
          stroke={accentColor} strokeWidth="1.8" strokeLinecap="round"
        />
        <path
          d="M 16,44 Q 22,37 28,44"
          stroke={accentColor} strokeWidth="1.4" strokeLinecap="round"
        />
      </g>

      {/* Thin vertical divider */}
      <line
        x1="50" y1="16" x2="50" y2="56"
        stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.35"
      />

      {/* ATTIMI */}
      <text
        x="62" y="44"
        style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          fontWeight: 300,
          fontSize: "26px",
          fill: textColor,
          letterSpacing: "8px",
        }}
      >
        ATTIMI
      </text>

      {/* WEDDING EXPERIENCE */}
      <text
        x="63" y="59"
        style={{
          fontFamily: "var(--font-inter), Inter, 'Helvetica Neue', Arial, sans-serif",
          fontWeight: 300,
          fontSize: "7px",
          fill: accentColor,
          letterSpacing: "4.5px",
        }}
      >
        WEDDING EXPERIENCE
      </text>
    </svg>
  );
}

/** Compact navbar variant — symbol + ATTIMI only */
export function AttimiLogoNavbar({
  className,
  textColor = "#F8E9D8",
  accentColor = "#C7B299",
}: LogoColorProps) {
  return (
    <svg
      viewBox="0 0 200 44"
      className={className}
      fill="none"
      role="img"
      aria-label="ATTIMI"
    >
      {/* Three-arc symbol */}
      <g transform="translate(0,2)">
        <path
          d="M 11,14 Q 16,8 21,14"
          stroke={accentColor} strokeWidth="1.2" strokeLinecap="round"
        />
        <path
          d="M 5,22 Q 16,13 27,22"
          stroke={accentColor} strokeWidth="1.6" strokeLinecap="round"
        />
        <path
          d="M 11,30 Q 16,24 21,30"
          stroke={accentColor} strokeWidth="1.2" strokeLinecap="round"
        />
      </g>

      {/* Thin vertical divider */}
      <line
        x1="36" y1="8" x2="36" y2="36"
        stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.35"
      />

      {/* ATTIMI */}
      <text
        x="44" y="29"
        style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          fontWeight: 300,
          fontSize: "18px",
          fill: textColor,
          letterSpacing: "6px",
        }}
      >
        ATTIMI
      </text>
    </svg>
  );
}
