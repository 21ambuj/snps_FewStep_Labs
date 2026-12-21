"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_FACILITIES } from "@/data/school";
import { StorybookTree } from "@/components/story/characters/EnvironmentParts";

export function SceneActivities() {
  return (
    <section
      id="scene-activities"
      data-scene="activities"
      className="relative overflow-hidden bg-gradient-to-b from-[#e0f2fe] via-[#dcfce7] to-[#fef3c7] py-16 text-[#1c1917] sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Illustrated Playground with animated ball & students */}
          <div data-story="playground-art" className="order-2 lg:order-1 lg:col-span-6">
            <svg
              viewBox="0 0 600 340"
              className="mx-auto block w-full max-w-xl"
              aria-hidden="true"
            >
              {/* grass horizon & running track curve */}
              <ellipse cx="300" cy="272" rx="285" ry="62" fill="#86efac" opacity="0.7" />
              <ellipse cx="300" cy="278" rx="255" ry="44" fill="#d97706" opacity="0.22" />
              <ellipse cx="300" cy="278" rx="220" ry="30" fill="#22c55e" />

              {/* goal post */}
              <g>
                <rect x="470" y="168" width="6" height="92" fill="#ffffff" />
                <rect x="538" y="182" width="6" height="84" fill="#ffffff" />
                <path d="M472 170 L542 184" stroke="#ffffff" strokeWidth="6" />
                <path
                  d="M476 174 L538 186 L538 260 L476 254 Z"
                  fill="none"
                  stroke="#e7e5e4"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
              </g>

              {/* swaying edge trees */}
              <StorybookTree x={68} y={248} scale={0.95} variant="round" />
              <StorybookTree x={552} y={240} scale={0.78} variant="layered" alt />

              {/* Kid 1 kicking ball to Kid 2 */}
              <g data-story="player-1" transform="translate(136, 178)">
                <ellipse cx="26" cy="96" rx="18" ry="4" fill="rgba(28,25,23,0.18)" />
                {/* standing leg */}
                <path d="M24 60 L20 82 L16 92" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
                {/* kicking leg pivoted at hip */}
                <g data-story="p1-kick-leg">
                  <path d="M29 60 L35 78 L41 90" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
                </g>
                <path d="M18 38 Q27 35 35 38 L36 62 H18 Z" fill="#7f1d1d" />
                <path d="M20 42 L10 52" stroke="#f4cfa8" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M33 42 L44 50" stroke="#f4cfa8" strokeWidth="5.5" strokeLinecap="round" />
                <circle cx="27" cy="24" r="10.5" fill="#f4cfa8" />
                <path d="M16.5 22 C17 12 36 12 37.5 22 Z" fill="#1c1917" />
              </g>

              {/* Kid 2 kicking ball back to Kid 1 */}
              <g data-story="player-2" transform="translate(352, 184)">
                <ellipse cx="24" cy="90" rx="16" ry="4" fill="rgba(28,25,23,0.18)" />
                {/* kicking leg pivoted at hip */}
                <g data-story="p2-kick-leg">
                  <path d="M21 58 L15 76 L11 86" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
                </g>
                {/* standing leg */}
                <path d="M29 58 L32 86" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
                <path d="M16 36 Q25 34 34 36 L35 60 H15 Z" fill="#d97706" />
                <g data-story="player-2-arm">
                  <path d="M33 40 L44 24" stroke="#f4cfa8" strokeWidth="5.2" strokeLinecap="round" />
                </g>
                <path d="M16 40 L8 50" stroke="#f4cfa8" strokeWidth="5.2" strokeLinecap="round" />
                <circle cx="25" cy="22" r="10" fill="#eab68c" />
                <path d="M15 21 C16 11 34 11 35 21 Z" fill="#1c1917" />
              </g>

              {/* Animated football rolled back and forth between Kid 1 and Kid 2 */}
              <g data-story="playground-ball" transform="translate(178, 252)">
                <ellipse cx="14" cy="27" rx="11" ry="2.8" fill="rgba(28,25,23,0.22)" />
                <g data-story="ball-spin">
                  <circle cx="14" cy="14" r="12" fill="#ffffff" stroke="#1c1917" strokeWidth="2" />
                  <polygon points="14,7 19,11 17,17 11,17 9,11" fill="#1c1917" />
                </g>
              </g>
            </svg>
          </div>

          {/* Open Storytelling Text + Inline Facilities (zero boxed cards!) */}
          <div data-story="activities-text" className="order-1 lg:order-2 lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#15803d] uppercase">
              Beyond Books
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#450a0a] sm:text-4xl lg:text-5xl">
              Sports, Skills &amp; Safe Hostel Life
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
              Learning continues outside the classroom through morning drills, athletics,
              skill development, medical care, and structured residential routines.
            </p>

            {/* Open editorial list with amber accents (no rectangular cards) */}
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-stone-900/10 pt-6 sm:grid-cols-2">
              {CORE_FACILITIES.slice(0, 6).map((f) => (
                <div key={f.id} className="flex items-start gap-2.5">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#d97706]" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#450a0a] sm:text-base">
                      {f.title}
                    </p>
                    <p className="text-xs leading-relaxed text-stone-600">
                      {f.highlights[0]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-5">
              <Link
                href="/campus"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7f1d1d] underline decoration-[#d97706] decoration-2 underline-offset-4 transition hover:text-[#b45309]"
              >
                Explore Campus &amp; Hostel
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700 transition hover:text-[#7f1d1d]"
              >
                View Photo Gallery →
              </Link>
            </div>
          </div>
        </div>

        {/* Thumb-friendly horizontal swipe snapshot strip (great on phones!) */}
        <div className="mt-10 -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {[
            { label: "Smart Classes", sub: "Interactive digital learning", bg: "from-[#7f1d1d] to-[#991b1b]" },
            { label: "Central Library", sub: "Reading & reference space", bg: "from-[#b45309] to-[#d97706]" },
            { label: "Computer Lab", sub: "Hands-on IT education", bg: "from-[#1e293b] to-[#334155]" },
            { label: "Safe Hostel", sub: "Structured daily care", bg: "from-[#14532d] to-[#15803d]" },
          ].map((card) => (
            <Link
              key={card.label}
              href="/gallery"
              className={`min-w-[70%] snap-start rounded-2xl bg-gradient-to-br ${card.bg} p-4 text-white shadow-md transition hover:-translate-y-0.5 sm:min-w-0`}
            >
              <p className="font-display text-sm font-bold">{card.label}</p>
              <p className="mt-0.5 text-[11px] text-white/80">{card.sub}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
