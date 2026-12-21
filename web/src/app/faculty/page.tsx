"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  GraduationCap,
  Mail,
  Search,
} from "lucide-react";
import { useSiteStore } from "@/lib/store";
import type { Department, FacultyMember } from "@/lib/types";
import { PageHeroBanner } from "@/components/ui/MotionPrimitives";
import { Modal } from "@/components/ui/Modal";

const DEPARTMENTS: Array<"All" | Department> = [
  "All",
  "Leadership",
  "Science & Math",
  "Languages & Humanities",
  "Computer & Digital",
  "Primary Wing",
  "Sports & Arts",
];

const AVATAR_TONE: Record<FacultyMember["tone"], string> = {
  navy: "from-navy-900 to-navy-700",
  crimson: "from-crimson-700 to-red-500",
  gold: "from-amber-700 to-amber-500",
  teal: "from-teal-800 to-teal-600",
  indigo: "from-indigo-900 to-indigo-600",
};

function initials(name: string) {
  return name
    .replace(/\[.*?\]/g, "")
    .replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s*/i, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export default function FacultyPage() {
  const { faculty } = useSiteStore();
  const [dept, setDept] = useState<"All" | Department>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<FacultyMember | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faculty
      .filter((f) => f.isActive)
      .filter((f) => (dept === "All" ? true : f.department === dept))
      .filter(
        (f) =>
          !q ||
          f.name.toLowerCase().includes(q) ||
          f.subject.toLowerCase().includes(q) ||
          f.designation.toLowerCase().includes(q)
      );
  }, [faculty, dept, query]);

  return (
    <div>
      <PageHeroBanner
        eyebrow="Faculty Directory"
        title="Dedicated Mentors & Academic Leaders"
        description="Meet the leadership and educators guiding students every day. Sample profiles are clearly tagged so you can replace them with real faculty details anytime via /admin."
        badge={`${faculty.filter((f) => f.isActive).length} Active Profiles`}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {DEPARTMENTS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDept(d)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    dept === d
                      ? "bg-navy-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search faculty or subject..."
                aria-label="Search faculty"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none transition focus:border-crimson-600 focus:bg-white focus:ring-2 focus:ring-red-100"
              />
            </div>
          </div>

          {/* Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelected(member)}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-crimson-200 hover:shadow-xl"
              >
                <div
                  className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br ${AVATAR_TONE[member.tone]} text-white`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-heritage-texture" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 font-display text-2xl font-bold ring-2 ring-white/30 backdrop-blur-sm transition group-hover:scale-105">
                    {initials(member.name)}
                  </div>
                  <span className="relative mt-3 rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] font-medium text-amber-200 ring-1 ring-white/15">
                    {member.department}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-base font-bold text-slate-900 transition group-hover:text-crimson-600">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-crimson-600">
                    {member.designation}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    {member.subject}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                    <span>{member.experienceYears}+ yrs exp</span>
                    <span className="font-semibold text-navy-900 group-hover:text-crimson-600">
                      View Profile →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name}
        subtitle={
          selected ? `${selected.designation} • ${selected.department}` : undefined
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                <GraduationCap className="h-3.5 w-3.5 text-crimson-600" />
                {selected.qualification}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-800">
                <Award className="h-3.5 w-3.5" />
                {selected.experienceYears}+ Years Experience
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              {selected.bio}
            </p>
            <div>
              <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Key Focus &amp; Contributions
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selected.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-crimson-600" />
                {selected.email}
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5">
                Portrait slot ready
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
