"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import {
  BirdSvg,
  IndianFlag,
  StorybookCloud,
  StorybookTree,
  WaitingStudentGirl,
} from "@/components/story/characters/EnvironmentParts";
import { SchoolBusGroup } from "@/components/story/characters/SchoolBusSvg";
import { RunningBoyGroup } from "@/components/story/characters/RunningBoySvg";

export function SceneArrival() {
  return (
    <section
      id="scene-arrival"
      data-scene="arrival"
      aria-label="S.N. Public School Arrival Scene"
      className="relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#7cb9f8] via-[#cfe7ff] to-[#14532d] lg:min-h-[calc(100svh-104px)]"
    >
      {/* Integrated Editorial Title — sits naturally in the open sky (no card box) */}
      <div
        data-story="hero-copy"
        className="pointer-events-none relative z-20 mx-auto flex max-w-5xl flex-col items-center px-4 pt-[76px] pb-3 text-center sm:px-6 sm:pt-24 lg:pt-22"
      >
        <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#7f1d1d] uppercase sm:text-xs sm:tracking-[0.2em]">
          CBSE 10+2 • Mirzapur • Est. June 1998
        </p>
        <h1 className="mt-1.5 font-display text-[30px] font-bold leading-[1.08] tracking-tight text-[#450a0a] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)] sm:mt-2 sm:text-5xl lg:text-[60px]">
          S.N. Public School
        </h1>
        <p className="mt-1.5 max-w-sm text-[12.5px] font-medium leading-relaxed text-[#450a0a]/85 sm:mt-2.5 sm:max-w-xl sm:text-base lg:text-lg">
          Duty • Devotion • Discipline — welcoming students into a vibrant campus
          of learning, values, and care.
        </p>
      </div>

      {/* Full-bleed Living 2D Storybook Campus SVG — balanced on phones & wide screens */}
      <div className="pointer-events-none relative z-10 w-full sm:-mt-8 lg:-mt-20">
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMax meet"
          className="block h-[220px] w-full sm:h-[400px] lg:aspect-[12/5] lg:h-auto lg:max-h-[680px]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="arrSunGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="arrHillFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#4ade80" />
            </linearGradient>
            <linearGradient id="arrHillMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
            <linearGradient id="arrLawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
            <linearGradient id="arrWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fffdf7" />
              <stop offset="100%" stopColor="#efe7d8" />
            </linearGradient>
            <linearGradient id="arrRoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#44403c" />
              <stop offset="100%" stopColor="#292524" />
            </linearGradient>
          </defs>

          {/* Parallax Layer 1: Sun & Clouds */}
          <g data-parallax="0.12">
            <circle cx="1180" cy="112" r="76" fill="#fef08a" opacity="0.32" />
            <circle cx="1180" cy="112" r="46" fill="url(#arrSunGlow)" />

            <StorybookCloud x={90} y={82} scale={1.15} speed="slow" opacity={0.9} />
            <StorybookCloud x={430} y={54} scale={0.85} speed="mid" opacity={0.78} />
            <StorybookCloud x={900} y={96} scale={1.05} speed="slow" opacity={0.88} />
            <StorybookCloud x={1250} y={148} scale={0.75} speed="mid" opacity={0.72} />

            {/* Birds driven across sky by GSAP */}
            <g data-story="bird-group-1">
              <BirdSvg x={-60} y={145} scale={1.0} />
              <BirdSvg x={-32} y={132} scale={0.78} />
              <BirdSvg x={-82} y={158} scale={0.68} />
            </g>
            <g data-story="bird-group-2">
              <BirdSvg x={-120} y={102} scale={0.88} />
              <BirdSvg x={-96} y={92} scale={0.72} />
            </g>
          </g>

          {/* Parallax Layer 2: Distant Hills */}
          <g data-parallax="0.22">
            <path
              d="M0 370 Q240 280 510 340 T1060 322 T1440 350 V460 H0 Z"
              fill="url(#arrHillFar)"
              opacity="0.72"
            />
            <path
              d="M0 400 Q200 340 460 385 T980 365 T1440 388 V475 H0 Z"
              fill="url(#arrHillMid)"
              opacity="0.88"
            />
          </g>

          {/* Parallax Layer 3: Main S.N. Public School Building */}
          <g data-parallax="0.32" data-story="school-building">
            {/* Back flanking trees */}
            <StorybookTree x={250} y={418} scale={1.15} variant="round" />
            <StorybookTree x={1185} y={416} scale={1.2} variant="layered" alt />
            <StorybookTree x={1275} y={422} scale={0.88} variant="round" />

            {/* Left & Right Wings */}
            <rect
              x="342"
              y="262"
              width="756"
              height="156"
              rx="4"
              fill="url(#arrWall)"
              stroke="#d6d3d1"
              strokeWidth="1.8"
            />
            {/* Roof maroon band + gold trim */}
            <rect x="332" y="250" width="776" height="16" rx="3" fill="#7f1d1d" />
            <rect x="342" y="266" width="756" height="4.5" fill="#d97706" />

            {/* Central Grand Portico */}
            <rect
              x="570"
              y="196"
              width="300"
              height="222"
              rx="3"
              fill="#fffefb"
              stroke="#d6d3d1"
              strokeWidth="1.8"
            />
            {/* Triangular pediment roof */}
            <path
              d="M548 198 L720 128 L892 198 Z"
              fill="#7f1d1d"
              stroke="#450a0a"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M582 191 L720 137 L858 191 Z"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.2"
            />
            {/* Clock medallion */}
            <circle cx="720" cy="173" r="15" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <path d="M720 173 V163 M720 173 L727 175" stroke="#7f1d1d" strokeWidth="2.2" strokeLinecap="round" />

            {/* Signboard */}
            <rect x="588" y="209" width="264" height="32" rx="5" fill="#7f1d1d" />
            <rect x="592" y="213" width="256" height="24" rx="3" fill="none" stroke="#fbbf24" strokeWidth="1.2" />
            <text
              x="720"
              y="229.5"
              textAnchor="middle"
              fill="#fef3c7"
              fontSize="14.5"
              fontWeight="800"
              letterSpacing="1.6"
              fontFamily="system-ui, sans-serif"
            >
              S.N. PUBLIC SCHOOL
            </text>

            {/* Wing windows upper */}
            {[378, 434, 490, 906, 962, 1018].map((wx) => (
              <g key={`wu-${wx}`}>
                <rect
                  x={wx}
                  y="286"
                  width="36"
                  height="42"
                  rx="3"
                  fill="#bae6fd"
                  stroke="#7f1d1d"
                  strokeWidth="1.8"
                />
                <path d={`M${wx + 4} 324 L${wx + 16} 288 H${wx + 24} L${wx + 12} 324 Z`} fill="#ffffff" opacity="0.45" />
                <line x1={wx + 18} y1="286" x2={wx + 18} y2="328" stroke="#7f1d1d" strokeWidth="1.3" />
                <line x1={wx} y1="307" x2={wx + 36} y2="307" stroke="#7f1d1d" strokeWidth="1.3" />
              </g>
            ))}

            {/* Wing windows lower */}
            {[378, 434, 490, 906, 962, 1018].map((wx) => (
              <g key={`wl-${wx}`}>
                <rect
                  x={wx}
                  y="348"
                  width="36"
                  height="46"
                  rx="3"
                  fill="#e0f2fe"
                  stroke="#7f1d1d"
                  strokeWidth="1.8"
                />
                <line x1={wx + 18} y1="348" x2={wx + 18} y2="394" stroke="#7f1d1d" strokeWidth="1.3" />
              </g>
            ))}

            {/* Portico columns & arched doorway */}
            {[594, 632, 800, 838].map((cx) => (
              <rect key={cx} x={cx} y="250" width="12" height="168" fill="#e7e5e4" />
            ))}
            <path d="M680 418 V352 A40 40 0 0 1 760 352 V418 Z" fill="#450a0a" />
            <path d="M690 418 V355 A30 30 0 0 1 750 355 V418 Z" fill="#78350f" />
            <line x1="720" y1="325" x2="720" y2="418" stroke="#fbbf24" strokeWidth="1.6" />
            {/* Steps */}
            <rect x="650" y="410" width="140" height="8" fill="#d6d3d1" />
            <rect x="636" y="418" width="168" height="8" fill="#a8a29e" />

            {/* Indian Flag waving proudly beside the school */}
            <IndianFlag x={1098} y={420} height={148} />

            {/* Soft shrubs along base */}
            {[362, 466, 540, 895, 972, 1052].map((bx, i) => (
              <ellipse
                key={bx}
                cx={bx}
                cy="420"
                rx={i % 2 === 0 ? 34 : 26}
                ry={13}
                fill={i % 2 === 0 ? "#15803d" : "#16a34a"}
              />
            ))}
          </g>

          {/* Parallax Layer 4: Foreground Lawn, Entrance Path & Road */}
          <g data-parallax="0.15">
            <rect x="0" y="418" width="1440" height="58" fill="url(#arrLawn)" />
            {/* Walkway leading from school arch to road */}
            <polygon points="670,424 770,424 830,476 610,476" fill="#f5f5f4" />
            <polygon points="678,424 762,424 812,476 628,476" fill="#e7e5e4" />

            {/* Road curb & asphalt */}
            <rect x="0" y="472" width="1440" height="8" fill="#d6d3d1" />
            <rect x="0" y="480" width="1440" height="92" fill="url(#arrRoad)" />
            <line
              x1="0"
              y1="528"
              x2="1440"
              y2="528"
              stroke="#fde68a"
              strokeWidth="4"
              strokeDasharray="34 26"
              opacity="0.82"
            />
            {/* Foreground meadow edge (blends seamlessly into Scene 2!) */}
            <rect x="0" y="570" width="1440" height="34" fill="#14532d" />

            {/* Friendly girl waving beside bus entrance */}
            <WaitingStudentGirl x={706} y={392} scale={1.08} />

            {/* Parked / softly idling yellow SNPS School Bus — centered in safe zone */}
            <SchoolBusGroup x={744} y={388} scale={1.22} />

            {/* Articulated schoolboy running toward the bus with backpack */}
            <RunningBoyGroup x={380} y={388} scale={1.18} />

            {/* Foreground corner trees framing the cinematic scene */}
            <StorybookTree x={84} y={482} scale={1.32} variant="layered" />
            <StorybookTree x={1366} y={484} scale={1.28} variant="round" alt />
          </g>
        </svg>
      </div>

      {/* Quiet Scroll Cue (desktop/tablet so mobile scene stays clean) */}
      <a
        href="#scene-welcome"
        className="absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#450a0a] shadow-md transition hover:bg-amber-50 sm:flex"
      >
        <span>Scroll the campus</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#d97706]" />
      </a>
    </section>
  );
}
