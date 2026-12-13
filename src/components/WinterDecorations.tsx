import React from "react";

/**
 * Minimalist hanging fairy lights garland rendered right below the fixed Navbar.
 * Uses warm champagne, muted bronze, soft pine, muted cranberry, and frost bulbs
 * so it feels soothing and blends naturally with Spot My Business's palette.
 */
const GARLAND_SEGMENTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

const BULB_PALETTE = [
  { color: "#E7D3B0", glow: "rgba(231, 211, 176, 0.55)", delayClass: "" },
  { color: "#65A882", glow: "rgba(101, 168, 130, 0.45)", delayClass: "winter-bulb-delay-1" },
  { color: "#D47272", glow: "rgba(212, 114, 114, 0.45)", delayClass: "winter-bulb-delay-2" },
  { color: "#EAF3FC", glow: "rgba(234, 243, 252, 0.5)", delayClass: "winter-bulb-delay-3" },
];

export function HolidayLightsGarland() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-full left-0 right-0 flex overflow-hidden select-none"
    >
      {GARLAND_SEGMENTS.map((seg) => (
        <svg
          key={seg}
          width="180"
          height="22"
          viewBox="0 0 180 22"
          fill="none"
          className="shrink-0"
        >
          {/* Delicate scalloped wire */}
          <path
            d="M0 1 Q 22.5 14, 45 2 Q 67.5 15, 90 2 Q 112.5 14, 135 2 Q 157.5 15, 180 1"
            stroke="var(--winter-wire-stroke)"
            strokeWidth="1"
            fill="none"
          />

          {[22.5, 67.5, 112.5, 157.5].map((cx, idx) => {
            const bulb = BULB_PALETTE[(seg + idx) % BULB_PALETTE.length];
            const cy = idx % 2 === 0 ? 11.2 : 12.2;
            return (
              <g key={cx} className={`winter-bulb ${bulb.delayClass}`}>
                {/* Tiny socket */}
                <rect
                  x={cx - 1.2}
                  y={cy - 4.4}
                  width="2.4"
                  height="2.4"
                  rx="0.6"
                  fill="var(--color-bronze)"
                  opacity="0.7"
                />
                {/* Soft ambient glow halo */}
                <circle cx={cx} cy={cy} r="5.5" fill={bulb.glow} opacity="0.35" />
                {/* Bulb */}
                <ellipse cx={cx} cy={cy} rx="2.1" ry="2.8" fill={bulb.color} />
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}

/**
 * Organic settled snow drift cap that rests cleanly along the top edge
 * of writing blocks, pill badges, banners, and glass containers.
 */
export function SnowCap({
  className = "",
  variant = "pill",
}: {
  className?: string;
  variant?: "pill" | "banner" | "card";
}) {
  if (variant === "banner") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-visible ${className}`}
        style={{ filter: "var(--winter-snow-shadow)" }}
      >
        <svg
          viewBox="0 0 1200 18"
          preserveAspectRatio="none"
          fill="none"
          className="block h-full w-full"
        >
          <path
            d="M0 0 H1200 V5 C1130 11, 1065 3, 990 8 C915 13, 855 4, 770 9 C685 14, 610 4, 520 8 C435 12, 370 3, 285 9 C205 14, 130 4, 60 8 C28 10, 12 6, 0 5 Z"
            fill="var(--winter-snow-fill)"
          />
          <path
            d="M0 5 C12 6, 28 10, 60 8 C130 4, 205 14, 285 9 C370 3, 435 12, 520 8 C610 4, 685 14, 770 9 C855 4, 915 13, 990 8 C1065 3, 1130 11, 1200 5"
            stroke="var(--winter-snow-shade)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-visible ${className}`}
        style={{ filter: "var(--winter-snow-shadow)" }}
      >
        <svg
          viewBox="0 0 320 16"
          preserveAspectRatio="none"
          fill="none"
          className="block h-full w-full"
        >
          <path
            d="M6 12 C28 3, 56 4, 84 8 C114 12, 138 2, 174 6 C210 10, 240 2, 274 7 C294 10, 306 11, 314 12 C308 13, 294 14, 274 12 C240 8, 210 15, 174 11 C138 8, 114 15, 84 12 C56 9, 28 11, 6 12 Z"
            fill="var(--winter-snow-fill)"
          />
          <path
            d="M6 12 C28 3, 56 4, 84 8 C114 12, 138 2, 174 6 C210 10, 240 2, 274 7 C294 10, 306 11, 314 12"
            stroke="var(--winter-snow-shade)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // "pill" variant — soft pillowy snow mound sitting naturally atop a badge, heading, or frame
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
      style={{ filter: "var(--winter-snow-shadow)" }}
    >
      <svg
        viewBox="0 0 220 16"
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full"
      >
        <path
          d="M4 13 C18 4, 42 3, 66 8 C86 12, 108 2, 136 6 C162 10, 184 3, 204 8 C210 10, 214 12, 216 13 C206 14, 190 12, 168 12 C142 12, 122 14, 96 12 C68 10, 42 13, 18 13 Z"
          fill="var(--winter-snow-fill)"
        />
        <path
          d="M4 13 C18 4, 42 3, 66 8 C86 12, 108 2, 136 6 C162 10, 184 3, 204 8 C210 10, 214 12, 216 13"
          stroke="var(--winter-snow-shade)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="34" cy="4.5" r="1.2" fill="var(--winter-snow-fill)" opacity="0.85" />
        <circle cx="152" cy="3.5" r="1.1" fill="var(--winter-snow-fill)" opacity="0.8" />
      </svg>
    </div>
  );
}

/**
 * Minimalist snow-dusted Christmas pine tree icon / cluster for banners & footer horizon.
 */
export function MinimalPineTree({
  size = 24,
  withStar = false,
  className = "",
}: {
  size?: number;
  withStar?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 24 30"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Top star */}
      {withStar && (
        <path
          d="M12 1.2 L12.7 3.1 L14.7 3.1 L13.1 4.2 L13.7 6.1 L12 4.9 L10.3 6.1 L10.9 4.2 L9.3 3.1 L11.3 3.1 Z"
          fill="#E7D3B0"
        />
      )}
      {/* Layered minimalist evergreen triangles */}
      <path d="M12 5.5 L17.5 13 H6.5 Z" fill="var(--winter-pine-fill)" />
      <path d="M12 10.5 L19.5 19.5 H4.5 Z" fill="var(--winter-pine-deep)" />
      <path d="M12 16 L21 25.5 H3 Z" fill="var(--winter-pine-fill)" />
      {/* Subtle snow dusting on branch tips */}
      <path
        d="M12 5.5 L14.4 9 C13.2 8.5, 11.4 9.5, 9.6 9 Z"
        fill="var(--winter-snow-fill)"
        opacity="0.92"
      />
      <path
        d="M8 15.2 C9.5 14.5, 11 15.5, 12.2 14.8 C13.5 15.6, 15 14.6, 16.2 15.2"
        stroke="var(--winter-snow-fill)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.78"
      />
      {/* Warm ornament dots */}
      <circle cx="11" cy="17.5" r="0.9" fill="#E7D3B0" opacity="0.9" />
      <circle cx="14.2" cy="21.5" r="0.9" fill="#D47272" opacity="0.85" />
      <circle cx="9.2" cy="22.8" r="0.85" fill="#EAF3FC" opacity="0.85" />
      {/* Trunk */}
      <rect x="10.7" y="25.5" width="2.6" height="3.2" rx="0.5" fill="var(--color-bronze)" opacity="0.85" />
    </svg>
  );
}

export function MinimalSnowflakeIcon({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <line x1="8" y1="1.5" x2="8" y2="14.5" />
        <line x1="2.4" y1="4.75" x2="13.6" y2="11.25" />
        <line x1="13.6" y1="4.75" x2="2.4" y2="11.25" />
      </g>
    </svg>
  );
}
