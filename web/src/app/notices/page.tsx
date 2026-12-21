"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Calendar,
  Download,
  FileText,
  Pin,
  Search,
  Share2,
} from "lucide-react";
import { SCHOOL } from "@/data/school";
import { useSiteStore } from "@/lib/store";
import type { NoticeCategory, NoticeItem } from "@/lib/types";
import { Modal } from "@/components/ui/Modal";

const TABS: Array<"All" | NoticeCategory> = [
  "All",
  "Circulars",
  "Exams",
  "Holidays",
  "Events",
];

const BADGE_STYLE: Record<NoticeCategory, string> = {
  Circulars: "bg-amber-50 text-[#1e293b] ring-amber-200/70",
  Exams: "bg-amber-50 text-[#1e293b] ring-amber-200/70",
  Holidays: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
  Events: "bg-amber-50 text-amber-800 ring-amber-200/70",
};

function formatDateParts(iso: string) {
  const parts = iso.split("-");
  if (parts.length !== 3) return { day: iso, mon: "" };
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const monthIdx = Math.max(0, Math.min(11, Number(parts[1]) - 1));
  return { day: parts[2], mon: `${months[monthIdx]} ${parts[0]}` };
}

export default function NoticesPage() {
  const { notices } = useSiteStore();
  const [category, setCategory] = useState<"All" | NoticeCategory>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<NoticeItem | null>(null);

  const published = useMemo(
    () =>
      notices
        .filter((n) => n.isPublished)
        .sort((a, b) => {
          if (Boolean(a.isUrgent) !== Boolean(b.isUrgent)) {
            return Number(Boolean(b.isUrgent)) - Number(Boolean(a.isUrgent));
          }
          if (a.isPinned !== b.isPinned) return Number(b.isPinned) - Number(a.isPinned);
          return b.date.localeCompare(a.date);
        }),
    [notices]
  );

  const latestNotice = published[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published
      .filter((n) => (category === "All" ? true : n.category === category))
      .filter(
        (n) =>
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q)
      );
  }, [published, category, query]);

  const urgentCount = published.filter((n) => n.isUrgent).length;
  const pdfCount = published.filter((n) => Boolean(n.pdfLabel)).length;

  return (
    <div>
      {/* Simple title + short line + compact Latest Notice highlight */}
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-2 sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
          Live Notice Board
        </h1>
        <div className="mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-[#1e293b] to-[#d97706]" />
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          {published.length} active notices{urgentCount > 0 ? ` • ${urgentCount} urgent` : ""} • {pdfCount} PDF circulars.
        </p>

        {latestNotice && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-stone-50 p-4 shadow-xs sm:flex-row sm:items-center sm:p-5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1e293b] px-2.5 py-0.5 text-white uppercase">
                  {latestNotice.isUrgent ? (
                    <>
                      <AlertTriangle className="h-3 w-3" />
                      Latest Urgent
                    </>
                  ) : (
                    <>
                      <Pin className="h-3 w-3" />
                      Latest Notice
                    </>
                  )}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <Calendar className="h-3.5 w-3.5 text-[#b45309]" />
                  {latestNotice.date}
                </span>
              </div>
              <h2 className="mt-2 font-display text-base font-bold text-navy-900 sm:text-lg">
                {latestNotice.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600 sm:text-sm">
                {latestNotice.summary}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelected(latestNotice)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#b45309]"
              >
                Read Notice
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${SCHOOL.fullName} — ${latestNotice.title}\n${latestNotice.summary}\n${SCHOOL.siteUrl}/notices`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Main Board */}
      <section className="py-6 sm:py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    category === tab
                      ? "bg-navy-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notices..."
                aria-label="Search notices"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none transition focus:border-crimson-600 focus:bg-white focus:ring-2 focus:ring-red-100"
              />
            </div>
          </div>

          {/* Notice Cards */}
          <div className="mt-8 space-y-4">
            {filtered.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <Bell className="mx-auto h-10 w-10 text-slate-300" />
                <p className="mt-3 font-display text-lg font-bold text-slate-800">
                  No matching notices found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing your search or switching category tabs.
                </p>
              </div>
            ) : (
              filtered.map((notice) => {
                const { day, mon } = formatDateParts(notice.date);
                return (
                  <article
                    key={notice.id}
                    onClick={() => setSelected(notice)}
                    className={`group flex cursor-pointer flex-col gap-4 rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-start sm:p-6 ${
                      notice.isUrgent
                        ? "border-crimson-200 border-l-4 border-l-crimson-600"
                        : notice.isPinned
                          ? "border-slate-200 border-l-4 border-l-amber-500"
                          : "border-slate-200 hover:border-crimson-200"
                    }`}
                  >
                    {/* Date Block */}
                    <div
                      className={`flex shrink-0 flex-row items-center gap-2 rounded-xl px-3.5 py-2 sm:w-20 sm:flex-col sm:gap-0 sm:py-3 sm:text-center ${
                        notice.isUrgent
                          ? "bg-amber-50 text-crimson-700"
                          : "bg-slate-100 text-navy-900"
                      }`}
                    >
                      <span className="font-display text-xl font-bold leading-none sm:text-2xl">
                        {day}
                      </span>
                      <span className="text-[11px] font-semibold uppercase opacity-80 sm:mt-1">
                        {mon}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {notice.isUrgent && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-crimson-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                            <AlertTriangle className="h-3 w-3" />
                            Urgent Alert
                          </span>
                        )}
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                            BADGE_STYLE[notice.category]
                          }`}
                        >
                          {notice.category}
                        </span>
                        {notice.isPinned && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                            <Pin className="h-3 w-3" />
                            Pinned
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2.5 font-display text-lg font-bold text-slate-900 transition group-hover:text-crimson-600 sm:text-xl">
                        {notice.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {notice.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                        {notice.pdfLabel ? (
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                            <FileText className="h-3.5 w-3.5 text-crimson-600" />
                            {notice.pdfLabel}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Text Announcement
                          </span>
                        )}
                        <div className="flex items-center gap-3">
                          <a
                            href={`https://wa.me/?text=${encodeURIComponent(
                              `${SCHOOL.name} — ${notice.title}\n${notice.summary}\n${SCHOOL.siteUrl}/notices`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-600 hover:text-white"
                          >
                            <Share2 className="h-3 w-3" />
                            WhatsApp
                          </a>
                          <button
                            type="button"
                            className="text-xs font-semibold text-navy-900 transition group-hover:text-crimson-600"
                          >
                            Read Full Notice →
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title}
        subtitle={
          selected ? `${selected.category} • Date: ${selected.date}` : undefined
        }
      >
        {selected && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-slate-800">
              {selected.summary}
            </p>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {selected.content}
            </p>
            {selected.pdfLabel && (
              <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center">
                <FileText className="mx-auto h-8 w-8 text-crimson-600" />
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  {selected.pdfLabel}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  PDF preview slot — once connected to backend storage, real
                  circular PDFs open right inside this modal.
                </p>
                {selected.pdfUrl && (
                  <a
                    href={selected.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-crimson-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                )}
              </div>
            )}
            <div className="flex justify-end border-t border-slate-100 pt-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${SCHOOL.fullName} — ${selected.title}\n${selected.summary}\n${SCHOOL.siteUrl}/notices`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share on WhatsApp
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
