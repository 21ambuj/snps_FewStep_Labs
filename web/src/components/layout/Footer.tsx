"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Clock,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SCHOOL } from "@/data/school";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="relative bg-navy-950 pb-24 text-slate-300 lg:pb-0">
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

          {/* Admissions & Connect */}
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
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 font-medium text-amber-300 transition hover:text-amber-200"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Staff Admin Panel (Preview)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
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
          <p>
            © 2026 {SCHOOL.fullName}. All Rights Reserved.
          </p>
          <p>
            Modern UI Prototype by{" "}
            <span className="font-medium text-slate-300">FewStep Labs</span> •
            Placeholder media marked for final asset update
          </p>
        </div>
      </div>
    </footer>
  );
}
