"use client";

import React from "react";
import { ArrowRight, Calendar, FileText, Share2 } from "lucide-react";
import { SCHOOL } from "@/data/school";
import type { NoticeItem } from "@/lib/types";

function formatShortDate(iso: string) {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const m = Math.max(0, Math.min(11, Number(parts[1]) - 1));
  return `${parts[2]} ${months[m]} ${parts[0]}`;
}

/**
 * Illustrated school noticeboard scene showing two students reading ONLY the
 * latest published notice. Matches the storybook home world.
 */
export function NoticeBoardHero({
  latestNotice,
  onRead,
}: {
  latestNotice?: NoticeItem;
  onRead: (notice: NoticeItem) => void;
}) {
  return (
    <section
      aria-label="Latest school noticeboard"
      className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-b from-[#d8ecff] via-[#f4f8fc] to-[#dcfce7] pt-6 pb-8 sm:pt-8 sm:pb-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact page title */}
        <div className="mb-5 text-center sm:mb-7">
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#450a0a] sm:text-4xl">
            School Notice Board
          </h1>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-[#7f1d1d] to-[#d97706]" />
        </div>

        {/* Scene: Students + Wooden Noticeboard showing ONLY the latest notice */}
        <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center gap-0 lg:flex-row lg:items-end">
          {/* Left illustrated boy reading the board — visible on desktop beside board */}
          <div className="pointer-events-none hidden shrink-0 lg:block lg:-mr-4 lg:pb-1">
            <svg
              viewBox="0 0 130 220"
              className="h-52 w-32"
              aria-hidden="true"
            >
              {/* ground shadow */}
              <ellipse cx="64" cy="210" rx="40" ry="7" fill="rgba(28,25,23,0.18)" />
              <g className="story-float-soft" style={{ animationDuration: "5s" }}>
                {/* legs */}
                <rect x="46" y="138" width="14" height="64" rx="5" fill="#1e293b" />
                <rect x="66" y="138" width="14" height="64" rx="5" fill="#334155" />
                <ellipse cx="53" cy="204" rx="12" ry="5" fill="#1c1917" />
                <ellipse cx="74" cy="204" rx="12" ry="5" fill="#1c1917" />
                {/* backpack */}
                <rect x="24" y="84" width="24" height="46" rx="8" fill="#7f1d1d" stroke="#450a0a" strokeWidth="2" />
                <rect x="28" y="102" width="15" height="18" rx="4" fill="#991b1b" />
                {/* torso / shirt facing right toward board */}
                <path d="M40 82 Q63 76 86 82 L88 140 H38 Z" fill="#fffdf9" stroke="#d6d3d1" strokeWidth="1.5" />
                <path d="M62 84 H66 L68 118 L64 124 L60 118 Z" fill="#7f1d1d" />
                {/* arm slightly pointing toward the board */}
                <path d="M84 96 L112 88 L120 78" stroke="#f4cfa8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                {/* left arm relaxed */}
                <path d="M42 98 L36 124" stroke="#f4cfa8" strokeWidth="9" strokeLinecap="round" />
                {/* head tilted slightly upward toward notice */}
                <circle cx="64" cy="54" r="24" fill="#f4cfa8" />
                <path d="M40 52 C40 24 88 22 88 52 C78 40 54 40 40 52 Z" fill="#1c1917" />
                <circle cx="74" cy="51" r="2.6" fill="#1c1917" />
                <path d="M69 62 Q75 66 80 61" fill="none" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
              </g>
            </svg>
          </div>

          {/* Center Wooden Noticeboard (ONLY latest notice!) */}
          <div className="relative z-10 w-full max-w-xl">
            {/* Roof overhang */}
            <div className="mx-auto flex h-7 w-[104%] -translate-x-[2%] items-center justify-center rounded-t-xl bg-gradient-to-b from-[#5c1616] to-[#3b0a0a] shadow-md">
              <span className="text-[10px] font-bold tracking-[0.22em] text-amber-300 uppercase">
                Latest Notice
              </span>
            </div>

            {/* Corkboard frame */}
            <div
              className="relative rounded-b-xl border-[10px] border-[#78350f] p-4 shadow-2xl sm:p-6"
              style={{
                backgroundImage:
                  "linear-gradient(155deg, #cfa572 0%, #bd8d56 100%)",
              }}
            >
              {/* Brass corner studs */}
              <span className="pointer-events-none absolute top-2 left-2 h-2 w-2 rounded-full bg-[#fde68a]" />
              <span className="pointer-events-none absolute top-2 right-2 h-2 w-2 rounded-full bg-[#fde68a]" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 rounded-full bg-[#fde68a]" />
              <span className="pointer-events-none absolute right-2 bottom-2 h-2 w-2 rounded-full bg-[#fde68a]" />

              {latestNotice ? (
                <div className="relative rounded-md border border-stone-200 bg-[#fffdf7] px-5 pt-6 pb-5 shadow-[0_10px_24px_rgba(41,37,36,0.28)]">
                  {/* Thumbtack at top */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-2.5 left-1/2 h-4.5 w-4.5 -translate-x-1/2 rounded-full shadow-md ring-2 ${
                      latestNotice.isUrgent
                        ? "bg-[#dc2626] ring-[#7f1d1d]"
                        : "bg-[#d97706] ring-[#78350f]"
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {latestNotice.isUrgent ? (
                        <span className="rounded-full bg-[#b91c1c] px-2.5 py-0.5 text-white uppercase">
                          Urgent
                        </span>
                      ) : latestNotice.isPinned ? (
                        <span className="rounded-full bg-[#d97706] px-2.5 py-0.5 text-white uppercase">
                          Important
                        </span>
                      ) : null}
                      <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-semibold text-stone-700">
                        {latestNotice.category}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-[#7f1d1d] ring-1 ring-amber-200">
                      <Calendar className="h-3.5 w-3.5 text-[#d97706]" />
                      {formatShortDate(latestNotice.date)}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#1c1917] sm:text-xl">
                    {latestNotice.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {latestNotice.summary}
                  </p>

                  {latestNotice.pdfLabel && (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#b45309]">
                      <FileText className="h-3.5 w-3.5" />
                      {latestNotice.pdfLabel}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onRead(latestNotice)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#7f1d1d] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#991b1b]"
                    >
                      Read Full Notice
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `${SCHOOL.fullName} — ${latestNotice.title}\n${latestNotice.summary}\n${SCHOOL.siteUrl}/notices`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      Share
                    </a>
                  </div>
                </div>
              ) : (
                <div className="rounded-md bg-[#fffdf7] px-5 py-10 text-center text-sm text-stone-500">
                  No active notices right now.
                </div>
              )}
            </div>

            {/* Wooden support legs */}
            <div className="relative z-0 flex justify-between px-12 sm:px-16">
              <div className="h-10 w-3.5 bg-[#5c2b10] sm:h-8 sm:w-4" />
              <div className="h-10 w-3.5 bg-[#5c2b10] sm:h-8 sm:w-4" />
            </div>

            {/* Mobile students standing cleanly IN FRONT of the noticeboard (heads fully visible) */}
            <div className="pointer-events-none relative z-20 -mt-3 flex items-end justify-center gap-12 px-2 lg:hidden">
              <svg viewBox="0 0 130 220" className="h-28 w-[68px]" aria-hidden="true">
                <ellipse cx="64" cy="210" rx="40" ry="7" fill="rgba(28,25,23,0.18)" />
                <rect x="46" y="138" width="14" height="64" rx="5" fill="#1e293b" />
                <rect x="66" y="138" width="14" height="64" rx="5" fill="#334155" />
                <ellipse cx="53" cy="204" rx="12" ry="5" fill="#1c1917" />
                <ellipse cx="74" cy="204" rx="12" ry="5" fill="#1c1917" />
                <rect x="24" y="84" width="24" height="46" rx="8" fill="#7f1d1d" stroke="#450a0a" strokeWidth="2" />
                <path d="M40 82 Q63 76 86 82 L88 140 H38 Z" fill="#fffdf9" stroke="#d6d3d1" strokeWidth="1.5" />
                <path d="M62 84 H66 L68 118 L64 124 L60 118 Z" fill="#7f1d1d" />
                <path d="M84 96 L108 82 L114 68" stroke="#f4cfa8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="64" cy="54" r="24" fill="#f4cfa8" />
                <path d="M40 52 C40 24 88 22 88 52 C78 40 54 40 40 52 Z" fill="#1c1917" />
                <circle cx="74" cy="51" r="2.6" fill="#1c1917" />
                <path d="M69 62 Q75 66 80 61" fill="none" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 130 220" className="h-28 w-[68px]" aria-hidden="true">
                <ellipse cx="66" cy="210" rx="38" ry="7" fill="rgba(28,25,23,0.18)" />
                <rect x="52" y="148" width="11" height="54" rx="4" fill="#f4cfa8" />
                <rect x="70" y="148" width="11" height="54" rx="4" fill="#f4cfa8" />
                <rect x="52" y="182" width="11" height="20" fill="#ffffff" />
                <rect x="70" y="182" width="11" height="20" fill="#ffffff" />
                <ellipse cx="55" cy="204" rx="11" ry="5" fill="#1c1917" />
                <ellipse cx="73" cy="204" rx="11" ry="5" fill="#1c1917" />
                <path d="M44 120 H88 L96 154 H36 Z" fill="#1e293b" />
                <path d="M46 82 H86 L88 122 H44 Z" fill="#fffdf9" stroke="#d6d3d1" strokeWidth="1.5" />
                <path d="M64 84 H68 L70 110 L66 115 L62 110 Z" fill="#7f1d1d" />
                <rect x="82" y="84" width="22" height="40" rx="7" fill="#d97706" stroke="#92400e" strokeWidth="1.8" />
                <path d="M48 96 L28 112 L42 122" stroke="#f4cfa8" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="90" cy="54" r="13" fill="#1c1917" />
                <circle cx="65" cy="55" r="22" fill="#f4cfa8" />
                <path d="M43 52 C44 26 86 24 87 52 C76 42 54 42 43 52 Z" fill="#1c1917" />
                <circle cx="55" cy="53" r="2.5" fill="#1c1917" />
                <path d="M51 64 Q56 67 61 63" fill="none" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Right illustrated girl watching/reading the board */}
          <div className="pointer-events-none hidden shrink-0 lg:block lg:-ml-4 lg:pb-1">
            <svg
              viewBox="0 0 130 220"
              className="h-52 w-32"
              aria-hidden="true"
            >
              <ellipse cx="66" cy="210" rx="38" ry="7" fill="rgba(28,25,23,0.18)" />
              <g className="story-float-soft" style={{ animationDuration: "5.4s", animationDelay: "-2s" }}>
                {/* legs */}
                <rect x="52" y="148" width="11" height="54" rx="4" fill="#f4cfa8" />
                <rect x="70" y="148" width="11" height="54" rx="4" fill="#f4cfa8" />
                <rect x="52" y="182" width="11" height="20" fill="#ffffff" />
                <rect x="70" y="182" width="11" height="20" fill="#ffffff" />
                <ellipse cx="55" cy="204" rx="11" ry="5" fill="#1c1917" />
                <ellipse cx="73" cy="204" rx="11" ry="5" fill="#1c1917" />
                {/* skirt */}
                <path d="M44 120 H88 L96 154 H36 Z" fill="#1e293b" />
                {/* white shirt + maroon tie */}
                <path d="M46 82 H86 L88 122 H44 Z" fill="#fffdf9" stroke="#d6d3d1" strokeWidth="1.5" />
                <path d="M64 84 H68 L70 110 L66 115 L62 110 Z" fill="#7f1d1d" />
                {/* yellow backpack */}
                <rect x="82" y="84" width="22" height="40" rx="7" fill="#d97706" stroke="#92400e" strokeWidth="1.8" />
                {/* arm holding small notebook */}
                <path d="M48 96 L28 112 L42 122" stroke="#f4cfa8" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="34" y="114" width="18" height="22" rx="2" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" transform="rotate(-12 34 114)" />
                {/* ponytail & head facing left toward board */}
                <circle cx="90" cy="54" r="13" fill="#1c1917" />
                <circle cx="65" cy="55" r="22" fill="#f4cfa8" />
                <path d="M43 52 C44 26 86 24 87 52 C76 42 54 42 43 52 Z" fill="#1c1917" />
                <circle cx="55" cy="53" r="2.5" fill="#1c1917" />
                <path d="M51 64 Q56 67 61 63" fill="none" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Soft curved meadow bottom edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[#16a34a]/25" />
    </section>
  );
}
