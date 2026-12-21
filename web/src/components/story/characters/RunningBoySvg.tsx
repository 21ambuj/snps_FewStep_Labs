import React from "react";

/**
 * Articulated SVG schoolboy carrying a school bag.
 * Hip/shoulder pivots are driven by GSAP `svgOrigin` so limbs stay locked
 * inside the torso/shorts sockets throughout the full stride and idle sway.
 */
export function RunningBoyGroup({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g
      data-story="running-boy"
      transform={`translate(${x}, ${y}) scale(${scale})`}
    >
      {/* ground shadow */}
      <ellipse
        data-story="boy-shadow"
        cx="28"
        cy="96"
        rx="18"
        ry="4.2"
        fill="rgba(28,25,23,0.22)"
      />

      {/* inner bounce body */}
      <g data-story="boy-body">
        {/* Back leg — starts high inside shorts so rotation never shows a gap */}
        <g data-story="boy-leg-back">
          <path
            d="M25 58 L23 76 L20 92"
            stroke="#1e293b"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* shoe */}
          <path d="M16 91.5 Q22 89 27 92.5 Q25.5 95 16 95 Z" fill="#1c1917" />
          <rect x="16" y="93.2" width="10.5" height="1.8" rx="0.9" fill="#e7e5e4" />
        </g>

        {/* Back arm */}
        <g data-story="boy-arm-back">
          <path
            d="M29 44 L36 55 L41 58"
            stroke="#f4cfa8"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M29 43 L33 50" stroke="#ffffff" strokeWidth="6.6" strokeLinecap="round" />
        </g>

        {/* School backpack */}
        <g data-story="boy-bag">
          <rect
            x="8"
            y="38"
            width="16"
            height="24"
            rx="5.5"
            fill="#7f1d1d"
            stroke="#450a0a"
            strokeWidth="1.2"
          />
          <rect x="10" y="47" width="10" height="11" rx="3" fill="#991b1b" />
          <line x1="12" y1="51" x2="18" y2="51" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="6" y="50" width="4" height="9" rx="1.5" fill="#0ea5e9" />
          <path d="M21 39 Q26 42 25 56" fill="none" stroke="#450a0a" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Front leg — starts high inside shorts for seamless hip joint */}
        <g data-story="boy-leg-front">
          <path
            d="M30 58 L33 76 L36 92"
            stroke="#334155"
            strokeWidth="8.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M32 91.5 Q40 89 45 92.5 Q43.5 95 32 95 Z" fill="#1c1917" />
          <rect x="32" y="93.2" width="12" height="1.8" rx="0.9" fill="#f5f5f4" />
        </g>

        {/* Shorts / trouser hip cap rendered ON TOP of leg origins to lock joints */}
        <path
          d="M19 57 Q28 55 37 57 L36 68 Q28 70 20 68 Z"
          fill="#1e293b"
        />
        <rect x="19" y="56.5" width="18" height="2.4" fill="#450a0a" />
        <rect x="27" y="56" width="3.5" height="3.2" rx="0.6" fill="#f59e0b" />

        {/* Crisp white school shirt + maroon tie */}
        <path
          d="M20.5 39 Q28 36 35.5 39 L36.5 57.5 Q28 59.5 19.5 57.5 Z"
          fill="#fffdf9"
          stroke="#d6d3d1"
          strokeWidth="0.9"
        />
        <path d="M24 38 L28 43 L32 38" fill="#ffffff" stroke="#d6d3d1" strokeWidth="0.8" />
        <path d="M27.2 42 L28.8 42 L29.6 52 L28 54.5 L26.4 52 Z" fill="#7f1d1d" />
        <circle cx="32.2" cy="44.5" r="1.4" fill="#d97706" />

        {/* Head */}
        <g data-story="boy-head">
          <rect x="25.8" y="31" width="4.5" height="8" rx="2" fill="#eab68c" />
          <ellipse cx="29" cy="24" rx="10.2" ry="11.2" fill="#f4cfa8" />
          <ellipse cx="33.5" cy="27" rx="2.4" ry="1.4" fill="#fca5a5" opacity="0.45" />
          <circle cx="19.5" cy="25" r="2.6" fill="#eab68c" />
          <path
            d="M18.6 23 C18 13, 25 9.5, 34 11.5 C38 12.5, 40.2 16, 39.2 19.5 C35 16.5, 29 17.2, 23 19.5 C21 20.5, 19.8 22, 18.6 23 Z"
            fill="#1c1917"
          />
          <circle cx="33" cy="23.2" r="1.35" fill="#1c1917" />
          <path
            d="M31.5 28.5 Q34 30.5 36.2 28.4"
            fill="none"
            stroke="#7f1d1d"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </g>

        {/* Front arm swinging from shoulder joint */}
        <g data-story="boy-arm-front">
          <path
            d="M24 43 L18 55 L23 60"
            stroke="#f4cfa8"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M24 43 L20.5 50" stroke="#fffdf9" strokeWidth="6.8" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}
