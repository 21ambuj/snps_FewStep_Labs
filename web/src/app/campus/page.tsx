"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { CORE_FACILITIES, PRESS_EVENTS } from "@/data/school";
import {
  FadeUp,
  PageHeroBanner,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { CampusVisual, VisualIcon } from "@/components/ui/CampusVisual";

const CATEGORIES = ["All", "Academics", "Technology", "Care & Safety", "Co-Curricular", "Residential"];

const HOSTEL_ROUTINE = [
  { time: "5:30 AM", activity: "Wake-up, Morning Drill & Yoga" },
  { time: "7:00 AM", activity: "Nutritious Breakfast & School Assembly" },
  { time: "8:00 AM – 2:00 PM", activity: "Regular Academic Classes & Labs" },
  { time: "2:30 PM", activity: "Lunch & Short Rest Hour" },
  { time: "4:30 PM", activity: "Supervised Sports & Physical Fitness" },
  { time: "6:00 PM", activity: "Evening Supervised Study & Doubt Solving" },
  { time: "8:15 PM", activity: "Dinner & Lights-Out Discipline" },
];

export default function CampusPage() {
  const [category, setCategory] = useState("All");

  const visibleFacilities =
    category === "All"
      ? CORE_FACILITIES
      : CORE_FACILITIES.filter((f) => f.category === category);

  return (
    <div>
      <PageHeroBanner
        eyebrow="Campus, Facilities & Hostel"
        title="Safe, Modern Spaces Built for Student Growth"
        description="Explore academic amenities, digital education, student wellness, residential hostel living, and annual campus highlights across Musaffarganj & Lohandi."
        badge="2 Campuses • Mirzapur"
      />

      {/* Filterable Facilities Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Infrastructure"
              title="School Facilities"
              description="Verified amenities from snpschool.com alongside marked slots for additional campus details."
            />
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    category === cat
                      ? "bg-navy-900 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleFacilities.map((facility, idx) => (
              <FadeUp key={facility.id} delay={idx * 0.04}>
                <article
                  id={facility.id}
                  className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <CampusVisual
                    title={facility.title}
                    subtitle={`Drop photo in /public/images/facilities/${facility.id}.jpg`}
                    tone={facility.tone}
                    iconName={facility.iconName}
                    badge={facility.category}
                    className="aspect-[16/7] w-full"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <VisualIcon
                          name={facility.iconName}
                          className="h-5 w-5 text-crimson-600"
                        />
                        <h3 className="font-display text-xl font-bold text-slate-900">
                          {facility.title}
                        </h3>
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                        {facility.tag}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {facility.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {facility.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Residential Hostel Section */}
      <section id="hostel" className="scroll-mt-24 bg-navy-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <FadeUp className="lg:col-span-6">
              <SectionHeading
                eyebrow="Residential Wing"
                title="Hostel Life: Safe, Structured & Caring"
                description="Designed to give students a disciplined, balanced daily routine with personal attention, evening study mentorship, and health monitoring."
                light
              />
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { icon: BedDouble, title: "Clean Quarters", text: "Disciplined dorms [Confirm capacity]" },
                  { icon: Utensils, title: "Balanced Meals", text: "Hygienic veg dining [Confirm menu]" },
                  { icon: ShieldCheck, title: "24×7 Supervision", text: "Dedicated wardens & medical care" },
                ].map((box) => (
                  <div
                    key={box.title}
                    className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/15"
                  >
                    <box.icon className="h-5 w-5 text-amber-400" />
                    <h3 className="mt-3 font-display text-sm font-bold text-white">
                      {box.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300">{box.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/admissions#enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-5 py-3 text-sm font-semibold text-white hover:bg-crimson-500"
                >
                  Enquire About Hostel Seats
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/20"
                >
                  Schedule Hostel Visit
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-6">
              <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/15 backdrop-blur-sm sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-white">
                    Sample Daily Hostel Routine
                  </h3>
                  <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    Update Timings
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  {HOSTEL_ROUTINE.map((slot) => (
                    <div
                      key={slot.time}
                      className="flex items-center gap-4 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
                    >
                      <span className="inline-flex w-32 shrink-0 items-center gap-1.5 text-xs font-semibold text-amber-300 tabular-nums">
                        <Clock className="h-3.5 w-3.5" />
                        {slot.time}
                      </span>
                      <span className="text-sm text-slate-100">
                        {slot.activity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Press & Annual Highlights */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Press & Events"
            title="Celebrations, Athletics & Student Achievements"
          />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PRESS_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-semibold text-red-700">
                    {ev.category}
                  </span>
                  <span className="text-slate-500">{ev.date}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                  {ev.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {ev.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
