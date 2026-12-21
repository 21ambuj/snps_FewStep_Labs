"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MESSAGES, SCHOOL } from "@/data/school";

export function SceneWelcome() {
  return (
    <section
      id="scene-welcome"
      data-scene="welcome"
      className="relative overflow-hidden bg-gradient-to-b from-[#14532d] via-[#165c32] to-[#0f3f24] pt-16 text-white sm:pt-24"
    >
      {/* Content sits comfortably over rich dark green with high contrast */}

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Illustrated Heritage Emblem Arch */}
          <div
            data-story="welcome-arch"
            className="flex flex-col items-center lg:col-span-5"
          >
            <div className="relative flex flex-col items-center">
              {/* Soft organic arch frame integrated into scene */}
              <svg
                viewBox="0 0 320 330"
                className="w-64 sm:w-80"
                aria-hidden="true"
              >
                <path
                  d="M28 320 V150 C28 72 88 22 160 22 C232 22 292 72 292 150 V320 Z"
                  fill="#fffdf7"
                  stroke="#d97706"
                  strokeWidth="6"
                />
                <path
                  d="M46 320 V154 C46 88 96 42 160 42 C224 42 274 88 274 154 V320 Z"
                  fill="#fef3c7"
                  opacity="0.55"
                  stroke="#7f1d1d"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                {/* Pillar base */}
                <rect x="14" y="308" width="292" height="18" rx="4" fill="#7f1d1d" />
                <text
                  x="160"
                  y="286"
                  textAnchor="middle"
                  fill="#7f1d1d"
                  fontSize="13"
                  fontWeight="800"
                  letterSpacing="2.4"
                  fontFamily="system-ui, sans-serif"
                >
                  EST. JUNE 1998
                </text>
              </svg>
              {/* Real official school crest nestled in the archway */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/snps-logo.png"
                alt="S.N. Public School Official Crest"
                className="story-float-soft absolute top-14 h-36 w-36 object-contain drop-shadow-[0_12px_20px_rgba(28,25,23,0.22)] sm:top-16 sm:h-44 sm:w-44"
              />
            </div>
          </div>

          {/* Floating Editorial Story Text (no card box!) */}
          <div data-story="welcome-text" className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
              Chapter 01 • Our Heritage
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Founded on Discipline, Built With Care
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-emerald-50/95 sm:text-base lg:text-lg">
              Established in <strong className="text-amber-200">{SCHOOL.foundedLabel}</strong> by{" "}
              <strong className="text-amber-200">{SCHOOL.founder}</strong>, S.N. Public
              School blends modern <strong className="text-white">CBSE 10+2</strong> education
              with strong Indian values for children from all walks of life across Mirzapur.
            </p>

            <blockquote className="mt-6 border-l-4 border-amber-400 pl-4 font-display text-base italic leading-relaxed text-amber-100 sm:text-xl">
              “{MESSAGES.director.quote}”
            </blockquote>

            <div className="mt-6 flex flex-wrap gap-8 border-t border-white/20 pt-5 text-sm">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                  Vision
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-emerald-50/90 sm:text-sm">
                  Unlock every child’s potential through value-rich, disciplined schooling.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                  Mission
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-emerald-50/90 sm:text-sm">
                  Deliver smart, accessible CBSE 10+2 education with strong parent partnership.
                </p>
              </div>
            </div>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-amber-300 underline decoration-amber-400/60 underline-offset-4 transition hover:text-white"
            >
              Read Full History &amp; CBSE Disclosure
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
      {/* Smooth curved cream transition placed strictly BELOW all text */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none block h-16 w-full sm:h-24"
        aria-hidden="true"
      >
        <path
          d="M0 72 Q360 10 720 58 T1440 34 V120 H0 Z"
          fill="#f6efe2"
        />
        <path
          d="M0 92 Q380 42 760 88 T1440 68 V120 H0 Z"
          fill="#efe7d8"
        />
      </svg>
    </section>
  );
}
