"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, GraduationCap, MessageCircle, Phone } from "lucide-react";
import { SCHOOL } from "@/data/school";

export function MobileQuickPill() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const waUrl = `https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent(
    `Hello S.N. Public School, I would like information about admissions for ${SCHOOL.academicSession}.`
  )}`;

  return (
    <div
      className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 lg:hidden"
      role="navigation"
      aria-label="Quick actions"
    >
      <div className="flex w-full max-w-sm items-center justify-between rounded-2xl border border-white/15 bg-navy-950/95 p-1.5 text-white shadow-2xl shadow-slate-950/40 backdrop-blur-md">
        <Link
          href="/admissions"
          className="flex flex-1 flex-col items-center gap-0.5 rounded-xl bg-crimson-600 px-2 py-2 text-[10px] font-semibold text-white transition active:scale-95"
        >
          <GraduationCap className="h-4 w-4" />
          <span>Admission</span>
        </Link>
        <Link
          href="/notices"
          className="flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium text-slate-200 transition hover:bg-white/10 active:scale-95"
        >
          <Bell className="h-4 w-4 text-amber-300" />
          <span>Notices</span>
        </Link>
        <a
          href={`tel:+91${SCHOOL.phones[0]}`}
          className="flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium text-slate-200 transition hover:bg-white/10 active:scale-95"
        >
          <Phone className="h-4 w-4 text-sky-300" />
          <span>Call</span>
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium text-slate-200 transition hover:bg-white/10 active:scale-95"
        >
          <MessageCircle className="h-4 w-4 text-emerald-400" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
