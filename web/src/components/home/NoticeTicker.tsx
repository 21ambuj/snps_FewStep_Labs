"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Calendar, FileText } from "lucide-react";
import { useSiteStore } from "@/lib/store";
import type { NoticeItem } from "@/lib/types";
import { Modal } from "@/components/ui/Modal";

export function NoticeTicker({ overlay = false }: { overlay?: boolean }) {
  const { notices } = useSiteStore();
  const [selected, setSelected] = useState<NoticeItem | null>(null);
  const published = notices.filter((n) => n.isPublished).slice(0, 6);

  if (published.length === 0) return null;
  const duplicated = [...published, ...published];

  return (
    <>
      <div className={overlay ? "px-3 sm:px-6 lg:px-8" : "bg-transparent px-3 py-2 sm:px-6 lg:px-8"}>
        <div
          className={`mx-auto flex w-full max-w-7xl items-center gap-3 overflow-hidden rounded-full px-2 py-1.5 sm:px-3 ${
            overlay
              ? "border border-white/25 bg-white/95 shadow-lg shadow-black/20 backdrop-blur-md"
              : "border border-stone-200 bg-white shadow-sm"
          }`}
        >
          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-crimson-600 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
            <Bell className="h-3.5 w-3.5" />
            <span>Notices</span>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <div className="animate-ticker flex items-center gap-8">
              {duplicated.map((notice, idx) => (
                <button
                  key={`${notice.id}-${idx}`}
                  type="button"
                  onClick={() => setSelected(notice)}
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-stone-800 transition hover:text-crimson-600"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <span>{notice.title}</span>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold text-stone-600">
                    {notice.category}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <Link
            href="/notices"
            className="hidden shrink-0 items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-[#1e293b] transition hover:bg-amber-50 hover:text-[#b45309] sm:inline-flex"
          >
            All Notices
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title}
        subtitle={selected ? `${selected.category} • Published ${selected.date}` : undefined}
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 font-semibold text-[#1e293b]">
                {selected.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {selected.date}
              </span>
            </div>
            <p className="text-sm font-medium leading-relaxed text-slate-800">
              {selected.summary}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              {selected.content}
            </p>
            {selected.pdfLabel && (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <FileText className="h-4 w-4 text-crimson-600" />
                  <span>{selected.pdfLabel}</span>
                </div>
                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
                  Attach PDF later
                </span>
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <Link
                href="/notices"
                onClick={() => setSelected(null)}
                className="rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Open Notice Board
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
