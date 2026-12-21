"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  FileText,
  MapPin,
  Phone,
  Pin,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  CORE_FACILITIES,
  MESSAGES,
  PRESS_EVENTS,
  SCHOOL,
  STATS,
  TESTIMONIALS,
} from "@/data/school";
import { useSiteStore } from "@/lib/store";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { NoticeTicker } from "@/components/home/NoticeTicker";
import {
  AnimatedCounter,
  FadeUp,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { CampusVisual, VisualIcon } from "@/components/ui/CampusVisual";

export default function HomePage() {
  const { notices, gallery } = useSiteStore();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const latestNotices = notices
    .filter((n) => n.isPublished)
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned))
    .slice(0, 4);

  const bentoGallery = gallery.slice(0, 4);

  return (
    <div className="overflow-x-clip">
      <div className="relative">
        <div className="absolute inset-x-0 top-3 z-20">
          <NoticeTicker overlay />
        </div>
        <HeroCarousel />
      </div>

      <section id="stats" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-8 lg:grid-cols-4 lg:gap-8">
            {STATS.map((stat, idx) => {
              const accents = [
                "text-[#1e293b] border-t-[#d97706]",
                "text-[#1e293b] border-t-[#1e293b]",
                "text-[#b45309] border-t-[#d97706]",
                "text-[#1e293b] border-t-[#1e293b]",
              ];
              return (
                <div
                  key={stat.label}
                  className={`relative flex flex-col border-t-4 pt-4 ${accents[idx % accents.length]}`}
                >
                  <div className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#1c1917]">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 text-xs text-stone-500">{stat.detail}</div>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </section>

      {/* director note, vision and mission */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Director Portrait Card */}
            <FadeUp className="lg:col-span-5">
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <CampusVisual
                  title="Mr. J.N. Singh"
                  subtitle="Founder & Director • Rtd. Military Officer (Drop portrait in /public/images/director.jpg)"
                  tone="navy"
                  iconName="shield"
                  badge="Founded June 1998"
                  className="aspect-[4/3] w-full flex-1"
                />
                <div className="bg-navy-900 px-6 py-4 text-white">
                  <p className="font-display text-lg font-bold">
                    {MESSAGES.director.name}
                  </p>
                  <p className="text-xs text-amber-300">
                    {MESSAGES.director.title}
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Message + Vision/Mission */}
            <FadeUp delay={0.1} className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold tracking-wider text-[#1e293b] uppercase">
                  <Quote className="h-3.5 w-3.5" />
                  {MESSAGES.director.role}
                </div>
                <blockquote className="mt-4 font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">
                  “{MESSAGES.director.quote}”
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {MESSAGES.director.paragraphs[0]}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-600 transition hover:text-crimson-700"
                  >
                    Read Full Story &amp; CBSE Disclosure
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-white">
                  <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                    Our Vision
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {MESSAGES.vision}
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-6 text-slate-900">
                  <p className="text-xs font-semibold tracking-wider text-crimson-700 uppercase">
                    Our Mission
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {MESSAGES.mission}
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="relative bg-gradient-to-b from-amber-50/45 via-white to-[#fafaf9] py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-paper-texture" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Campus & Facilities"
              title="Built for Focused Learning & Holistic Growth"
              description="Core amenities from S.N. Public School upgraded into a clean, easy-to-browse experience."
            />
            <Link
              href="/campus"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-crimson-200 hover:text-crimson-600"
            >
              Explore All Facilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_FACILITIES.slice(0, 6).map((facility, idx) => {
              const iconThemes = [
                "bg-[#1e293b] text-white",
                "bg-[#d97706] text-white",
                "bg-[#1e293b] text-amber-200",
                "bg-[#334155] text-white",
                "bg-[#b45309] text-white",
                "bg-[#1e293b] text-white",
              ];
              return (
                <FadeUp key={facility.id} delay={idx * 0.05}>
                  <Link
                    href={`/campus#${facility.id}`}
                    className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-sm transition group-hover:scale-105 ${iconThemes[idx % iconThemes.length]}`}
                      >
                        <VisualIcon name={facility.iconName} className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-semibold text-stone-600">
                        {facility.category}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#1c1917] transition group-hover:text-[#1e293b]">
                      {facility.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
                      {facility.summary}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#b45309]">
                      Learn more
                      <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Latest Notices */}
            <FadeUp className="lg:col-span-5">
              <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-crimson-600 uppercase">
                      Live Board
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Latest Notices
                    </h2>
                  </div>
                  <Link
                    href="/notices"
                    className="text-xs font-semibold text-crimson-600 hover:underline"
                  >
                    View all →
                  </Link>
                </div>

                <div className="mt-5 flex-1 space-y-3">
                  {latestNotices.map((notice) => (
                    <Link
                      key={notice.id}
                      href="/notices"
                      className="group block rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-crimson-200 hover:bg-white hover:shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-[#1e293b]">
                          {notice.isPinned && <Pin className="h-2.5 w-2.5" />}
                          {notice.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                          <Calendar className="h-3 w-3" />
                          {notice.date}
                        </span>
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-slate-900 transition group-hover:text-crimson-600">
                        {notice.title}
                      </h3>
                      {notice.pdfLabel && (
                        <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                          <FileText className="h-3 w-3 text-crimson-500" />
                          PDF Circular Attached
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </FadeUp>

            {/* Bento Gallery Snapshot */}
            <FadeUp delay={0.1} className="lg:col-span-7">
              <div className="flex h-full flex-col">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-crimson-600 uppercase">
                      Campus Life
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                      Inside S.N. Public School
                    </h2>
                  </div>
                  <Link
                    href="/gallery"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-crimson-600 hover:text-crimson-700"
                  >
                    Full Gallery
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                  {bentoGallery.map((item, idx) => (
                    <Link
                      key={item.id}
                      href="/gallery"
                      className={`group overflow-hidden rounded-2xl shadow-sm ${
                        idx === 0 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <CampusVisual
                        title={item.title}
                        subtitle={item.location}
                        tone={item.tone}
                        iconName={item.iconName}
                        imageUrl={item.imageUrl}
                        badge={item.album}
                        className={
                          idx === 0
                            ? "aspect-[21/9] w-full"
                            : "aspect-[4/3] w-full"
                        }
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Testimonials */}
            <FadeUp className="lg:col-span-6">
              <SectionHeading
                eyebrow="Parent Voices"
                title="Trusted by Families Across Mirzapur"
                light
              />
              <div className="mt-8 rounded-3xl bg-white/5 p-6 ring-1 ring-white/15 backdrop-blur-sm sm:p-8">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: TESTIMONIALS[activeTestimonial].rating }).map(
                    (_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    )
                  )}
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-slate-100 sm:text-lg">
                  “{TESTIMONIALS[activeTestimonial].quote}”
                </blockquote>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div>
                    <div className="font-display text-sm font-bold text-white">
                      {TESTIMONIALS[activeTestimonial].author}
                    </div>
                    <div className="text-xs text-amber-300">
                      {TESTIMONIALS[activeTestimonial].relation}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {TESTIMONIALS.map((t, i) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTestimonial(i)}
                        aria-label={`View testimonial ${i + 1}`}
                        className={`h-2.5 rounded-full transition-all ${
                          i === activeTestimonial
                            ? "w-7 bg-amber-400"
                            : "w-2.5 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* News & Events */}
            <FadeUp delay={0.1} className="lg:col-span-6">
              <SectionHeading
                eyebrow="News & Events"
                title="Moments That Define Our Year"
                light
              />
              <div className="mt-8 space-y-4">
                {PRESS_EVENTS.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/10"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 font-semibold text-amber-300">
                        {ev.category}
                      </span>
                      <span className="text-slate-400">{ev.date}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-white">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">{ev.summary}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] p-8 text-white shadow-xl sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-amber-200 ring-1 ring-white/20">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admissions Open • Session {SCHOOL.academicSession}
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Ready to Give Your Child a Disciplined, Future-Ready Start?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-amber-50 sm:text-base">
                  Submit our quick 2-step online enquiry in under 60 seconds or
                  schedule a campus visit at Musaffarganj or Lohandi, Mirzapur.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/admissions#enquiry"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-50"
                  >
                    Start Admission Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`tel:+91${SCHOOL.phones[0]}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
                  >
                    <Phone className="h-4 w-4" />
                    Call {SCHOOL.phones[0]}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {SCHOOL.campuses.map((campus) => (
                  <div
                    key={campus.id}
                    className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/15 backdrop-blur-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-bold text-white">
                          {campus.name}
                        </p>
                        <p className="text-xs text-amber-200">{campus.label}</p>
                      </div>
                      <MapPin className="h-4 w-4 shrink-0 text-amber-300" />
                    </div>
                    <p className="mt-2 text-xs text-white/80">{campus.address}</p>
                    <p className="mt-1 text-xs font-medium text-white">
                      Helpline: +91 {campus.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
