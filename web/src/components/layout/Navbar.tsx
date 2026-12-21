"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronRight,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Share2,
  X,
} from "lucide-react";
import { SCHOOL } from "@/data/school";
import { useSiteStore } from "@/lib/store";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/notices", label: "Notices" },
  { href: "/academics", label: "Academics" },
  { href: "/campus", label: "Campus & Hostel" },
  { href: "/faculty", label: "Faculty" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const { notices } = useSiteStore();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [bellOpen, setBellOpen] = useState(false);
  const [todayStr, setTodayStr] = useState("");
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTodayStr(new Date().toISOString().slice(0, 10));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const publishedNotices = notices
    .filter((n) => n.isPublished)
    .sort((a, b) => Number(Boolean(b.isUrgent)) - Number(Boolean(a.isUrgent)) || b.date.localeCompare(a.date));
  const todayCount = todayStr
    ? publishedNotices.filter((n) => n.date === todayStr).length
    : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isAdminRoute = pathname?.startsWith("/admin");
  if (isAdminRoute) return null;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Utility Bar */}
      <div className="bg-slate-950 text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="hidden items-center gap-1.5 text-slate-300 md:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              Lohandi, Mirzapur
            </span>
            <a
              href={`tel:+91${SCHOOL.phones[0]}`}
              className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              <span>{SCHOOL.phones[0]}</span>
              <span className="hidden text-slate-500 sm:inline">/</span>
              <span className="hidden sm:inline">{SCHOOL.phones[1]}</span>
            </a>
            <a
              href={`mailto:${SCHOOL.email}`}
              className="hidden items-center gap-1.5 transition hover:text-amber-300 sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-amber-400" />
              <span>{SCHOOL.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/careers"
              className="hidden text-slate-300 transition hover:text-white sm:inline-flex"
            >
              Careers
            </Link>
            <span className="hidden text-slate-700 sm:inline">|</span>
            <Link
              href="/about#disclosure"
              className="hidden text-slate-300 transition hover:text-white lg:inline-flex"
            >
              CBSE Disclosure
            </Link>
            <span className="hidden text-slate-700 lg:inline">|</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-amber-300 transition hover:bg-white/20"
            >
              <Lock className="h-3 w-3" />
              Staff Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md"
            : "border-slate-200/60 bg-white/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="S.N. Public School Home">
            <BrandLogo variant="dark" size="sm" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-amber-50 text-[#7f1d1d]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-[#d97706]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right CTA + Bell + Mobile Toggle */}
          <div className="relative flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setBellOpen((v) => !v)}
                aria-expanded={bellOpen}
                aria-label="Open latest school notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-crimson-200 hover:bg-amber-50 hover:text-crimson-600"
              >
                <Bell className="h-[18px] w-[18px]" />
                {todayCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-crimson-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {todayCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {bellOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-[310px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15"
                  >
                    <div className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white">
                      <span className="font-display text-sm font-bold">
                        Latest Alerts &amp; Notices
                      </span>
                      <button
                        type="button"
                        onClick={() => setBellOpen(false)}
                        aria-label="Close notifications"
                        className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                      {publishedNotices.slice(0, 4).map((n) => (
                        <div key={n.id} className="p-3.5 hover:bg-slate-50">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold">
                            <span
                              className={`rounded-full px-2 py-0.5 ${
                                n.isUrgent
                                  ? "bg-amber-100 text-crimson-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {n.isUrgent ? "URGENT" : n.category}
                            </span>
                            <span className="text-slate-400">{n.date}</span>
                          </div>
                          <Link
                            href="/notices"
                            onClick={() => setBellOpen(false)}
                            className="mt-1.5 block text-xs font-semibold leading-snug text-slate-900 hover:text-crimson-600"
                          >
                            {n.title}
                          </Link>
                          <div className="mt-1.5 flex items-center justify-between">
                            <a
                              href={`https://wa.me/?text=${encodeURIComponent(
                                `${SCHOOL.name}: ${n.title} — ${SCHOOL.siteUrl}/notices`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 hover:underline"
                            >
                              <Share2 className="h-3 w-3" />
                              Share
                            </a>
                            <Link
                              href="/notices"
                              onClick={() => setBellOpen(false)}
                              className="text-[10px] font-semibold text-navy-900 hover:text-crimson-600"
                            >
                              Read →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/notices"
                      onClick={() => setBellOpen(false)}
                      className="block border-t border-slate-100 bg-slate-50 py-2.5 text-center text-xs font-bold text-crimson-600 hover:bg-amber-50"
                    >
                      View All Notices →
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/admissions"
              className="hidden items-center gap-1.5 rounded-xl bg-crimson-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red-900/15 transition hover:bg-crimson-700 sm:inline-flex"
            >
              Admissions Open
              <ChevronRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() =>
                setOpenPath((curr) => (curr === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-50 xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-200 bg-white xl:hidden"
            >
              <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {NAV_LINKS.map((link) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname?.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                          active
                            ? "bg-amber-50 text-[#7f1d1d]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {link.label}
                        <ChevronRight className="h-4 w-4 opacity-50" />
                      </Link>
                    );
                  })}
                  <Link
                    href="/careers"
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Apply for Job (Careers)
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </Link>
                  <Link
                    href="/about#disclosure"
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    CBSE Public Disclosure
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </Link>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-2">
                  <Link
                    href="/admissions"
                    className="flex items-center justify-center gap-2 rounded-xl bg-crimson-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-crimson-700"
                  >
                    Admissions Open {SCHOOL.academicSession}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/admin"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    <Lock className="h-4 w-4 text-slate-600" />
                    Staff Admin Demo
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
