"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MonitorPlay,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { HERO_SLIDES } from "@/data/school";
import { CampusVisual } from "@/components/ui/CampusVisual";
import { SchoolSceneIllustration } from "@/components/home/SchoolSceneIllustration";

const SLIDE_DURATION_MS = 6000;

const VISUAL_TONES: Array<"navy" | "crimson" | "gold"> = [
  "navy",
  "crimson",
  "gold",
];

// main hero carousel with illustrated school & moving bus on Slide 1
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
      <div className="mx-auto max-w-7xl px-4 pt-18 pb-16 sm:px-6 sm:pt-22 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left animated copy */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-[#7f1d1d] ring-1 ring-amber-200 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
                  CBSE 10+2 • Mirzapur • Est. 1998
                </span>

                <h1 className="mt-4 font-display text-[28px] font-bold leading-[1.15] tracking-tight text-[#7f1d1d] sm:text-4xl lg:text-[52px] lg:leading-[1.08]">
                  {slide.headline}
                </h1>

                <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-stone-600 sm:mt-4 sm:text-base lg:text-lg">
                  {slide.description}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <Link
                    href={slide.primaryCta.href}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#d97706] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#b45309] sm:px-6 sm:py-3.5"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-[#1c1917] transition hover:-translate-y-0.5 hover:border-[#7f1d1d] hover:text-[#7f1d1d] sm:px-6 sm:py-3.5"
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

          {/* Right animated layered school collage */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* back tilted accent card for depth */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, rotate: -4, scale: 0.96 }}
                animate={{ opacity: 1, rotate: -3, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute -inset-2 hidden rounded-3xl bg-amber-100/80 ring-1 ring-amber-200 sm:block"
              />

              {/* main animated showcase visual */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id + "-visual"}
                  initial={{ opacity: 0, x: 18, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -14, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="relative z-10 overflow-hidden rounded-2xl shadow-2xl shadow-stone-900/15 ring-4 ring-white sm:rounded-3xl"
                >
                  {index === 0 ? (
                    <SchoolSceneIllustration className="aspect-[16/10] w-full" />
                  ) : (
                    <CampusVisual
                      title={slide.visualTitle}
                      subtitle={slide.badge}
                      tone={VISUAL_TONES[index]}
                      iconName={index === 1 ? "monitor" : "bed"}
                      showPlaceholderHint={false}
                      className="aspect-[16/10] w-full"
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* floating animated emblem badge (top-right) */}
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness: 200 }}
                className="absolute -top-4 -right-2 z-20 flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-stone-200 sm:-top-5 sm:-right-4 sm:h-16 sm:w-16"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/snps-logo.png"
                  alt="SNPS Crest"
                  className="h-full w-full object-contain"
                />
              </motion.div>

              {/* floating compact highlight card (bottom-left) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-4 left-3 z-20 flex items-center gap-2.5 rounded-2xl border border-stone-200 bg-white px-3.5 py-2.5 shadow-xl sm:-bottom-5 sm:left-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7f1d1d] text-amber-300">
                  {index === 0 ? (
                    <GraduationCap className="h-4 w-4" />
                  ) : index === 1 ? (
                    <MonitorPlay className="h-4 w-4" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#1c1917]">
                    {index === 0
                      ? "Nursery to 10+2"
                      : index === 1
                        ? "Smart Classes"
                        : "Safe Hostel"}
                  </p>
                  <p className="text-[10.5px] text-stone-500">
                    {index === 0
                      ? "CBSE All India Scheme"
                      : index === 1
                        ? "Digital & Lab Learning"
                        : "24×7 Supervised Care"}
                  </p>
                </div>
              </motion.div>

              {/* compact secondary badge (bottom-right, desktop) */}
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.42, duration: 0.45 }}
                className="absolute -bottom-4 right-4 z-20 hidden items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 shadow-lg sm:flex"
              >
                {index % 2 === 0 ? (
                  <Trophy className="h-4 w-4 text-[#b45309]" />
                ) : (
                  <BookOpen className="h-4 w-4 text-[#b45309]" />
                )}
                <span className="text-[11px] font-bold text-[#7f1d1d]">
                  28+ Years Legacy
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
