"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from "lucide-react";
import { useSiteStore } from "@/lib/store";
import type { GalleryCategory } from "@/lib/types";
import { PageHeroBanner } from "@/components/ui/MotionPrimitives";
import { CampusVisual } from "@/components/ui/CampusVisual";

const ALBUMS: Array<"All" | GalleryCategory> = [
  "All",
  "Annual Day",
  "Sports",
  "Labs",
  "Campus",
  "Hostel",
];

export default function GalleryPage() {
  const { gallery } = useSiteStore();
  const [album, setAlbum] = useState<"All" | GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visible =
    album === "All" ? gallery : gallery.filter((g) => g.album === album);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % visible.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + visible.length) % visible.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIdx, visible.length]);

  const activeItem =
    lightboxIdx !== null ? visible[lightboxIdx] : undefined;

  return (
    <div>
      <PageHeroBanner
        eyebrow="Photo Gallery"
        title="Campus Moments & Event Albums"
        description="Filter by event category and click any card to open the full-screen lightbox viewer. Replace placeholder frames anytime via /admin or /public/images/."
        badge={`${gallery.length} Gallery Items`}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Album Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {ALBUMS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setAlbum(item);
                  setLightboxIdx(null);
                }}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  album === item
                    ? "bg-navy-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-crimson-200 hover:text-crimson-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Responsive Bento Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group relative overflow-hidden rounded-3xl text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl ${
                  item.aspect === "wide" ? "sm:col-span-2" : ""
                }`}
              >
                <CampusVisual
                  title={item.title}
                  subtitle={item.caption}
                  tone={item.tone}
                  iconName={item.iconName}
                  imageUrl={item.imageUrl}
                  badge={item.album}
                  className={
                    item.aspect === "wide"
                      ? "aspect-[16/8] w-full"
                      : "aspect-[4/3] w-full"
                  }
                />
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-xl bg-black/40 text-white opacity-0 ring-1 ring-white/20 backdrop-blur-sm transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 text-white backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + visible.length) % visible.length
                )
              }
              aria-label="Previous photo"
              className="absolute left-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % visible.length)}
              aria-label="Next photo"
              className="absolute right-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl"
            >
              <div className="overflow-hidden rounded-3xl ring-1 ring-white/20">
                <CampusVisual
                  title={activeItem.title}
                  subtitle={activeItem.caption}
                  tone={activeItem.tone}
                  iconName={activeItem.iconName}
                  imageUrl={activeItem.imageUrl}
                  badge={activeItem.album}
                  className="aspect-[16/9] w-full"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-slate-300">{activeItem.caption}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    {activeItem.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" />
                    {activeItem.date}
                  </span>
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-white tabular-nums">
                    {lightboxIdx + 1} / {visible.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
