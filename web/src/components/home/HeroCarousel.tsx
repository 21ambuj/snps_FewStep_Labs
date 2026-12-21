"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { HERO_SLIDES } from "@/data/school";
import { CampusVisual } from "@/components/ui/CampusVisual";

const SLIDE_DURATION_MS = 6000;

const SLIDE_BACKDROPS = [
  "from-[#450a0a] via-[#7f1d1d] to-[#991b1b]",
  "from-[#3b0a0a] via-[#6b1414] to-[#7f1d1d]",
  "from-[#450a0a] via-[#781d1d] to-[#b45309]",
];

const VISUAL_TONES: Array<"navy" | "crimson" | "gold"> = [
  "navy",
  "crimson",
  "gold",
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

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
      className="relative overflow-hidden text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="S.N. Public School highlights"
    >
      {/* vibrant animated gradient backdrop */}
      <div
        className={`absolute inset-0 bg-gradient-to-br transition-all duration-700 ${SLIDE_BACKDROPS[index]}`}
      />

      {/* softly drifting color glow orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 28, -12, 0], y: [0, -18, 16, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -right-16 h-96 w-96 rounded-full bg-amber-400/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -24, 18, 0], y: [0, 20, -14, 0], scale: [1, 0.95, 1.1, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-cyan-300/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { opacity: [0.18, 0.34, 0.18] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 left-1/3 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-14 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left clean animated copy */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200 ring-1 ring-white/25 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  CBSE 10+2 • Mirzapur • Est. 1998
                </span>

                <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                  {slide.headline}
                </h1>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-100 sm:text-lg">
                  {slide.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={slide.primaryCta.href}
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#d97706] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#b45309]"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/12 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/22"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Minimal slide controls */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Slide ${i + 1}: ${s.visualTitle}`}
                    className={`h-2 rounded-full transition-all ${
                      i === index
                        ? "w-9 bg-amber-400"
                        : "w-2 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/20 transition hover:bg-white/25"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/20 transition hover:bg-white/25"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right gently floating colorful showcase visual */}
          <div className="lg:col-span-6">
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-3xl bg-white/12 p-2 shadow-2xl shadow-slate-950/35 ring-1 ring-white/25 backdrop-blur-md"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id + "-visual"}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CampusVisual
                    title={slide.visualTitle}
                    subtitle={slide.badge}
                    tone={VISUAL_TONES[index]}
                    iconName={
                      index === 0 ? "building" : index === 1 ? "monitor" : "bed"
                    }
                    showPlaceholderHint={false}
                    className="aspect-[16/11] w-full rounded-2xl"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
