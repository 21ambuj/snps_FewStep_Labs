"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Clock,
  Code2,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { DEVELOPER, SCHOOL } from "@/data/school";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Modal } from "@/components/ui/Modal";

function FewStepLogo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/fewstep-logo.png"
      alt="FewStep Labs logo"
      className={`shrink-0 rounded-xl object-cover ${className}`}
    />
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17V10.04H6.02V17H8.34ZM7.18 9.08A1.35 1.35 0 1 0 7.18 6.38A1.35 1.35 0 0 0 7.18 9.08ZM18 17V13.06C18 10.95 16.87 9.96 15.37 9.96C14.16 9.96 13.61 10.63 13.31 11.1V10.04H11C11.03 10.7 11 17 11 17H13.31V13.11C13.31 12.9 13.33 12.7 13.39 12.55C13.56 12.13 13.94 11.7 14.59 11.7C15.43 11.7 15.77 12.34 15.77 13.28V17H18Z" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();
  const [devOpen, setDevOpen] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <footer className="relative bg-slate-950 pb-24 text-slate-300 lg:pb-0">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <BrandLogo variant="light" />
              </Link>
              <p className="text-sm leading-relaxed text-slate-400">
                {SCHOOL.subTagline}
              </p>
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs text-amber-300 ring-1 ring-white/10">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>CBSE All India Scheme • 10+2</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
                Explore School
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: "/about", label: "About Us & History" },
                  { href: "/about#disclosure", label: "Mandatory Public Disclosure" },
                  { href: "/academics", label: "Academics & Curriculum" },
                  { href: "/campus", label: "Facilities & Hostel" },
                  { href: "/gallery", label: "Photo Gallery" },
                  { href: "/faculty", label: "Faculty Directory" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-slate-400 transition hover:text-amber-300"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admissions & Desk */}
            <div>
              <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
                Admissions &amp; Desk
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: "/admissions", label: `Admissions ${SCHOOL.academicSession}` },
                  { href: "/admissions#enquiry", label: "Online Enquiry Form" },
                  { href: "/notices", label: "Notice Board & Circulars" },
                  { href: "/careers", label: "Apply for Job / Careers" },
                  { href: "/contact", label: "Contact Both Campuses" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-slate-400 transition hover:text-amber-300"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={() => setDevOpen(true)}
                    className="inline-flex items-center gap-1.5 font-medium text-amber-300 transition hover:text-amber-200"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Developer</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
                Contact &amp; Campuses
              </h3>
              <div className="mt-4 space-y-3 text-sm text-slate-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-medium text-slate-200">
                      Musaffarganj &amp; Lohandi
                    </p>
                    <p>Mirzapur, Uttar Pradesh</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div className="flex flex-col gap-0.5">
                    <a
                      href={`tel:+91${SCHOOL.phones[0]}`}
                      className="transition hover:text-white"
                    >
                      +91 {SCHOOL.phones[0]}
                    </a>
                    <a
                      href={`tel:+91${SCHOOL.phones[1]}`}
                      className="transition hover:text-white"
                    >
                      +91 {SCHOOL.phones[1]}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                  <a
                    href={`mailto:${SCHOOL.email}`}
                    className="transition hover:text-white"
                  >
                    {SCHOOL.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p className="text-xs leading-relaxed">
                    Mon – Sat: 8:00 AM – 2:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 {SCHOOL.fullName}. All Rights Reserved.</p>
            <button
              type="button"
              onClick={() => setDevOpen(true)}
              className="inline-flex items-center gap-2 text-slate-400 transition hover:text-amber-300"
            >
              <FewStepLogo className="h-5 w-5 rounded" />
              <span>
                Built by{" "}
                <span className="font-semibold text-slate-200 underline decoration-amber-400/50 underline-offset-2">
                  {DEVELOPER.byline}
                </span>
              </span>
            </button>
          </div>
        </div>
      </footer>

      {/* Developer Info Modal */}
      <Modal
        open={devOpen}
        onClose={() => setDevOpen(false)}
        title={DEVELOPER.byline}
        subtitle={DEVELOPER.role}
        maxWidth="max-w-md"
      >
        <div className="space-y-5">
          <div className="flex items-center gap-4 rounded-2xl bg-navy-950 p-4 text-white">
            <FewStepLogo className="h-14 w-14 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-white">
                {DEVELOPER.company}
              </p>
              <p className="text-xs font-medium text-amber-300">
                by {DEVELOPER.name}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            {DEVELOPER.tagline}
          </p>

          <div className="space-y-2.5 text-sm">
            <a
              href={DEVELOPER.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-navy-900 transition hover:border-crimson-300 hover:bg-orange-50 hover:text-crimson-700"
            >
              <span className="inline-flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-crimson-600" />
                {DEVELOPER.websiteLabel}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${DEVELOPER.email}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium text-slate-800 transition hover:border-slate-300 hover:bg-white"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-navy-700" />
                {DEVELOPER.email}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium text-slate-800 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
            >
              <span className="inline-flex items-center gap-2.5">
                <LinkedInIcon className="h-4 w-4 text-sky-700" />
                {DEVELOPER.linkedinLabel}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
}
