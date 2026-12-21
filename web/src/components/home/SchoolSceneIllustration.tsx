"use client";

import React from "react";

/**
 * Animated illustrated S.N. Public School campus scene with a gentle school bus
 * cruising right in front of the building. Pure SVG + GPU translate3d (zero lag).
 */
export function SchoolSceneIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b from-[#dbeafe] via-[#eff6ff] to-[#fef3c7] ${className}`}
      role="img"
      aria-label="Illustrated S.N. Public School campus with moving yellow school bus"
    >
      <svg
        viewBox="0 0 600 375"
        className="block h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cfe3fc" />
            <stop offset="65%" stopColor="#eef6ff" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
          <linearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="100%" stopColor="#f3ede2" />
          </linearGradient>
          <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
          <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#44403c" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>
        </defs>

        {/* Sky & Warm Rising Sun */}
        <rect x="0" y="0" width="600" height="375" fill="url(#skyGrad)" />
        <circle cx="492" cy="76" r="46" fill="#fef08a" opacity="0.45" />
        <circle cx="492" cy="76" r="30" fill="url(#sunGrad)" />

        {/* Gently drifting clouds */}
        <g className="animate-scene-cloud" opacity="0.92">
          <path
            d="M78 82h66a14 14 0 0 0 0-28 20 20 0 0 0-37-7 15 15 0 0 0-29 35Z"
            fill="#ffffff"
          />
        </g>
        <g
          className="animate-scene-cloud"
          style={{ animationDelay: "-4s" }}
          opacity="0.82"
        >
          <path
            d="M322 66h54a11 11 0 0 0 0-22 16 16 0 0 0-30-6 12 12 0 0 0-24 28Z"
            fill="#ffffff"
          />
        </g>

        {/* Distant rolling hills / campus backdrop */}
        <path
          d="M0 262 Q130 226 270 256 T600 242 V288 H0 Z"
          fill="#bbf7d0"
        />

        {/* Back campus trees */}
        <g>
          <rect x="64" y="216" width="8" height="44" rx="2" fill="#78350f" />
          <circle cx="68" cy="204" r="24" fill="#15803d" />
          <circle cx="54" cy="212" r="16" fill="#16a34a" />
          <circle cx="82" cy="212" r="15" fill="#22c55e" />

          <rect x="526" y="212" width="8" height="48" rx="2" fill="#78350f" />
          <circle cx="530" cy="198" r="25" fill="#15803d" />
          <circle cx="514" cy="208" r="17" fill="#16a34a" />
          <circle cx="544" cy="208" r="16" fill="#22c55e" />
        </g>

        {/* Main S.N. Public School Building */}
        {/* Left & Right Wings */}
        <rect
          x="104"
          y="156"
          width="392"
          height="104"
          rx="3"
          fill="url(#wallGrad)"
          stroke="#d6d3d1"
          strokeWidth="1.2"
        />
        {/* Maroon roofline fascia */}
        <rect x="98" y="148" width="404" height="10" rx="2" fill="#7f1d1d" />
        <rect x="104" y="158" width="392" height="3" fill="#d97706" />

        {/* Central Portico Block */}
        <rect
          x="220"
          y="112"
          width="160"
          height="148"
          rx="2"
          fill="#ffffff"
          stroke="#d6d3d1"
          strokeWidth="1.2"
        />
        {/* Triangular pediment */}
        <path
          d="M210 114 L300 72 L390 114 Z"
          fill="#7f1d1d"
          stroke="#450a0a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M228 110 L300 78 L372 110 Z"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="1.5"
        />
        {/* Clock medallion on pediment */}
        <circle cx="300" cy="99" r="9" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
        <path d="M300 99 V94 M300 99 L304 100" stroke="#7f1d1d" strokeWidth="1.5" strokeLinecap="round" />

        {/* School signboard */}
        <rect x="228" y="120" width="144" height="22" rx="4" fill="#7f1d1d" />
        <rect
          x="230"
          y="122"
          width="140"
          height="18"
          rx="3"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="0.9"
        />
        <text
          x="300"
          y="134.5"
          textAnchor="middle"
          fill="#fef3c7"
          fontSize="10.2"
          fontWeight="800"
          letterSpacing="0.8"
          fontFamily="system-ui, sans-serif"
        >
          S.N. PUBLIC SCHOOL
        </text>

        {/* Indian Flag on tall flagpole */}
        <rect x="444" y="68" width="2.8" height="82" fill="#44403c" />
        <circle cx="445.4" cy="67" r="2.6" fill="#d97706" />
        <g
          className="animate-scene-flag"
          style={{ transformBox: "fill-box" }}
        >
          <rect x="446.8" y="70" width="34" height="7" fill="#f97316" />
          <rect x="446.8" y="77" width="34" height="7" fill="#ffffff" />
          <rect x="446.8" y="84" width="34" height="7" fill="#16a34a" />
          <circle cx="463.8" cy="80.5" r="2.4" fill="none" stroke="#1e3a8a" strokeWidth="0.9" />
        </g>

        {/* Wing Windows — upper row */}
        {[122, 154, 186, 394, 426, 458].map((wx) => (
          <g key={`u-${wx}`}>
            <rect
              x={wx}
              y="174"
              width="20"
              height="26"
              rx="2"
              fill="#bae6fd"
              stroke="#7f1d1d"
              strokeWidth="1.2"
            />
            <line x1={wx + 10} y1="174" x2={wx + 10} y2="200" stroke="#7f1d1d" strokeWidth="0.9" />
            <line x1={wx} y1="187" x2={wx + 20} y2="187" stroke="#7f1d1d" strokeWidth="0.9" />
          </g>
        ))}

        {/* Wing Windows — lower row */}
        {[122, 154, 186, 394, 426, 458].map((wx) => (
          <g key={`l-${wx}`}>
            <rect
              x={wx}
              y="214"
              width="20"
              height="28"
              rx="2"
              fill="#e0f2fe"
              stroke="#7f1d1d"
              strokeWidth="1.2"
            />
            <line x1={wx + 10} y1="214" x2={wx + 10} y2="242" stroke="#7f1d1d" strokeWidth="0.9" />
          </g>
        ))}

        {/* Center Columns & Arched Main Entrance */}
        {[236, 256, 336, 356].map((cx) => (
          <rect key={cx} x={cx} y="150" width="8" height="110" fill="#e7e5e4" />
        ))}
        <path
          d="M276 260 V214 A24 24 0 0 1 324 214 V260 Z"
          fill="#450a0a"
        />
        <path
          d="M282 260 V216 A18 18 0 0 1 318 216 V260 Z"
          fill="#78350f"
        />
        <line x1="300" y1="198" x2="300" y2="260" stroke="#fbbf24" strokeWidth="1" />
        {/* Upper center windows */}
        {[246, 290, 334].map((cx) => (
          <rect
            key={`cu-${cx}`}
            x={cx}
            y="156"
            width="20"
            height="24"
            rx="10"
            fill="#bae6fd"
            stroke="#7f1d1d"
            strokeWidth="1.1"
          />
        ))}
        {/* Entry steps */}
        <rect x="256" y="256" width="88" height="6" fill="#d6d3d1" />
        <rect x="248" y="262" width="104" height="5" fill="#a8a29e" />

        {/* Campus Lawn */}
        <rect x="0" y="260" width="600" height="40" fill="url(#grassGrad)" />
        {/* Small front pathway leading to road */}
        <polygon points="274,267 326,267 346,300 254,300" fill="#e7e5e4" />

        {/* Small ornamental bushes */}
        <g>
          <ellipse cx="144" cy="264" rx="22" ry="9" fill="#15803d" />
          <ellipse cx="206" cy="266" rx="16" ry="7" fill="#16a34a" />
          <ellipse cx="394" cy="266" rx="16" ry="7" fill="#16a34a" />
          <ellipse cx="456" cy="264" rx="22" ry="9" fill="#15803d" />
        </g>

        {/* Paved Road Directly in Front of the School */}
        <rect x="0" y="300" width="600" height="6" fill="#d6d3d1" />
        <rect x="0" y="306" width="600" height="56" fill="url(#roadGrad)" />
        {/* Dashed lane markings */}
        <line
          x1="0"
          y1="334"
          x2="600"
          y2="334"
          stroke="#fde68a"
          strokeWidth="2.5"
          strokeDasharray="22 18"
          opacity="0.85"
        />
        {/* Bottom curb */}
        <rect x="0" y="362" width="600" height="13" fill="#15803d" />

        {/* Animated School Bus cruising in front of the school */}
        <g className="animate-scene-bus" transform="translate(0, 290)">
          {/* shadow */}
          <ellipse cx="52" cy="46" rx="44" ry="4" fill="rgba(0,0,0,0.28)" />
          {/* bus body */}
          <rect
            x="4"
            y="8"
            width="92"
            height="32"
            rx="6"
            fill="#f59e0b"
            stroke="#b45309"
            strokeWidth="1.5"
          />
          {/* roof cap */}
          <rect x="10" y="5" width="76" height="4" rx="2" fill="#fbbf24" />
          {/* maroon belt stripe */}
          <rect x="4" y="27" width="92" height="4.5" fill="#7f1d1d" />
          {/* windows */}
          <rect x="78" y="13" width="14" height="11" rx="2" fill="#e0f2fe" stroke="#b45309" strokeWidth="1" />
          <rect x="60" y="13" width="13" height="10" rx="1.8" fill="#e0f2fe" />
          <rect x="43" y="13" width="13" height="10" rx="1.8" fill="#e0f2fe" />
          <rect x="26" y="13" width="13" height="10" rx="1.8" fill="#e0f2fe" />
          <rect x="10" y="13" width="12" height="10" rx="1.8" fill="#e0f2fe" />
          {/* bus label */}
          <text
            x="48"
            y="37"
            textAnchor="middle"
            fill="#450a0a"
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="system-ui, sans-serif"
          >
            SNPS BUS
          </text>
          {/* headlight & bumper */}
          <circle cx="96" cy="33" r="2.6" fill="#fef3c7" stroke="#b45309" strokeWidth="0.9" />
          <rect x="92" y="36" width="8" height="3.2" rx="1.4" fill="#1c1917" />
          {/* wheels */}
          <circle cx="24" cy="41" r="6.8" fill="#1c1917" />
          <circle cx="24" cy="41" r="3" fill="#e5e7eb" />
          <circle cx="76" cy="41" r="6.8" fill="#1c1917" />
          <circle cx="76" cy="41" r="3" fill="#e5e7eb" />
        </g>
      </svg>

      {/* subtle bottom label */}
      <div className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[10.5px] font-bold text-[#7f1d1d] shadow-sm ring-1 ring-stone-200/80">
        Mirzapur Campus • Est. 1998
      </div>
    </div>
  );
}
