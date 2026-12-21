"use client";

import React, { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Send,
} from "lucide-react";
import { OPEN_POSITIONS, SCHOOL } from "@/data/school";
import { careerApplicationSchema } from "@/lib/validation";
import { useSiteStore } from "@/lib/store";
import { PageHeroBanner, SectionHeading } from "@/components/ui/MotionPrimitives";

export default function CareersPage() {
  const { addJobApplication } = useSiteStore();
  const [fullName, setFullName] = useState("");
  const [roleApplied, setRoleApplied] = useState(OPEN_POSITIONS[0].title);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [qualification, setQualification] = useState("");
  const [experience, setExperience] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = careerApplicationSchema.safeParse({
      fullName,
      roleApplied,
      phone,
      email,
      qualification,
      experience,
      coverNote,
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        next[String(issue.path[0] ?? "form")] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    addJobApplication({
      fullName: fullName.trim(),
      roleApplied,
      phone: phone.trim(),
      email: email.trim(),
      qualification: qualification.trim(),
      experience: experience.trim(),
      coverNote: coverNote.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeroBanner
        eyebrow="Apply for Job • Careers"
        title="Build the Next Generation With Us"
        description={`Join ${SCHOOL.fullName}. We welcome passionate educators, digital instructors, and campus staff committed to disciplined, compassionate teaching.`}
        badge="Open Positions"
      />

      <section className="py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Open Roles */}
            <div className="space-y-4 lg:col-span-6">
              <SectionHeading
                eyebrow="Current Openings"
                title="Active Faculty & Staff Roles"
                description="Sample positions based on school wings — click any role to pre-fill the application form."
              />
              <div className="mt-6 space-y-3">
                {OPEN_POSITIONS.map((role) => {
                  const active = roleApplied === role.title;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => {
                        setRoleApplied(role.title);
                        setSubmitted(false);
                      }}
                      className={`w-full rounded-2xl border p-5 text-left transition ${
                        active
                          ? "border-crimson-500 bg-amber-50/40 shadow-sm ring-1 ring-amber-200"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {role.title}
                        </h3>
                        <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                          {role.type}
                        </span>
                      </div>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-crimson-600" />
                          {role.department}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-crimson-600" />
                          {role.campus}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GraduationCap className="h-3.5 w-3.5 text-crimson-600" />
                          {role.qualification}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                      Application Submitted!
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-slate-600">
                      Thank you, <strong>{fullName}</strong>. Your application for{" "}
                      <strong>{roleApplied}</strong> has been saved (demo mode).
                      Our HR desk will contact shortlisted candidates.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName("");
                        setPhone("");
                        setEmail("");
                        setQualification("");
                        setExperience("");
                        setCoverNote("");
                        setResumeName("");
                      }}
                      className="mt-6 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-crimson-600 uppercase">
                        Candidate Form
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                        Apply Online
                      </h2>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Position Applying For *
                      </label>
                      <select
                        value={roleApplied}
                        onChange={(e) => setRoleApplied(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                      >
                        {OPEN_POSITIONS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="General Application">
                          General / Other Position
                        </option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-semibold text-slate-800">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-800">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          maxLength={10}
                          value={phone}
                          onChange={(e) =>
                            setPhone(e.target.value.replace(/\D/g, ""))
                          }
                          placeholder="10-digit number"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-semibold text-slate-800">
                          Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-800">
                          Teaching Experience *
                        </label>
                        <input
                          type="text"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          placeholder="e.g., 4 years / Fresher"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                        />
                        {errors.experience && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.experience}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Highest Qualification *
                      </label>
                      <input
                        type="text"
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        placeholder="e.g., M.Sc. (Physics), B.Ed."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                      />
                      {errors.qualification && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.qualification}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Resume (PDF — max 5 MB)
                      </label>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) =>
                          setResumeName(e.target.files?.[0]?.name ?? "")
                        }
                        className="mt-1.5 block w-full cursor-pointer rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-navy-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                      />
                      {resumeName && (
                        <p className="mt-1 text-xs text-emerald-700">
                          Selected: {resumeName} (Uploaded to Storage once backend
                          is live)
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Short Note (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={coverNote}
                        onChange={(e) => setCoverNote(e.target.value)}
                        placeholder="Subjects taught, achievements, or availability..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-700"
                    >
                      <Send className="h-4 w-4" />
                      Submit Application
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
