"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  FileText,
  Landmark,
  ShieldCheck,
  Target,
} from "lucide-react";
import {
  CORE_FACILITIES,
  MANDATORY_DISCLOSURES,
  MESSAGES,
  SCHOOL,
} from "@/data/school";
import {
  FadeUp,
  PageHeroBanner,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { CampusVisual } from "@/components/ui/CampusVisual";
import { Modal } from "@/components/ui/Modal";

const MILESTONES = [
  {
    year: "1998",
    title: "Foundation of S.N. Public School",
    desc: "Established in June 1998 by Mr. J.N. Singh (Rtd. Military Officer) to deliver modern, value-driven schooling in Mirzapur.",
  },
  {
    year: "2000s",
    title: "Growth Under CBSE All India Scheme",
    desc: "Expanded academic wings preparing students up to 10+2 across disciplines with strong Indian cultural foundations.",
  },
  {
    year: "Expansion",
    title: "Two Campuses & Residential Hostel",
    desc: "Serving families across Musaffarganj and Lohandi with structured academic and supervised hostel facilities.",
  },
  {
    year: "2026+",
    title: "Digital & Modern Campus Vision",
    desc: "Upgrading digital parent communication, smart classrooms, and online admissions for a seamless experience.",
  },
];

export default function AboutPage() {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  return (
    <div>
      <PageHeroBanner
        eyebrow="About Our Institution"
        title="Over Two Decades of Disciplined Excellence"
        description={`Founded in ${SCHOOL.foundedLabel} by ${SCHOOL.founder}, ${SCHOOL.fullName} provides modern CBSE 10+2 education enriched with strong Indian values.`}
        badge="CBSE 10+2 • Est. 1998"
      />

      {/* History & Identity */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeUp className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Heritage"
                title="Rooted in Values, Open to All"
                description="Providing quality modern education opportunities to young learners from all walks of life—irrespective of caste, creed, religion, or location."
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                <p>
                  S.N. Public School, Mirzapur was established in{" "}
                  <strong className="text-slate-900">June 1998</strong> under the
                  visionary leadership of{" "}
                  <strong className="text-slate-900">
                    Mr. J.N. Singh (Rtd. Military Officer)
                  </strong>
                  . Guided by discipline, integrity, and care, the school blends
                  modern academics with a strong component of Indian culture.
                </p>
                <p>
                  The school prepares students up to{" "}
                  <strong className="text-slate-900">10+2</strong> under the All
                  India Scheme of the{" "}
                  <strong className="text-slate-900">
                    Central Board of Secondary Education (CBSE), New Delhi
                  </strong>
                  , operating across Musaffarganj and Lohandi campuses in
                  Mirzapur, Uttar Pradesh.
                </p>
              </div>
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "CBSE All India Scheme (10+2)",
                  "Two Mirzapur Campuses",
                  "Safe Residential Hostel",
                  "Smart Classes & Computer Lab",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <CampusVisual
                  title="School Campus Heritage"
                  subtitle="Replace with /public/images/campus-history.jpg"
                  tone="navy"
                  iconName="building"
                  className="aspect-[4/3] rounded-3xl shadow-lg sm:col-span-2"
                />
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <Award className="h-6 w-6 text-crimson-600" />
                  <p className="mt-3 font-display text-lg font-bold text-slate-900">
                    Our Vision
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {MESSAGES.vision}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <Target className="h-6 w-6 text-amber-600" />
                  <p className="mt-3 font-display text-lg font-bold text-slate-900">
                    Our Mission
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {MESSAGES.mission}
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Journey"
            title="Key Milestones Since 1998"
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m, idx) => (
              <FadeUp key={m.year} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-crimson-200 hover:bg-white hover:shadow-md">
                  <span className="inline-block rounded-lg bg-navy-900 px-3 py-1 font-display text-sm font-bold text-amber-300">
                    {m.year}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {m.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliation Info & Mandatory Public Disclosure */}
      <section id="disclosure" className="scroll-mt-24 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="CBSE Compliance"
            title="Affiliation & Mandatory Public Disclosure"
            description="Dedicated section ready for official CBSE certificates and PDF uploads (clearly marked as placeholders until provided by school management)."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Board", value: "CBSE, New Delhi" },
              { label: "Affiliation No.", value: SCHOOL.affiliationNo },
              { label: "School Code", value: SCHOOL.schoolCode },
              { label: "UDISE Code", value: SCHOOL.udiseCode },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  <Landmark className="h-3.5 w-3.5 text-crimson-600" />
                  {item.label}
                </div>
                <div className="mt-2 font-display text-lg font-bold text-navy-900">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-6 py-4">
              <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                <ShieldCheck className="h-5 w-5 text-crimson-600" />
                Official Documents Checklist
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                Placeholders — Upload PDFs Later
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {MANDATORY_DISCLOSURES.map((doc, idx) => (
                <div
                  key={doc.label}
                  className="flex flex-col justify-between gap-3 px-6 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {doc.label}
                      </p>
                      <p className="text-xs text-slate-500">{doc.ref}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDoc(doc.label)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-crimson-300 hover:text-crimson-600"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Preview Slot
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Infrastructure snapshot link */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-navy-900 p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="font-display text-xl font-bold sm:text-2xl">
                Explore {CORE_FACILITIES.length} Campus Facilities &amp; Hostel
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Smart classes, library, computer education, medical care, skill
                development, and residential hostel care.
              </p>
            </div>
            <Link
              href="/campus"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-navy-950 transition hover:bg-amber-400"
            >
              View Campus
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selectedDoc)}
        onClose={() => setSelectedDoc(null)}
        title={selectedDoc ?? undefined}
        subtitle="CBSE Mandatory Public Disclosure — PDF Placeholder"
      >
        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <FileText className="h-10 w-10 text-crimson-600" />
            <p className="mt-3 font-display text-base font-bold text-slate-900">
              Document Ready to Attach
            </p>
            <p className="mt-1 max-w-md text-sm text-slate-600">
              Once the school office shares the official signed PDF, upload it
              to <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">/public/docs/</code>{" "}
              (or via Supabase Storage in Phase 2) and it will render inline here.
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setSelectedDoc(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <Download className="h-4 w-4" />
              Close Preview
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
