import React from "react";

export function StorybookTree({
  x,
  y,
  scale = 1,
  variant = "round",
  alt = false,
}: {
  x: number;
  y: number;
  scale?: number;
  variant?: "round" | "layered";
  alt?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* trunk */}
      <path
        d="M-6 0 L-4 -54 L4 -54 L7 0 Z"
        fill="#6b3e1e"
      />
      <path d="M-1 -30 L-12 -46" stroke="#6b3e1e" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M2 -34 L12 -48" stroke="#6b3e1e" strokeWidth="3" strokeLinecap="round" />

      <g className={alt ? "story-tree-sway-alt" : "story-tree-sway"}>
        {variant === "round" ? (
          <>
            <circle cx="-18" cy="-58" r="22" fill="#15803d" />
            <circle cx="18" cy="-56" r="20" fill="#166534" />
            <circle cx="0" cy="-76" r="28" fill="#16a34a" />
            <circle cx="-10" cy="-84" r="14" fill="#4ade80" opacity="0.45" />
          </>
        ) : (
          <>
            <ellipse cx="0" cy="-56" rx="34" ry="18" fill="#166534" />
            <ellipse cx="0" cy="-76" rx="27" ry="17" fill="#15803d" />
            <ellipse cx="0" cy="-94" rx="18" ry="15" fill="#22c55e" />
            <ellipse cx="-6" cy="-98" rx="8" ry="6" fill="#86efac" opacity="0.5" />
          </>
        )}
      </g>
    </g>
  );
}

export function StorybookCloud({
  x,
  y,
  scale = 1,
  speed = "slow",
  opacity = 0.9,
}: {
  x: number;
  y: number;
  scale?: number;
  speed?: "slow" | "mid";
  opacity?: number;
}) {
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={opacity}
    >
      <g className={speed === "slow" ? "story-cloud-slow" : "story-cloud-mid"}>
        <path
          d="M0 24 H84 A16 16 0 0 0 84 -8 A22 22 0 0 0 44 -16 A18 18 0 0 0 12 -4 A14 14 0 0 0 0 24 Z"
          fill="#ffffff"
        />
      </g>
    </g>
  );
}

export function BirdSvg({
  x = 0,
  y = 0,
  scale = 1,
  className = "",
}: {
  x?: number;
  y?: number;
  scale?: number;
  className?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className={className}>
      <g className="story-wing">
        <path
          d="M-12 2 Q-6 -7 0 0 Q6 -7 12 2"
          fill="none"
          stroke="#44403c"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

export function IndianFlag({ x, y, height = 100 }: { x: number; y: number; height?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-1.6" y={-height} width="3.2" height={height} fill="#44403c" />
      <circle cx="0" cy={-height - 2} r="3.4" fill="#d97706" />
      <g className="story-flag" transform={`translate(1.6, ${-height + 3})`}>
        <rect x="0" y="0" width="44" height="9" fill="#f97316" />
        <rect x="0" y="9" width="44" height="9" fill="#ffffff" />
        <rect x="0" y="18" width="44" height="9" fill="#16a34a" />
        <circle cx="22" cy="13.5" r="3.1" fill="none" stroke="#1e3a8a" strokeWidth="1" />
      </g>
      <rect x="-10" y="-6" width="20" height="6" rx="1.5" fill="#d6d3d1" />
      <rect x="-15" y="-1" width="30" height="4" rx="1" fill="#a8a29e" />
    </g>
  );
}

export function WaitingStudentGirl({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g data-story="student-girl" transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="22" cy="86" rx="14" ry="3.5" fill="rgba(28,25,23,0.2)" />
      {/* legs */}
      <line x1="18" y1="62" x2="17" y2="84" stroke="#f4cfa8" strokeWidth="4.6" strokeLinecap="round" />
      <line x1="26" y1="62" x2="27" y2="84" stroke="#f4cfa8" strokeWidth="4.6" strokeLinecap="round" />
      {/* socks & shoes */}
      <line x1="17" y1="75" x2="17" y2="83" stroke="#ffffff" strokeWidth="4.8" />
      <line x1="27" y1="75" x2="27" y2="83" stroke="#ffffff" strokeWidth="4.8" />
      <ellipse cx="18" cy="84.5" rx="4.6" ry="2.4" fill="#1c1917" />
      <ellipse cx="28" cy="84.5" rx="4.6" ry="2.4" fill="#1c1917" />
      {/* skirt */}
      <path d="M14 50 H30 L34 65 H10 Z" fill="#1e293b" />
      {/* white shirt + tie */}
      <path d="M15 35 H29 L30 51 H14 Z" fill="#fffdf9" stroke="#d6d3d1" strokeWidth="0.9" />
      <path d="M21 36 H23 L23.5 46 L22 48 L20.5 46 Z" fill="#7f1d1d" />
      {/* backpack peeks */}
      <rect x="10" y="37" width="6" height="16" rx="3" fill="#d97706" />
      {/* waving arm */}
      <g data-story="girl-wave" style={{ transformOrigin: "29px 39px" }}>
        <path
          d="M29 39 L38 29 L41 21"
          stroke="#f4cfa8"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* other arm */}
      <path d="M15 39 L12 52" stroke="#f4cfa8" strokeWidth="4.4" strokeLinecap="round" />
      {/* head + ponytail */}
      <circle cx="11" cy="23" r="5" fill="#1c1917" />
      <ellipse cx="22" cy="23" rx="9" ry="9.8" fill="#f4cfa8" />
      <path
        d="M13 21 C13 11, 31 11, 31 21 C26 17, 18 17, 13 21 Z"
        fill="#1c1917"
      />
      <circle cx="25" cy="22.5" r="1.2" fill="#1c1917" />
      <path d="M22.5 27 Q25 29 27 26.8" fill="none" stroke="#7f1d1d" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}
