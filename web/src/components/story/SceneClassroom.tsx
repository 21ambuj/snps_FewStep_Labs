"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACADEMIC_WINGS } from "@/data/school";

export function SceneClassroom() {
  const [wingIdx, setWingIdx] = useState(1);
  const wing = ACADEMIC_WINGS[wingIdx];

  return (
    <section
      id="scene-classroom"
      data-scene="classroom"
      className="relative overflow-hidden bg-gradient-to-b from-[#efe7d8] via-[#f7f2e7] to-[#e0f2fe] py-16 text-[#1c1917] sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Scene header floating directly over warm plaster wall */}
        <div data-story="classroom-header" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#7f1d1d] uppercase">
            Inside the Classroom
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#450a0a] sm:text-4xl lg:text-5xl">
            Curiosity Meets Smart Learning
          </h2>
          <p className="mt-3 text-sm text-stone-700 sm:text-base">
            Pick a wing below to explore how our classrooms guide students from Playgroup to 10+2.
          </p>
        </div>

        {/* Continuous Illustrated Classroom Scene (Chalkboard + Teacher + Students) */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive chalkboard integrated into the wall */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border-[6px] border-[#78350f] bg-[#1b4332] p-4 text-white shadow-2xl sm:border-[10px] sm:p-8">
              {/* chalk tray */}
              <div className="pointer-events-none absolute right-6 -bottom-3 h-2.5 w-24 rounded-full bg-[#e7e5e4]" />
              <div className="pointer-events-none absolute right-36 -bottom-3 h-2.5 w-12 rounded-full bg-[#fbbf24]" />

              {/* Wing selector written like chalk tabs */}
              <div className="flex flex-wrap gap-2 border-b border-white/20 pb-4">
                {ACADEMIC_WINGS.map((w, i) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWingIdx(i)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      i === wingIdx
                        ? "bg-amber-400 text-[#1c1917]"
                        : "bg-white/10 text-emerald-100 hover:bg-white/20"
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  {wing.classes} • {wing.age}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                  {wing.focus}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-emerald-50/90">
                  {wing.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {wing.subjects.slice(0, 5).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <Link
                  href="/academics"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-amber-300 transition hover:text-white"
                >
                  Explore Full Curriculum &amp; Exam Pattern
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Illustrated Teacher & Seated Students + Floating Knowledge Symbols */}
          <div data-story="classroom-art" className="lg:col-span-5">
            <svg
              viewBox="0 0 460 350"
              className="mx-auto block w-full max-w-md"
              aria-hidden="true"
            >
              {/* Classic wooden-framed blackboard with math formula */}
              <g>
                <rect
                  x="16"
                  y="18"
                  width="196"
                  height="118"
                  rx="7"
                  fill="#1f2937"
                  stroke="#78350f"
                  strokeWidth="8"
                />
                {/* subtle slate chalk smudge */}
                <rect
                  x="22"
                  y="24"
                  width="184"
                  height="106"
                  rx="3"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <text
                  x="114"
                  y="47"
                  textAnchor="middle"
                  fill="#fde68a"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fontFamily="system-ui, sans-serif"
                >
                  MATHS IDENTITY
                </text>
                <text
                  x="114"
                  y="78"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="Georgia, serif"
                >
                  (a + b)² = a² + b² + 2ab
                </text>
                <line
                  x1="44"
                  y1="92"
                  x2="184"
                  y2="92"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x="114"
                  y="112"
                  textAnchor="middle"
                  fill="#cbd5e1"
                  fontSize="12"
                  fontFamily="Georgia, serif"
                >
                  (a − b)² = a² + b² − 2ab
                </text>
                {/* chalk tray */}
                <rect x="28" y="138" width="172" height="6" rx="2" fill="#5c2b10" />
                <rect x="52" y="134" width="22" height="4" rx="1.5" fill="#f8fafc" />
                <rect x="80" y="134" width="16" height="4" rx="1.5" fill="#fbbf24" />
              </g>

              {/* Floating educational symbols */}
              <g className="story-float-soft">
                <circle cx="348" cy="64" r="24" fill="#fffdf7" stroke="#d97706" strokeWidth="2" />
                <text x="348" y="71" textAnchor="middle" fill="#7f1d1d" fontSize="18" fontWeight="800">A+</text>
              </g>
              <g className="story-float-soft" style={{ animationDelay: "-1.5s" }}>
                <circle cx="242" cy="52" r="18" fill="#fffdf7" stroke="#0e7490" strokeWidth="2" />
                <circle cx="242" cy="52" r="4" fill="#0e7490" />
                <ellipse cx="242" cy="52" rx="13" ry="5" fill="none" stroke="#0e7490" strokeWidth="1.4" transform="rotate(30 242 52)" />
                <ellipse cx="242" cy="52" rx="13" ry="5" fill="none" stroke="#0e7490" strokeWidth="1.4" transform="rotate(-30 242 52)" />
              </g>

              {/* Wooden classroom floor */}
              <ellipse cx="235" cy="316" rx="205" ry="22" fill="#d6c6ac" opacity="0.7" />

              {/* Teacher silhouette gesturing warmly */}
              <g data-story="teacher">
                {/* legs */}
                <rect x="292" y="232" width="14" height="72" rx="5" fill="#1e293b" />
                <rect x="314" y="232" width="14" height="72" rx="5" fill="#1e293b" />
                <ellipse cx="298" cy="306" rx="12" ry="5" fill="#1c1917" />
                <ellipse cx="322" cy="306" rx="12" ry="5" fill="#1c1917" />
                {/* kurta/saree maroon accent */}
                <path d="M282 152 Q310 144 338 152 L344 240 H276 Z" fill="#7f1d1d" />
                <path d="M286 154 L334 226" stroke="#fbbf24" strokeWidth="7" opacity="0.9" />
                {/* pointer arm */}
                <g data-story="teacher-arm" style={{ transformOrigin: "286px 168px" }}>
                  <path d="M286 168 L236 144" stroke="#eab68c" strokeWidth="9" strokeLinecap="round" />
                  <line x1="236" y1="144" x2="188" y2="118" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
                </g>
                {/* head */}
                <circle cx="310" cy="126" r="22" fill="#f4cfa8" />
                <path d="M288 124 C288 100 332 100 332 124 C324 114 298 114 288 124 Z" fill="#1c1917" />
                <circle cx="303" cy="125" r="2" fill="#1c1917" />
                <circle cx="317" cy="125" r="2" fill="#1c1917" />
                <path d="M304 135 Q310 140 316 135" fill="none" stroke="#7f1d1d" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              {/* Seated students at wooden desk */}
              <g data-story="student-desk-1">
                {/* student 1 */}
                <circle cx="110" cy="216" r="17" fill="#f4cfa8" />
                <path d="M93 214 C94 196 126 196 127 214 Z" fill="#1c1917" />
                <path d="M92 234 Q110 228 128 234 L132 276 H88 Z" fill="#ffffff" stroke="#d6d3d1" />
                <path d="M108 234 H112 L113 254 L110 258 L107 254 Z" fill="#7f1d1d" />
                {/* raised eager hand */}
                <g data-story="student-raise" style={{ transformOrigin: "126px 242px" }}>
                  <path d="M126 242 L138 196" stroke="#f4cfa8" strokeWidth="7" strokeLinecap="round" />
                </g>

                {/* student 2 */}
                <circle cx="192" cy="220" r="16" fill="#e8b88a" />
                <path d="M176 218 C178 202 206 202 208 218 Z" fill="#1c1917" />
                <path d="M174 238 Q192 232 210 238 L214 276 H170 Z" fill="#ffffff" stroke="#d6d3d1" />
                <path d="M190 238 H194 L195 256 L192 260 L189 256 Z" fill="#d97706" />

                {/* wooden desk */}
                <rect x="64" y="258" width="174" height="14" rx="4" fill="#b45309" />
                <rect x="74" y="272" width="10" height="44" fill="#78350f" />
                <rect x="218" y="272" width="10" height="44" fill="#78350f" />
                {/* open notebooks */}
                <rect x="88" y="252" width="38" height="7" rx="1.5" fill="#fef3c7" stroke="#d97706" strokeWidth="0.9" />
                <rect x="172" y="252" width="38" height="7" rx="1.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.9" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
