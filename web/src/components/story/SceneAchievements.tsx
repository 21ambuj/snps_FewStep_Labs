"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, FileText, Pin, Star } from "lucide-react";
import { STATS, TESTIMONIALS } from "@/data/school";
import { useSiteStore } from "@/lib/store";
import { AnimatedCounter } from "@/components/ui/MotionPrimitives";

export function SceneAchievements() {
  const { notices } = useSiteStore();
  const pinnedNotices = notices
    .filter((n) => n.isPublished)
    .sort((a, b) => Number(Boolean(b.isUrgent)) - Number(Boolean(a.isUrgent)) || Number(b.isPinned) - Number(a.isPinned))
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
              {/* wooden roof overhang */}
              <div className="mx-auto h-5 w-[104%] -translate-x-[2%] rounded-t-xl bg-[#450a0a] shadow-md" />
              {/* cork board frame */}
              <div className="rounded-b-xl border-[10px] border-[#78350f] bg-[#d6b286] p-4 shadow-2xl sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#78350f]/30 pb-2">
                  <span className="font-display text-sm font-bold tracking-wider text-[#450a0a] uppercase">
                    Campus Noticeboard
                  </span>
                  <span className="rounded-full bg-[#7f1d1d] px-2.5 py-0.5 text-[10px] font-bold text-amber-200 uppercase">
                    Live
                  </span>
                </div>

                <div className="space-y-3">
                  {pinnedNotices.map((n, i) => (
                    <Link
                      key={n.id}
                      href="/notices"
                      className={`block rounded-sm bg-[#fffdf7] p-3.5 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg ${
                        i === 0 ? "-rotate-1" : i === 1 ? "rotate-[0.7deg]" : "-rotate-[0.5deg]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                        <span className="inline-flex items-center gap-1 text-[#7f1d1d] uppercase">
                          <Pin className="h-3 w-3 text-[#d97706]" />
                          {n.isUrgent ? "Urgent Alert" : n.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-stone-500">
                          <Calendar className="h-3 w-3" />
                          {n.date}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold leading-snug text-[#1c1917]">
                        {n.title}
                      </p>
                      {n.pdfLabel && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#b45309]">
                          <FileText className="h-3 w-3" />
                          Circular Attached
                        </p>
                      )}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/notices"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#450a0a] underline underline-offset-4 hover:text-[#7f1d1d]"
                >
                  Open Full Notice Board
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              {/* wooden support posts */}
              <div className="flex justify-between px-12">
                <div className="h-10 w-4 bg-[#5c2b10]" />
                <div className="h-10 w-4 bg-[#5c2b10]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
