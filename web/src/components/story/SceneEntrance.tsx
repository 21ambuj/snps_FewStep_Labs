"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { SCHOOL } from "@/data/school";

export function SceneEntrance() {
  const [officeOpen, setOfficeOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const now = new Date();
        const ist = new Date(
          now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
        );
        const day = ist.getDay(); // 0 = Sunday
        const mins = ist.getHours() * 60 + ist.getMinutes();
        setOfficeOpen(day >= 1 && day <= 6 && mins >= 8 * 60 && mins <= 14 * 60 + 30);
      } catch {
        setOfficeOpen(null);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <section
      id="scene-entrance"
      data-scene="entrance"
      className="relative overflow-hidden bg-gradient-to-b from-[#7f1d1d] via-[#450a0a] to-[#020617] pt-16 pb-14 text-white sm:pt-24 sm:pb-16"
    >
      {/* Subtle glowing gate lantern halos */}
      <div
        aria-hidden="true"
        className="story-lamp-glow pointer-events-none absolute top-14 left-[12%] h-40 w-40 rounded-full"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(251,191,36,0.28), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="story-lamp-glow pointer-events-none absolute top-14 right-[12%] h-40 w-40 rounded-full"
        style={{
          animationDelay: "1.2s",
          backgroundImage:
            "radial-gradient(circle, rgba(251,191,36,0.26), transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Illustrated Gate Arch Crest */}
        <div className="mx-auto flex flex-col items-center">
          <svg
            viewBox="0 0 360 90"
            className="w-64 sm:w-80"
            aria-hidden="true"
          >
            <path
              d="M20 84 C20 34 100 10 180 10 C260 10 340 34 340 84"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M36 84 C36 44 108 22 180 22 C252 22 324 44 324 84"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            {/* two warm lantern orbs */}
            <circle cx="24" cy="80" r="8" fill="#fef08a" className="story-lamp-glow" />
            <circle cx="336" cy="80" r="8" fill="#fef08a" className="story-lamp-glow" />
            <text
              x="180"
              y="66"
              textAnchor="middle"
              fill="#fde68a"
              fontSize="12"
              fontWeight="800"
              letterSpacing="3"
              fontFamily="system-ui, sans-serif"
            >
              ENTRANCE • {SCHOOL.academicSession}
            </text>
          </svg>
        </div>

        <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
          Admissions Open for {SCHOOL.academicSession}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-amber-100/90 sm:text-base">
          Visit either Mirzapur campus or send a quick 2-step online enquiry — our
          admission desk responds promptly.
        </p>

        {officeOpen !== null && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
            <span
              className={`h-2 w-2 rounded-full ${
                officeOpen ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            {officeOpen
              ? "Office Open Now (Mon–Sat, 8:00 AM – 2:30 PM)"
              : "Office Closed • Opens Mon–Sat at 8:00 AM"}
          </div>
        )}

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/admissions#enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d97706] px-7 py-3.5 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#b45309]"
          >
            Apply for Admission
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`tel:+91${SCHOOL.phones[0]}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <Phone className="h-4 w-4 text-amber-300" />
            Call {SCHOOL.phones[0]}
          </a>
        </div>

        {/* Open Campus Info Strip (no boxes) */}
        <div className="mt-12 flex flex-col items-center justify-center gap-6 border-t border-white/15 pt-8 text-sm sm:flex-row sm:gap-12">
          {SCHOOL.campuses.map((c) => (
            <div key={c.id} className="flex items-start gap-2.5 text-left">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <p className="font-display font-bold text-white">{c.name}</p>
                <p className="text-xs text-stone-300">{c.label} • +91 {c.phone}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
