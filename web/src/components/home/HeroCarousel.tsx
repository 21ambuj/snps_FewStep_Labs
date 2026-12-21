"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HERO_SLIDES, SCHOOL } from "@/data/school";
import { CampusVisual } from "@/components/ui/CampusVisual";

const SLIDE_DURATION_MS = 6500;

const BG_THEMES = {
  navy: "from-[#061612] via-[#0c231e] to-[#174036]",
  crimson: "from-[#170f0b] via-[#2c1911] to-[#0c231e]",
  gold: "from-[#071915] via-[#1c261f] to-[#3c2d10]",
};

const TAB_LABELS = ["01 Campus", "02 Learning", "03 Hostel"];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [campusId, setCampusId] = useState<string>(SCHOOL.campuses[0].id);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((curr) => (curr + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(id);
  }, [paused, index]);

  const slide = HERO_SLIDES[index];
  const activeCampus =
    SCHOOL.campuses.find((c) => c.id === campusId) ?? SCHOOL.campuses[0];

  const prev = () =>
    setIndex((curr) => (curr - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setIndex((curr) => (curr + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative overflow-hidden bg-navy-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="S.N. Public School highlights"
    >
      {/* ambient backdrop */}
      <div
        className={`absolute inset-0 bg-gradient-to-br transition-colors duration-700 ${BG_THEMES[slide.tone]}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-heritage-texture" />
      <div className="pointer-events-none absolute -top-28 -right-20 h-[28rem] w-[28rem] rounded-full bg-crimson-600/22 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-6rem] h-80 w-80 rounded-full bg-amber-500/12 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16 lg:pb-10">
        {/* top hairline status bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 font-semibold text-emerald-300 ring-1 ring-emerald-400/25">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Admissions Open • {SCHOOL.academicSession}
            </span>
            <span className="hidden text-slate-300 sm:inline">
              CBSE 10+2 • Founded June 1998
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:+91${SCHOOL.phones[0]}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-3 py-1 font-medium text-slate-200 ring-1 ring-white/15 transition hover:bg-white/15"
            >
              <Phone className="h-3 w-3 text-amber-300" />
              {SCHOOL.phones[0]}
            </a>
            <Link
              href="/notices"
              className="hidden items-center gap-1 rounded-full bg-white/8 px-3 py-1 font-medium text-amber-200 ring-1 ring-white/15 transition hover:bg-white/15 sm:inline-flex"
            >
              <Bell className="h-3 w-3" />
              Circulars
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* left copy */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-amber-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {slide.eyebrow}
                </div>

                <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
                  {slide.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {slide.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={slide.primaryCta.href}
                    className="group inline-flex items-center gap-2 rounded-2xl bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-red-950/40 transition hover:-translate-y-0.5 hover:bg-crimson-500"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/18"
                  >
                    {slide.secondaryCta.label}
                    <ArrowUpRight className="h-4 w-4 opacity-80" />
                  </Link>
                </div>

                {/* quick action mini dock */}
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  {[
                    { label: "Fee & Timeline", href: "/admissions", icon: GraduationCap },
                    { label: "Hostel Wing", href: "/campus#hostel", icon: BedDouble },
                    { label: "CBSE Disclosure", href: "/about#disclosure", icon: ShieldCheck },
                  ].map((chip) => (
                    <Link
                      key={chip.label}
                      href={chip.href}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-amber-300/40 hover:bg-white/10 hover:text-white"
                    >
                      <chip.icon className="h-3.5 w-3.5 text-amber-300" />
                      {chip.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* right interactive showcase */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* floating top badge */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-200 ring-1 ring-white/15 backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                  {slide.badge}
                </span>
                <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                  {String(index + 1).padStart(2, "0")} / 0{HERO_SLIDES.length}
                </span>
              </div>

              {/* main visual card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id + "-card"}
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-3xl bg-white/10 p-2 shadow-2xl shadow-black/40 ring-1 ring-white/20 backdrop-blur-md"
                >
                  <CampusVisual
                    title={slide.visualTitle}
                    subtitle={slide.visualSubtitle}
                    tone={slide.tone}
                    iconName={
                      index === 0 ? "building" : index === 1 ? "monitor" : "bed"
                    }
                    badge="Add Official Photo"
                    className="aspect-[16/11] rounded-2xl"
                  />
                </motion.div>
              </AnimatePresence>

              {/* interactive campus switcher card tucked underneath */}
              <div className="mt-3 rounded-2xl border border-white/15 bg-navy-950/70 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    Choose Campus
                  </span>
                  <div className="flex rounded-lg bg-white/10 p-0.5 text-[11px]">
                    {SCHOOL.campuses.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCampusId(c.id)}
                        className={`rounded-md px-2.5 py-1 font-semibold transition ${
                          campusId === c.id
                            ? "bg-amber-400 text-navy-950 shadow-xs"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {c.id === "musaffarganj" ? "Musaffarganj" : "Lohandi"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-white">
                      {activeCampus.name}
                    </p>
                    <p className="truncate text-xs text-slate-300">
                      {activeCampus.label} • {activeCampus.timings}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={`tel:+91${activeCampus.phone}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 hover:bg-white/20"
                    >
                      <Phone className="h-3 w-3 text-amber-300" />
                      Call
                    </a>
                    <Link
                      href="/admissions#enquiry"
                      className="inline-flex items-center gap-1 rounded-lg bg-crimson-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-crimson-500"
                    >
                      Visit
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* slide tabs with live progress bar + controls */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid flex-1 grid-cols-3 gap-3 sm:max-w-lg">
            {HERO_SLIDES.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group text-left"
                >
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                    {active && !paused ? (
                      <motion.div
                        key={`bar-${index}-${paused}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: SLIDE_DURATION_MS / 1000,
                          ease: "linear",
                        }}
                        className="h-full bg-amber-400"
                      />
                    ) : (
                      <div
                        className={`h-full transition-all ${
                          active ? "w-full bg-amber-400" : "w-0 bg-white/50 group-hover:w-1/2"
                        }`}
                      />
                    )}
                  </div>
                  <span
                    className={`mt-2 block text-[11px] font-semibold tracking-wide transition ${
                      active ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {TAB_LABELS[i]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <a
              href="#stats"
              className="hidden items-center gap-1 text-xs text-slate-400 transition hover:text-amber-300 md:inline-flex"
            >
              Scroll to explore
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/20"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
