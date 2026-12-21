"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Share2,
} from "lucide-react";
import { useSiteStore } from "@/lib/store";
import { Modal } from "@/components/ui/Modal";
import { SCHOOL } from "@/data/school";

const DISMISS_KEY = "snps_urgent_dismissed_id";

export function UrgentAlertModal() {
  const pathname = usePathname();
  const { notices, hydrated } = useSiteStore();
  const [open, setOpen] = useState(false);

  const urgentNotice = notices
    .filter((n) => n.isPublished && n.isUrgent)
    .sort((a, b) => b.date.localeCompare(a.date))[0];

  useEffect(() => {
    if (!hydrated || !urgentNotice || pathname?.startsWith("/admin")) return;

    const timer = window.setTimeout(() => {
      const today = new Date().toISOString().slice(0, 10);
      if (urgentNotice.expiresAt && urgentNotice.expiresAt < today) return;

      try {
        if (window.sessionStorage.getItem(DISMISS_KEY) === urgentNotice.id) {
          return;
        }
      } catch {
        // ignore storage errors
      }
      setOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, [hydrated, urgentNotice, pathname]);

  if (!urgentNotice || pathname?.startsWith("/admin")) return null;

  const dismiss = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, urgentNotice.id);
    } catch {
      // ignore
    }
  };

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
    `🚨 *${SCHOOL.fullName} — Urgent Notice*\n\n*${urgentNotice.title}*\n${urgentNotice.summary}\n\nMore details: ${SCHOOL.siteUrl}/notices`
  )}`;

  return (
    <Modal
      open={open}
      onClose={dismiss}
      title="Important School Alert"
      subtitle={`${urgentNotice.category} • ${urgentNotice.date}`}
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson-600 text-white">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-display text-base font-bold text-slate-900">
              {urgentNotice.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {urgentNotice.summary}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          {urgentNotice.content}
        </p>

        {urgentNotice.expiresAt && (
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            <Calendar className="h-3.5 w-3.5 text-crimson-600" />
            Valid until {urgentNotice.expiresAt}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share on WhatsApp
          </a>
          <div className="flex items-center gap-2">
            <Link
              href="/notices"
              onClick={dismiss}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              All Notices
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={dismiss}
              className="rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
