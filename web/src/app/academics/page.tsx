"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Download,
  GraduationCap,
} from "lucide-react";
import {
  ACADEMIC_CALENDAR,
  ACADEMIC_WINGS,
  EXAM_SYSTEM_STEPS,
  SCHOOL,
} from "@/data/school";
import {
  FadeUp,
  PageHeroBanner,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { Modal } from "@/components/ui/Modal";

const CALENDAR_BADGE = {
  Academic: "bg-blue-50 text-blue-700",
  Exam: "bg-red-50 text-red-700",
  Holiday: "bg-emerald-50 text-emerald-700",
  Event: "bg-amber-50 text-amber-800",
};

export default function AcademicsPage() {
  const [activeWingId, setActiveWingId] = useState(ACADEMIC_WINGS[0].id);
  const [calendarFilter, setCalendarFilter] = useState("All");
  const [prospectusModal, setProspectusModal] = useState<string | null>(null);

  const activeWing =
    ACADEMIC_WINGS.find((w) => w.id === activeWingId) ?? ACADEMIC_WINGS[0];

  const filteredCalendar =
    calendarFilter === "All"
      ? ACADEMIC_CALENDAR
      : ACADEMIC_CALENDAR.filter((c) => c.type === calendarFilter);

  return (
    <div>
      <PageHeroBanner
        eyebrow="Academics & Curriculum"
        title="Structured CBSE 10+2 Learning Pathways"
        description={`From joyful Pre-Primary discovery to board readiness in Senior Secondary, S.N. Public School follows the ${SCHOOL.board} ${SCHOOL.curriculumScheme}.`}
        badge={SCHOOL.ageGroup}
      >
        <button
          type="button"
          onClick={() => setProspectusModal("Academic Prospectus 2026–27")}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-amber-400"
        >
          <Download className="h-4 w-4" />
          Prospectus (PDF)
        </button>
      </PageHeroBanner>

      {/* Interactive Wing Selector */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic Wings"
            title="Select a Wing to Explore Curriculum"
            description="Interactive breakdown from Playgroup through Class XII."
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {ACADEMIC_WINGS.map((wing) => {
              const active = wing.id === activeWingId;
              return (
                <button
                  key={wing.id}
                  type="button"
                  onClick={() => setActiveWingId(wing.id)}
                  className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-navy-900 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-crimson-200 hover:text-crimson-600"
                  }`}
                >
                  {wing.label}
                  <span
                    className={`ml-2 text-xs ${
                      active ? "text-amber-300" : "text-slate-400"
                    }`}
                  >
                    {wing.classes}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWing.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-crimson-700">
                      {activeWing.classes}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {activeWing.age}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                    {activeWing.focus}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {activeWing.summary}
                  </p>
                  <div className="mt-6 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-900 uppercase">
                      <GraduationCap className="h-4 w-4 text-amber-700" />
                      Pedagogy Approach
                    </div>
                    <p className="mt-1.5 text-sm text-amber-950/80">
                      {activeWing.pedagogy}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/admissions#enquiry"
                      className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-crimson-700"
                    >
                      Enquire for {activeWing.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setProspectusModal(`${activeWing.label} Syllabus PDF`)
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Download className="h-4 w-4" />
                      Syllabus Sheet
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-full rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200/70">
                    <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                      <BookOpen className="h-5 w-5 text-crimson-600" />
                      Key Subjects &amp; Tracks
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {activeWing.subjects.map((subj) => (
                        <li
                          key={subj}
                          className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 shadow-xs"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Examination System */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Examination System"
            title="Consistent Assessment Without Exam Fear"
            description="Structured two-term evaluation aligned with CBSE guidelines keeps both students and parents informed throughout the year."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {EXAM_SYSTEM_STEPS.map((item, idx) => (
              <FadeUp key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:border-crimson-200 hover:bg-white hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-crimson-700">
                      {item.phase}
                    </span>
                    <ClipboardCheck className="h-5 w-5 text-navy-800" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar Summary */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Annual Planner"
              title="Academic Calendar Summary"
              description="Representative CBSE session calendar — replace with the school's official printed calendar PDF."
            />
            <div className="flex flex-wrap gap-1.5">
              {["All", "Academic", "Exam", "Holiday", "Event"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCalendarFilter(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    calendarFilter === tab
                      ? "bg-navy-900 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCalendar.map((entry) => (
              <div
                key={entry.month}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Calendar className="h-3.5 w-3.5 text-amber-300" />
                  <span className="mt-0.5 text-[11px] font-bold">
                    {entry.month.slice(0, 3)}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      CALENDAR_BADGE[entry.type as keyof typeof CALENDAR_BADGE]
                    }`}
                  >
                    {entry.type}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {entry.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(prospectusModal)}
        onClose={() => setProspectusModal(null)}
        title={prospectusModal ?? undefined}
        subtitle="PDF Download Placeholder"
      >
        <p className="text-sm leading-relaxed text-slate-600">
          This download slot is ready for the official{" "}
          <strong>{prospectusModal}</strong>. Place the PDF inside{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
            /public/docs/
          </code>{" "}
          or upload it via the Admin Panel once backend storage is connected.
        </p>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => setProspectusModal(null)}
            className="rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Got it
          </button>
        </div>
      </Modal>
    </div>
  );
}
