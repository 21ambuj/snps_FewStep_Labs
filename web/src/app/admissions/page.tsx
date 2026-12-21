"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  ADMISSION_DOCUMENTS,
  ADMISSION_STEPS,
  CLASS_OPTIONS,
  FEE_STRUCTURE_PLACEHOLDER,
  SCHOOL,
} from "@/data/school";
import { admissionStep1Schema, admissionStep2Schema } from "@/lib/validation";
import { useSiteStore } from "@/lib/store";
import {
  FadeUp,
  PageHeroBanner,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";

export default function AdmissionsPage() {
  const { addLead } = useSiteStore();

  // Interactive document checklist
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const toggleDoc = (id: string) =>
    setCheckedDocs((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  // 2-step form state
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [studentName, setStudentName] = useState("");
  const [dob, setDob] = useState("");
  const [targetClass, setTargetClass] = useState("");
  const [campusPreference, setCampusPreference] = useState<string>(
    SCHOOL.campuses[0].name
  );
  const [previousSchool, setPreviousSchool] = useState("");

  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [referenceId, setReferenceId] = useState("");

  const handleNextStep = () => {
    const parsed = admissionStep1Schema.safeParse({
      studentName,
      dob,
      targetClass,
      campusPreference,
      previousSchool,
    });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = admissionStep2Schema.safeParse({
      parentName,
      phone,
      email,
      message,
      consentGiven,
      website,
    });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    const saved = addLead({
      studentName: studentName.trim(),
      dob,
      targetClass,
      previousSchool: previousSchool.trim() || "None",
      campusPreference,
      parentName: parentName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
      consentGiven: true,
    });
    setReferenceId(saved.referenceId);
    setStep(3);
  };

  const resetForm = () => {
    setStudentName("");
    setDob("");
    setTargetClass("");
    setPreviousSchool("");
    setParentName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setConsentGiven(false);
    setWebsite("");
    setErrors({});
    setReferenceId("");
    setStep(1);
  };

  const docsProgress = Math.round(
    (checkedDocs.length / ADMISSION_DOCUMENTS.length) * 100
  );

  return (
    <div>
      <PageHeroBanner
        eyebrow={`Admissions Open • Session ${SCHOOL.academicSession}`}
        title="Begin Your Child's Journey at S.N. Public School"
        description="Simple 4-step enrollment process across Musaffarganj & Lohandi campuses, with limited residential hostel seats available."
        badge="Pre-Primary to Class XII"
      >
        <a
          href="#enquiry"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-amber-400"
        >
          Apply Online Now
          <ArrowRight className="h-4 w-4" />
        </a>
      </PageHeroBanner>

      {/* Step-by-step Admission Timeline */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="4-Step Admission Timeline"
          />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((s, idx) => (
              <FadeUp key={s.step} delay={idx * 0.06}>
                <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-crimson-600 font-display text-sm font-bold text-white shadow-sm">
                    {s.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {s.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 2-Step Online Admission Enquiry Form */}
      <section id="enquiry" className="scroll-mt-24 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
                <div className="bg-navy-900 px-6 py-5 text-white sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                        Online Admission Enquiry
                      </p>
                      <h2 className="mt-1 font-display text-xl font-bold sm:text-2xl">
                        Request Callback &amp; Campus Tour
                      </h2>
                    </div>
                    {step !== 3 && (
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
                        Step {step} of 2
                      </span>
                    )}
                  </div>

                  {/* Progress bar */}
                  {step !== 3 && (
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        className="h-full bg-amber-400"
                        initial={false}
                        animate={{ width: step === 1 ? "50%" : "100%" }}
                        transition={{ duration: 0.35 }}
                      />
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-8">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="studentName"
                              className="block text-sm font-semibold text-slate-800"
                            >
                              Student Full Name *
                            </label>
                            <input
                              id="studentName"
                              type="text"
                              value={studentName}
                              onChange={(e) => setStudentName(e.target.value)}
                              placeholder="e.g., Aarav Sharma"
                              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                            />
                            {errors.studentName && (
                              <p className="mt-1 text-xs text-red-600">
                                {errors.studentName}
                              </p>
                            )}
                          </div>
                          <div>
                            <label
                              htmlFor="dob"
                              className="block text-sm font-semibold text-slate-800"
                            >
                              Date of Birth *
                            </label>
                            <input
                              id="dob"
                              type="date"
                              value={dob}
                              onChange={(e) => setDob(e.target.value)}
                              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                            />
                            {errors.dob && (
                              <p className="mt-1 text-xs text-red-600">
                                {errors.dob}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="targetClass"
                              className="block text-sm font-semibold text-slate-800"
                            >
                              Class Applying For *
                            </label>
                            <select
                              id="targetClass"
                              value={targetClass}
                              onChange={(e) => setTargetClass(e.target.value)}
                              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                            >
                              <option value="">Select Class</option>
                              {CLASS_OPTIONS.map((cls) => (
                                <option key={cls} value={cls}>
                                  {cls}
                                </option>
                              ))}
                            </select>
                            {errors.targetClass && (
                              <p className="mt-1 text-xs text-red-600">
                                {errors.targetClass}
                              </p>
                            )}
                          </div>
                          <div>
                            <label
                              htmlFor="campusPreference"
                              className="block text-sm font-semibold text-slate-800"
                            >
                              Preferred Campus *
                            </label>
                            <select
                              id="campusPreference"
                              value={campusPreference}
                              onChange={(e) => setCampusPreference(e.target.value)}
                              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                            >
                              {SCHOOL.campuses.map((c) => (
                                <option key={c.id} value={c.name}>
                                  {c.name} ({c.label})
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="previousSchool"
                            className="block text-sm font-semibold text-slate-800"
                          >
                            Previous School (Optional)
                          </label>
                          <input
                            id="previousSchool"
                            type="text"
                            value={previousSchool}
                            onChange={(e) => setPreviousSchool(e.target.value)}
                            placeholder="Leave blank if first-time admission"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                          />
                        </div>

                        <div className="pt-3">
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-700 sm:w-auto"
                          >
                            Continue to Parent Details
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.form
                        key="step-2"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600 ring-1 ring-slate-200/80">
                          Applying for{" "}
                          <strong className="text-slate-900">{studentName}</strong>{" "}
                          • <strong className="text-slate-900">{targetClass}</strong>{" "}
                          • {campusPreference}
                        </div>

                        {/* Honeypot hidden field */}
                        <input
                          type="text"
                          name="website"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                          className="hidden"
                          aria-hidden="true"
                        />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="parentName"
                              className="block text-sm font-semibold text-slate-800"
                            >
                              Parent / Guardian Name *
                            </label>
                            <input
                              id="parentName"
                              type="text"
                              value={parentName}
                              onChange={(e) => setParentName(e.target.value)}
                              placeholder="Full name"
                              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                            />
                            {errors.parentName && (
                              <p className="mt-1 text-xs text-red-600">
                                {errors.parentName}
                              </p>
                            )}
                          </div>
                          <div>
                            <label
                              htmlFor="phone"
                              className="block text-sm font-semibold text-slate-800"
                            >
                              Mobile Number (10-digit) *
                            </label>
                            <input
                              id="phone"
                              type="tel"
                              maxLength={10}
                              value={phone}
                              onChange={(e) =>
                                setPhone(e.target.value.replace(/\D/g, ""))
                              }
                              placeholder="e.g., 9876543210"
                              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                            />
                            {errors.phone && (
                              <p className="mt-1 text-xs text-red-600">
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-slate-800"
                          >
                            Email Address (Optional)
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="parent@example.com"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="message"
                            className="block text-sm font-semibold text-slate-800"
                          >
                            Questions (Hostel / Transport / Fee Details)
                          </label>
                          <textarea
                            id="message"
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Any specific question for our admission counselor..."
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                          />
                        </div>

                        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <input
                            type="checkbox"
                            checked={consentGiven}
                            onChange={(e) => setConsentGiven(e.target.checked)}
                            className="mt-0.5 h-4 w-4 accent-crimson-600"
                          />
                          <span className="text-xs leading-relaxed text-slate-600">
                            I authorize S.N. Public School admission office to
                            contact me via phone or WhatsApp regarding this
                            enquiry. *(Demo UI saves locally to preview in{" "}
                            <code>/admin</code>.)*
                          </span>
                        </label>
                        {errors.consentGiven && (
                          <p className="text-xs text-red-600">
                            {errors.consentGiven}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <ArrowLeft className="h-4 w-4" />
                            Back
                          </button>
                          <button
                            type="submit"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-crimson-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-700 sm:flex-none"
                          >
                            Submit Admission Enquiry
                            <Check className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.form>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center py-6 text-center"
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                          <CheckCircle2 className="h-9 w-9" />
                        </div>
                        <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                          Enquiry Received!
                        </h3>
                        <p className="mt-2 max-w-md text-sm text-slate-600">
                          Thank you, <strong>{parentName}</strong>. Your enquiry
                          for <strong>{studentName}</strong> ({targetClass}) has
                          been recorded cleanly.
                        </p>
                        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3">
                          <p className="text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                            Reference ID
                          </p>
                          <p className="mt-0.5 font-display text-lg font-bold text-emerald-950">
                            {referenceId}
                          </p>
                        </div>
                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                          <Link
                            href="/admin"
                            className="rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                          >
                            View It in Admin Demo →
                          </Link>
                          <button
                            type="button"
                            onClick={resetForm}
                            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Submit Another
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right: Interactive Documents Checklist */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                      <ClipboardList className="h-5 w-5 text-crimson-600" />
                      Documents Checklist
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Tick off items you already have ready for verification.
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-navy-900 ring-1 ring-slate-200 tabular-nums">
                    {checkedDocs.length}/{ADMISSION_DOCUMENTS.length}
                  </span>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${docsProgress}%` }}
                  />
                </div>

                <ul className="mt-5 space-y-2.5">
                  {ADMISSION_DOCUMENTS.map((doc) => {
                    const checked = checkedDocs.includes(doc.id);
                    return (
                      <li key={doc.id}>
                        <button
                          type="button"
                          onClick={() => toggleDoc(doc.id)}
                          className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                            checked
                              ? "border-emerald-300 bg-emerald-50/80"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                              checked
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <div>
                            <p
                              className={`text-sm font-semibold ${
                                checked
                                  ? "text-emerald-950 line-through"
                                  : "text-slate-800"
                              }`}
                            >
                              {doc.label}
                            </p>
                            <p className="text-xs text-slate-500">{doc.note}</p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl bg-navy-900 p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  Direct Admission Helpline
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  Prefer talking to the office? Reach us Monday to Saturday,
                  8:00 AM – 2:30 PM.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SCHOOL.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:+91${num}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
                    >
                      <Phone className="h-3.5 w-3.5 text-amber-300" />
                      {num}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Class-wise Fee Structure Placeholder Table */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fee Overview"
            title="Class-Wise Fee Structure"
            description="Placeholder table ready for the school's official session 2026–27 fee schedule."
          />
          <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-600 uppercase">
                  <th className="px-6 py-4">Class / Wing</th>
                  <th className="px-6 py-4">Admission / Reg.</th>
                  <th className="px-6 py-4">Tuition Fee</th>
                  <th className="px-6 py-4">Lab / Facilities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FEE_STRUCTURE_PLACEHOLDER.map((row) => (
                  <tr key={row.group} className="transition hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {row.group}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{row.admissionFee}</td>
                    <td className="px-6 py-4 text-slate-600">{row.quarterlyTuition}</td>
                    <td className="px-6 py-4 text-slate-500">{row.labComputer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
