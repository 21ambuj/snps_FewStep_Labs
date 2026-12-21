"use client";

import React, { useMemo, useState } from "react";
import {
  Bell,
  Calendar,
  Download,
  FileText,
  Pin,
  Search,
} from "lucide-react";
import { useSiteStore } from "@/lib/store";
import type { NoticeCategory, NoticeItem } from "@/lib/types";
import { PageHeroBanner } from "@/components/ui/MotionPrimitives";
import { Modal } from "@/components/ui/Modal";

const TABS: Array<"All" | NoticeCategory> = [
  "All",
  "Circulars",
  "Exams",
  "Holidays",
  "Events",
];

const BADGE_STYLE: Record<NoticeCategory, string> = {
  Circulars: "bg-blue-50 text-blue-700 ring-blue-200/70",
  Exams: "bg-red-50 text-red-700 ring-red-200/70",
  Holidays: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
  Events: "bg-amber-50 text-amber-800 ring-amber-200/70",
};

export default function NoticesPage() {
  const { notices } = useSiteStore();
  const [category, setCategory] = useState<"All" | NoticeCategory>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<NoticeItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notices
      .filter((n) => n.isPublished)
      .filter((n) => (category === "All" ? true : n.category === category))
      .filter(
        (n) =>
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        if (a.isPinned !== b.isPinned) return Number(b.isPinned) - Number(a.isPinned);
        return b.date.localeCompare(a.date);
      });
  }, [notices, category, query]);

  return (
    <div>
      <PageHeroBanner
        eyebrow="Live Notice Board"
        title="Circulars, Exam Dates & Announcements"
        description="Filter by category, search instantly, and open circular previews. Notices published from /admin appear here live."
        badge={`${notices.filter((n) => n.isPublished).length} Active Notices`}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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
              filtered.map((notice) => (
                <article
                  key={notice.id}
                  onClick={() => setSelected(notice)}
                  className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-crimson-200 hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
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
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {notice.date}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-lg font-bold text-slate-900 transition group-hover:text-crimson-600 sm:text-xl">
                    {notice.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {notice.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                    {notice.pdfLabel ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson-600">
                        <FileText className="h-3.5 w-3.5" />
                        {notice.pdfLabel}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">
                        Text Announcement
                      </span>
                    )}
                    <button
                      type="button"
                      className="text-xs font-semibold text-navy-900 transition group-hover:text-crimson-600"
                    >
                      Read Full Notice →
                    </button>
                  </div>
                </article>
              ))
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
                  PDF preview slot — once connected to Supabase Storage, real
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
          </div>
        )}
      </Modal>
    </div>
  );
}
