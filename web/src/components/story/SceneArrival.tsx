"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Moon, Sun, X } from "lucide-react";
import {
  BirdSvg,
  IndianFlag,
  StorybookCloud,
  StorybookTree,
  WaitingStudentGirl,
} from "@/components/story/characters/EnvironmentParts";
import { SchoolBusGroup } from "@/components/story/characters/SchoolBusSvg";
import { RunningBoyGroup } from "@/components/story/characters/RunningBoySvg";

interface LandmarkInfo {
  title: string;
  text: string;
  href: string;
  cta: string;
}

const LANDMARKS: Record<string, LandmarkInfo> = {
  bus: {
    title: "SNPS School Transport",
    text: "Scheduled pick-up & drop routes covering Mirzapur with monitored dispersal.",
    href: "/campus#transport-safety",
    cta: "Transport Info",
  },
  building: {
    title: "Visit Our Campus",
    text: "Musaffarganj & Lohandi campuses open Mon–Sat, 8:00 AM – 2:30 PM.",
    href: "/contact",
    cta: "Get Directions",
  },
  flag: {
    title: "Established June 1998",
    text: "Founded by Mr. J.N. Singh (Rtd. Military Officer) under CBSE All India Scheme.",
    href: "/about",
    cta: "Our Heritage",
  },
};

export function SceneArrival() {
  const [mood, setMood] = useState<"morning" | "sunset">("morning");
  const [activeTip, setActiveTip] = useState<string | null>(null);

  const isSunset = mood === "sunset";
  const tip = activeTip ? LANDMARKS[activeTip] : null;

  return (
    <section
      id="scene-arrival"
      data-scene="arrival"
      aria-label="S.N. Public School Arrival Scene"
      className={`relative flex w-full flex-col justify-between overflow-hidden transition-colors duration-700 lg:min-h-[calc(100svh-104px)] ${
        isSunset
          ? "bg-gradient-to-b from-[#3b1d5e] via-[#c25949] to-[#14532d]"
          : "bg-gradient-to-b from-[#7cb9f8] via-[#cfe7ff] to-[#14532d]"
      }`}
    >
      {/* Integrated Editorial Title — sits naturally in the open sky */}
      <div
        data-story="hero-copy"
        className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-4 pt-[76px] pb-3 text-center sm:px-6 sm:pt-24 lg:pt-22"
      >
        <p
          className={`pointer-events-none text-[10.5px] font-bold tracking-[0.16em] uppercase transition-colors sm:text-xs sm:tracking-[0.2em] ${
            isSunset ? "text-amber-200" : "text-[#7f1d1d]"
          }`}
        >
          CBSE 10+2 • Mirzapur • Est. June 1998
        </p>
        <h1
          className={`pointer-events-none mt-1.5 font-display text-[30px] font-bold leading-[1.08] tracking-tight transition-colors sm:mt-2 sm:text-5xl lg:text-[60px] ${
            isSunset
              ? "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
              : "text-[#450a0a] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]"
          }`}
        >
          S.N. Public School
        </h1>
        <p
          className={`pointer-events-none mt-1.5 max-w-sm text-[12.5px] font-medium leading-relaxed transition-colors sm:mt-2.5 sm:max-w-xl sm:text-base lg:text-lg ${
            isSunset ? "text-amber-50/95" : "text-[#450a0a]/85"
          }`}
        >
          Duty • Devotion • Discipline — welcoming students into a vibrant campus
          of learning, values, and care.
        </p>

        {/* Compact Morning / Sunset Mood Switch */}
        <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/85 p-1 text-[11px] font-bold shadow-sm ring-1 ring-stone-200/70">
          <button
            type="button"
            onClick={() => setMood("morning")}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
              !isSunset
                ? "bg-[#d97706] text-white"
                : "text-stone-700 hover:bg-stone-100"
            }`}
          >
            <Sun className="h-3 w-3" />
            Morning
          </button>
          <button
            type="button"
            onClick={() => setMood("sunset")}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
              isSunset
                ? "bg-[#450a0a] text-amber-200"
                : "text-stone-700 hover:bg-stone-100"
            }`}
          >
            <Moon className="h-3 w-3" />
            Sunset
          </button>
        </div>
      </div>

      {/* Tappable Landmark Info Bubble */}
      {tip && (
        <div className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-xs rounded-2xl border border-amber-200 bg-white p-3.5 shadow-2xl sm:absolute sm:inset-x-auto sm:top-44 sm:right-6 sm:bottom-auto">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-sm font-bold text-[#7f1d1d]">
                {tip.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                {tip.text}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTip(null)}
              aria-label="Close tip"
              className="rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <Link
            href={tip.href}
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#b45309] hover:underline"
          >
            {tip.cta}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}

      {/* Full-bleed Living 2D Storybook Campus SVG */}
      <div className="relative z-10 w-full sm:-mt-8 lg:-mt-20">
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMax meet"
          className="block h-[220px] w-full sm:h-[400px] lg:aspect-[12/5] lg:h-auto lg:max-h-[680px]"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Animated S.N. Public School campus with bus, running boy, waving girl, trees, clouds, and tricolor flag"
        >
          <defs>
            <linearGradient id="arrSunGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isSunset ? "#fb923c" : "#fef08a"} stopOpacity="0.95" />
              <stop offset="100%" stopColor={isSunset ? "#dc2626" : "#f59e0b"} stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="arrHillFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isSunset ? "#4d7c5f" : "#86efac"} />
              <stop offset="100%" stopColor={isSunset ? "#1e4d3a" : "#4ade80"} />
            </linearGradient>
            <linearGradient id="arrHillMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isSunset ? "#166534" : "#22c55e"} />
              <stop offset="100%" stopColor={isSunset ? "#0f3f24" : "#16a34a"} />
            </linearGradient>
            <linearGradient id="arrLawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isSunset ? "#166534" : "#16a34a"} />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
            <linearGradient id="arrWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isSunset ? "#fdebd0" : "#fffdf7"} />
              <stop offset="100%" stopColor={isSunset ? "#e5c8a2" : "#efe7d8"} />
            </linearGradient>
            <linearGradient id="arrRoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#44403c" />
              <stop offset="100%" stopColor="#292524" />
            </linearGradient>
          </defs>

          {/* Parallax Layer 1: Sun, Stars (sunset) & Clouds */}
          <g data-parallax="0.12">
            {isSunset && (
              <g fill="#fef3c7" opacity="0.85">
                <circle cx="180" cy="70" r="2.2" />
                <circle cx="310" cy="110" r="1.6" />
                <circle cx="560" cy="48" r="2" />
                <circle cx="820" cy="84" r="1.8" />
                <circle cx="1020" cy="42" r="2.4" />
              </g>
            )}
            <circle
              cx="1180"
              cy={isSunset ? 210 : 112}
              r={isSunset ? 92 : 76}
              fill={isSunset ? "#fb923c" : "#fef08a"}
              opacity="0.34"
            />
            <circle
              cx="1180"
              cy={isSunset ? 210 : 112}
              r="46"
              fill="url(#arrSunGlow)"
            />

            <StorybookCloud x={90} y={82} scale={1.15} speed="slow" opacity={isSunset ? 0.52 : 0.9} />
            <StorybookCloud x={430} y={54} scale={0.85} speed="mid" opacity={isSunset ? 0.44 : 0.78} />
            <StorybookCloud x={900} y={96} scale={1.05} speed="slow" opacity={isSunset ? 0.48 : 0.88} />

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
              opacity="0.78"
            />
            <path
              d="M0 400 Q200 340 460 385 T980 365 T1440 388 V475 H0 Z"
              fill="url(#arrHillMid)"
              opacity="0.9"
            />
          </g>

          {/* Parallax Layer 3: Main S.N. Public School Building */}
          <g data-parallax="0.32" data-story="school-building">
            <StorybookTree x={250} y={418} scale={1.15} variant="round" />
            <StorybookTree x={1185} y={416} scale={1.2} variant="layered" alt />
            <StorybookTree x={1275} y={422} scale={0.88} variant="round" />

            {/* Tappable Building */}
            <g
              onClick={() => setActiveTip("building")}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Learn about S.N. Public School campuses"
            >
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
              <rect x="332" y="250" width="776" height="16" rx="3" fill="#7f1d1d" />
              <rect x="342" y="266" width="756" height="4.5" fill="#d97706" />

              <rect
                x="570"
                y="196"
                width="300"
                height="222"
                rx="3"
                fill={isSunset ? "#fdf2dc" : "#fffefb"}
                stroke="#d6d3d1"
                strokeWidth="1.8"
              />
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
              <circle cx="720" cy="173" r="15" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
              <path d="M720 173 V163 M720 173 L727 175" stroke="#7f1d1d" strokeWidth="2.2" strokeLinecap="round" />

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

              {/* Windows — softly glow warm gold at Sunset! */}
              {[378, 434, 490, 906, 962, 1018].map((wx) => (
                <g key={`wu-${wx}`}>
                  <rect
                    x={wx}
                    y="286"
                    width="36"
                    height="42"
                    rx="3"
                    fill={isSunset ? "#fde68a" : "#bae6fd"}
                    stroke="#7f1d1d"
                    strokeWidth="1.8"
                  />
                  <line x1={wx + 18} y1="286" x2={wx + 18} y2="328" stroke="#7f1d1d" strokeWidth="1.3" />
                  <line x1={wx} y1="307" x2={wx + 36} y2="307" stroke="#7f1d1d" strokeWidth="1.3" />
                </g>
              ))}
              {[378, 434, 490, 906, 962, 1018].map((wx) => (
                <g key={`wl-${wx}`}>
                  <rect
                    x={wx}
                    y="348"
                    width="36"
                    height="46"
                    rx="3"
                    fill={isSunset ? "#fef08a" : "#e0f2fe"}
                    stroke="#7f1d1d"
                    strokeWidth="1.8"
                  />
                  <line x1={wx + 18} y1="348" x2={wx + 18} y2="394" stroke="#7f1d1d" strokeWidth="1.3" />
                </g>
              ))}

              {[594, 632, 800, 838].map((cx) => (
                <rect key={cx} x={cx} y="250" width="12" height="168" fill="#e7e5e4" />
              ))}
              <path d="M680 418 V352 A40 40 0 0 1 760 352 V418 Z" fill="#450a0a" />
              <path d="M690 418 V355 A30 30 0 0 1 750 355 V418 Z" fill={isSunset ? "#d97706" : "#78350f"} />
              <line x1="720" y1="325" x2="720" y2="418" stroke="#fbbf24" strokeWidth="1.6" />
              <rect x="650" y="410" width="140" height="8" fill="#d6d3d1" />
              <rect x="636" y="418" width="168" height="8" fill="#a8a29e" />
            </g>

            {/* Tappable Indian Flag */}
            <g
              onClick={() => setActiveTip("flag")}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Learn about school founding history"
            >
              <IndianFlag x={1098} y={420} height={148} />
            </g>

            {/* Shrubs along base */}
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

            {/* Gentle butterflies over lawn bushes */}
            <g className="story-float-soft" transform="translate(490, 392)">
              <ellipse cx="-3" cy="0" rx="4" ry="2.6" fill="#fbbf24" transform="rotate(-20 -3 0)" />
              <ellipse cx="3" cy="0" rx="4" ry="2.6" fill="#f59e0b" transform="rotate(20 3 0)" />
            </g>
            <g
              className="story-float-soft"
              style={{ animationDelay: "-1.8s" }}
              transform="translate(946, 386)"
            >
              <ellipse cx="-3" cy="0" rx="3.5" ry="2.2" fill="#fde68a" transform="rotate(-20 -3 0)" />
              <ellipse cx="3" cy="0" rx="3.5" ry="2.2" fill="#fbbf24" transform="rotate(20 3 0)" />
            </g>
          </g>

          {/* Parallax Layer 4: Foreground Lawn, Path, Road, Girl, Bus & Boy */}
          <g data-parallax="0.15">
            <rect x="0" y="418" width="1440" height="58" fill="url(#arrLawn)" />
            <polygon points="670,424 770,424 830,476 610,476" fill="#f5f5f4" />
            <polygon points="678,424 762,424 812,476 628,476" fill="#e7e5e4" />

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
            <rect x="0" y="570" width="1440" height="34" fill="#14532d" />

            <WaitingStudentGirl x={706} y={392} scale={1.08} />

            {/* Tappable yellow SNPS bus */}
            <g
              onClick={() => setActiveTip("bus")}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="View school transport info"
            >
              <SchoolBusGroup x={744} y={388} scale={1.22} />
            </g>

            <RunningBoyGroup x={380} y={388} scale={1.18} />

            <StorybookTree x={84} y={482} scale={1.32} variant="layered" />
            <StorybookTree x={1366} y={484} scale={1.28} variant="round" alt />
          </g>
        </svg>
      </div>

      {/* Quiet Scroll Cue (desktop/tablet) */}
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
