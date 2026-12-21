import React from "react";

/**
 * Articulated SVG schoolboy carrying a school bag.
 * Separate joint-anchored groups let GSAP drive realistic running/walking
 * strides and natural idle weight-shifts without robotic snapping.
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
        {/* Back leg */}
        <g data-story="boy-leg-back" style={{ transformOrigin: "26px 64px" }}>
          <path
            d="M26 64 L22 81 L18 92"
            stroke="#1e293b"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* shoe */}
          <path
            d="M14 91.5 Q20 89 24.5 92.5 Q23 95 14 95 Z"
            fill="#1c1917"
          />
          <rect x="14" y="93.2" width="10" height="1.8" rx="0.9" fill="#e7e5e4" />
        </g>

        {/* Back arm */}
        <g data-story="boy-arm-back" style={{ transformOrigin: "29px 44px" }}>
          <path
            d="M29 44 L36 56 L42 58"
            stroke="#f4d9b8"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* sleeve */}
          <path d="M29 44 L33 50" stroke="#ffffff" strokeWidth="6.4" strokeLinecap="round" />
        </g>

        {/* School backpack */}
        <g data-story="boy-bag" style={{ transformOrigin: "22px 46px" }}>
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
          {/* bottle pocket */}
          <rect x="6" y="50" width="4" height="9" rx="1.5" fill="#0ea5e9" />
          {/* strap across shoulder */}
          <path d="M21 39 Q26 42 25 56" fill="none" stroke="#450a0a" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Front leg */}
        <g data-story="boy-leg-front" style={{ transformOrigin: "29px 64px" }}>
          <path
            d="M29 64 L34 80 L38 92"
            stroke="#334155"
            strokeWidth="7.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* shoe */}
          <path
            d="M34 91.5 Q42 89 46 92.5 Q44.5 95 34 95 Z"
            fill="#1c1917"
          />
          <rect x="34" y="93.2" width="11" height="1.8" rx="0.9" fill="#f5f5f4" />
        </g>

        {/* Shorts / trouser hip */}
        <path
          d="M20 58 Q28 56 36 58 L35 67 Q28 69 21 67 Z"
          fill="#1e293b"
        />
        {/* Belt with gold buckle */}
        <rect x="20" y="57.5" width="16" height="2.4" fill="#450a0a" />
        <rect x="27" y="57" width="3.5" height="3.2" rx="0.6" fill="#f59e0b" />

        {/* Crisp white school shirt + maroon tie */}
        <path
          d="M21 39 Q28 36 35 39 L36 58 Q28 60 20 58 Z"
          fill="#fffdf9"
          stroke="#d6d3d1"
          strokeWidth="0.9"
        />
        {/* collar */}
        <path d="M24 38 L28 43 L32 38" fill="#ffffff" stroke="#d6d3d1" strokeWidth="0.8" />
        {/* maroon tie */}
        <path d="M27.2 42 L28.8 42 L29.6 52 L28 54.5 L26.4 52 Z" fill="#7f1d1d" />
        {/* badge dot */}
        <circle cx="32.2" cy="44.5" r="1.4" fill="#d97706" />

        {/* Head */}
        <g data-story="boy-head" style={{ transformOrigin: "28px 36px" }}>
          {/* neck */}
          <rect x="25.8" y="32" width="4.5" height="7" rx="2" fill="#eab68c" />
          {/* face */}
          <ellipse cx="29" cy="24" rx="10.2" ry="11.2" fill="#f4cfa8" />
          {/* rosy cheek */}
          <ellipse cx="33.5" cy="27" rx="2.4" ry="1.4" fill="#fca5a5" opacity="0.45" />
          {/* ear */}
          <circle cx="19.5" cy="25" r="2.6" fill="#eab68c" />
          {/* hair */}
          <path
            d="M18.6 23 C18 13, 25 9.5, 34 11.5 C38 12.5, 40.2 16, 39.2 19.5 C35 16.5, 29 17.2, 23 19.5 C21 20.5, 19.8 22, 18.6 23 Z"
            fill="#1c1917"
          />
          {/* eye & smile */}
          <circle cx="33" cy="23.2" r="1.35" fill="#1c1917" />
          <path
            d="M31.5 28.5 Q34 30.5 36.2 28.4"
            fill="none"
            stroke="#7f1d1d"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </g>

        {/* Front arm swinging naturally */}
        <g data-story="boy-arm-front" style={{ transformOrigin: "24px 44px" }}>
          <path
            d="M24 44 L17 55 L22 61"
            stroke="#f4cfa8"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M24 44 L20.5 50" stroke="#fffdf9" strokeWidth="6.6" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}
