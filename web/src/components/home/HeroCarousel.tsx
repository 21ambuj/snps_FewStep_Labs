"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/school";
import { CampusVisual } from "@/components/ui/CampusVisual";

const SLIDE_DURATION_MS = 6000;

const VISUAL_TONES: Array<"navy" | "crimson" | "gold"> = [
  "navy",
  "crimson",
  "gold",
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((curr) => (curr + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(id);
  }, [paused]);

  const slide = HERO_SLIDES[index];
  const prev = () =>
    setIndex((curr) => (curr - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setIndex((curr) => (curr + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative overflow-hidden border-b border-stone-200 bg-white text-[#1c1917]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="S.N. Public School highlights"
    >
      <div className="mx-auto max-w-7xl px-4 pt-18 pb-10 sm:px-6 sm:pt-22 sm:pb-14 lg:px-8 lg:pt-24 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Copy */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-[#7f1d1d] ring-1 ring-amber-200 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
                  CBSE 10+2 • Mirzapur • Est. 1998
                </span>

                <h1 className="mt-4 font-display text-[28px] font-bold leading-[1.16] tracking-tight text-[#7f1d1d] sm:text-4xl lg:text-[52px] lg:leading-[1.08]">
                  {slide.headline}
                </h1>

                <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-stone-600 sm:mt-4 sm:text-base lg:text-lg">
                  {slide.description}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <Link
                    href={slide.primaryCta.href}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#d97706] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#b45309] sm:px-6 sm:py-3.5"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-[#1c1917] transition hover:border-[#7f1d1d] hover:text-[#7f1d1d] sm:px-6 sm:py-3.5"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Minimal slide controls */}
            <div className="mt-7 flex items-center justify-between gap-4 sm:mt-9 sm:justify-start">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Slide ${i + 1}: ${s.visualTitle}`}
                    className={`h-2 rounded-full transition-all ${
                      i === index
                        ? "w-8 bg-[#7f1d1d]"
                        : "w-2 bg-stone-300 hover:bg-stone-400"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-[#7f1d1d] hover:text-[#7f1d1d]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-[#7f1d1d] hover:text-[#7f1d1d]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Showcase Visual */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id + "-visual"}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <CampusVisual
                  title={slide.visualTitle}
                  subtitle={slide.badge}
                  tone={VISUAL_TONES[index]}
                  iconName={
                    index === 0 ? "building" : index === 1 ? "monitor" : "bed"
                  }
                  showPlaceholderHint={false}
                  className="aspect-[16/10] w-full rounded-2xl shadow-xl shadow-stone-900/10 sm:rounded-3xl"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
