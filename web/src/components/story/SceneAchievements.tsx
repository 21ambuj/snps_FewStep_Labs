"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, FileText, Star } from "lucide-react";
import { STATS, TESTIMONIALS } from "@/data/school";
import { useSiteStore } from "@/lib/store";
import { AnimatedCounter } from "@/components/ui/MotionPrimitives";

function formatNoticeDate(iso: string) {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const m = Math.max(0, Math.min(11, Number(parts[1]) - 1));
  return `${parts[2]} ${months[m]} ${parts[0]}`;
}

export function SceneAchievements() {
  const { notices } = useSiteStore();
  const topNotices = notices
    .filter((n) => n.isPublished)
    .sort(
      (a, b) =>
        Number(Boolean(b.isUrgent)) - Number(Boolean(a.isUrgent)) ||
        Number(b.isPinned) - Number(a.isPinned) ||
        b.date.localeCompare(a.date)
    )
    .slice(0, 3);

  return (
    <section
      id="scene-achievements"
      data-scene="achievements"
      className="relative overflow-hidden bg-gradient-to-b from-[#fef3c7] via-[#fde68a]/65 to-[#7f1d1d] py-16 text-[#1c1917] sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Open Milestones + Parent Voice */}
          <div data-story="achievements-left" className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#7f1d1d] uppercase">
              Chapter 04 • Milestones &amp; Trust
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#450a0a] sm:text-4xl lg:text-5xl">
              Decades of Discipline &amp; Results
            </h2>

            {/* Open hairline numbers strip — no boxed cards */}
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#7f1d1d]/20 py-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-bold text-[#7f1d1d] sm:text-4xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#450a0a] sm:text-sm">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Parent testimonial woven directly into the golden courtyard */}
            <div className="mt-7">
              <div className="flex items-center gap-1 text-[#b45309]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#d97706] text-[#d97706]" />
                ))}
              </div>
              <p className="mt-2.5 max-w-lg font-display text-base italic leading-relaxed text-[#450a0a] sm:text-lg">
                “{TESTIMONIALS[0].quote}”
              </p>
              <p className="mt-2 text-xs font-bold text-[#7f1d1d]">
                — {TESTIMONIALS[0].author}
              </p>
            </div>
          </div>

          {/* Illustrated Wooden Campus Noticeboard — LIVE synced with /admin! */}
          <div data-story="noticeboard-art" className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              {/* wooden roof overhang with gold nameplate */}
              <div className="relative mx-auto flex h-7 w-[104%] -translate-x-[2%] items-center justify-center rounded-t-xl bg-gradient-to-b from-[#5c1616] to-[#3b0a0a] shadow-md">
                <span className="h-1.5 w-20 rounded-full bg-[#fbbf24]/80" />
              </div>

              {/* cork board frame */}
              <div
                className="relative rounded-b-xl border-[6px] border-[#78350f] p-3.5 shadow-2xl sm:border-[10px] sm:p-6"
                style={{
                  backgroundImage:
                    "linear-gradient(155deg, #cfa572 0%, #bd8d56 100%)",
                }}
              >
                {/* subtle brass corner studs */}
                <span className="pointer-events-none absolute top-2 left-2 h-2 w-2 rounded-full bg-[#fde68a] shadow-xs" />
                <span className="pointer-events-none absolute top-2 right-2 h-2 w-2 rounded-full bg-[#fde68a] shadow-xs" />

                <div className="mb-5 flex items-center justify-between border-b border-[#5c2b10]/30 pb-2.5">
                  <span className="font-display text-sm font-bold tracking-wider text-[#3b0a0a] uppercase">
                    Campus Noticeboard
                  </span>
                  <span className="rounded-full bg-[#7f1d1d] px-2.5 py-0.5 text-[10px] font-bold text-amber-200 uppercase shadow-xs">
                    Live Updates
                  </span>
                </div>

                <div className="space-y-4">
                  {topNotices.map((n, i) => {
                    const thumbColor = n.isUrgent
                      ? "bg-[#dc2626] ring-[#7f1d1d]"
                      : n.isPinned
                        ? "bg-[#d97706] ring-[#78350f]"
                        : "bg-[#0f766e] ring-[#134e4a]";

                    return (
                      <Link
                        key={n.id}
                        href="/notices"
                        className={`relative block rounded-md border border-stone-200/80 bg-[#fffdf7] px-4 pt-4 pb-3.5 shadow-[0_6px_14px_rgba(41,37,36,0.22)] transition duration-200 hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_10px_20px_rgba(41,37,36,0.28)] ${
                          i === 0
                            ? "-rotate-[0.9deg]"
                            : i === 1
                              ? "rotate-[0.8deg]"
                              : "-rotate-[0.4deg]"
                        }`}
                      >
                        {/* decorative thumbtack dot at top center */}
                        <span
                          aria-hidden="true"
                          className={`absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full shadow-md ring-2 ${thumbColor}`}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-bold">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {n.isUrgent ? (
                              <span className="rounded-full bg-[#b91c1c] px-2.5 py-0.5 text-white uppercase">
                                Urgent
                              </span>
                            ) : n.isPinned ? (
                              <span className="rounded-full bg-[#d97706] px-2.5 py-0.5 text-white uppercase">
                                Important
                              </span>
                            ) : null}
                            <span className="rounded-full bg-stone-100 px-2 py-0.5 font-semibold text-stone-700">
                              {n.category}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-[#7f1d1d] ring-1 ring-amber-200/80">
                            <Calendar className="h-3 w-3 text-[#d97706]" />
                            {formatNoticeDate(n.date)}
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-bold leading-snug text-[#1c1917]">
                          {n.title}
                        </p>

                        {n.pdfLabel && (
                          <p className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#b45309]">
                            <FileText className="h-3 w-3" />
                            Circular Attached
                          </p>
                        )}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href="/notices"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#450a0a] px-3.5 py-2 text-xs font-bold text-amber-200 shadow-sm transition hover:bg-[#7f1d1d]"
                >
                  Open Full Notice Board
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              {/* wooden support posts */}
              <div className="flex justify-between px-12">
                <div className="h-10 w-4 bg-[#5c2b10] shadow-inner" />
                <div className="h-10 w-4 bg-[#5c2b10] shadow-inner" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
