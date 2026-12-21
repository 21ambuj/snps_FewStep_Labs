"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  GraduationCap,
  Home,
  MessageCircle,
  Phone,
  PhoneCall,
  X,
} from "lucide-react";
import { SCHOOL } from "@/data/school";

export function MobileQuickPill() {
  const pathname = usePathname();
  const [contactOpen, setContactOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!contactOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContactOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [contactOpen]);

  if (pathname?.startsWith("/admin")) return null;

  const waUrl = `https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent(
    `Hello S.N. Public School, I would like information about admissions for ${SCHOOL.academicSession}.`
  )}`;

  const isHome = pathname === "/";
  const isNotices = pathname?.startsWith("/notices");
  const isAdmissions = pathname?.startsWith("/admissions");

  return (
    <div
      ref={menuRef}
      className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 lg:hidden"
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="relative w-full max-w-sm">
        {/* Small Drop-Up Contact Popover */}
        <AnimatePresence>
          {contactOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.94 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 bottom-16 w-48 overflow-hidden rounded-2xl border border-stone-200 bg-white p-1.5 shadow-2xl shadow-black/30"
            >
              <a
                href={`tel:+91${SCHOOL.phones[0]}`}
                onClick={() => setContactOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#1c1917] transition hover:bg-stone-100 active:bg-stone-200"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7f1d1d] text-white">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-bold">Call Now</div>
                  <div className="text-[10px] font-medium text-stone-500">
                    {SCHOOL.phones[0]}
                  </div>
                </div>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setContactOpen(false)}
                className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#1c1917] transition hover:bg-emerald-50 active:bg-emerald-100"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-bold">WhatsApp</div>
                  <div className="text-[10px] font-medium text-emerald-700">
                    Instant chat
                  </div>
                </div>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom 4-button pill: Home | Notices | Admission | Contact */}
        <div className="flex items-center justify-between gap-1 rounded-2xl border border-white/15 bg-slate-950 p-1.5 text-white shadow-2xl shadow-slate-950/45">
          <Link
            href="/"
            onClick={() => setContactOpen(false)}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium transition active:scale-95 ${
              isHome
                ? "bg-white/15 font-semibold text-amber-300"
                : "text-slate-300 hover:bg-white/10"
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>

          <Link
            href="/notices"
            onClick={() => setContactOpen(false)}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium transition active:scale-95 ${
              isNotices
                ? "bg-white/15 font-semibold text-amber-300"
                : "text-slate-300 hover:bg-white/10"
            }`}
          >
            <Bell className="h-4 w-4" />
            <span>Notices</span>
          </Link>

          <Link
            href="/admissions"
            onClick={() => setContactOpen(false)}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-bold text-white transition active:scale-95 ${
              isAdmissions
                ? "bg-[#b45309] ring-1 ring-amber-300/60"
                : "bg-[#d97706] hover:bg-[#b45309]"
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Admission</span>
          </Link>

          <button
            type="button"
            onClick={() => setContactOpen((v) => !v)}
            aria-expanded={contactOpen}
            aria-label="Contact options: Call or WhatsApp"
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium transition active:scale-95 ${
              contactOpen
                ? "bg-white/15 font-semibold text-amber-300"
                : "text-slate-300 hover:bg-white/10"
            }`}
          >
            {contactOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <PhoneCall className="h-4 w-4 text-emerald-400" />
            )}
            <span>Contact</span>
          </button>
        </div>
      </div>
    </div>
  );
}
