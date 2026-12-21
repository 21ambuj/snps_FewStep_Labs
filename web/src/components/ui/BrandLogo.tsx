"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  logoSrc?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  logoSrc = "/images/snps-logo.png",
}: BrandLogoProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const isLight = variant === "light";

  const logoSize =
    size === "sm"
      ? "h-12 w-12 sm:h-14 sm:w-14"
      : size === "lg"
        ? "h-20 w-20"
        : "h-14 w-14 sm:h-16 sm:w-16";

  const handleOpenPreview = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPreviewOpen(true);
  };

  return (
    <>
      <div className="group flex items-center gap-2.5 select-none sm:gap-3">
        <button
          type="button"
          onClick={handleOpenPreview}
          title="Click to view official emblem in full size"
          aria-label="View S.N. Public School official logo"
          className="relative z-10 shrink-0 cursor-zoom-in rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d97706]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="S.N. Public School official logo"
            className={`object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out hover:scale-125 hover:drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] ${logoSize}`}
          />
        </button>

        <div className="leading-tight">
          <div
            className={`font-display font-bold tracking-tight transition-colors ${
              size === "sm"
                ? "text-[15px] sm:text-base"
                : size === "lg"
                  ? "text-xl"
                  : "text-base sm:text-lg"
            } ${isLight ? "text-white" : "text-[#1c1917] group-hover:text-[#7f1d1d]"}`}
          >
            S.N. Public School
          </div>
          <div
            className={`flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.07em] uppercase sm:text-[10.5px] ${
              isLight ? "text-amber-300" : "text-[#7f1d1d]"
            }`}
          >
            <span>Mirzapur</span>
            <span
              aria-hidden="true"
              className={isLight ? "text-white/35" : "text-stone-300"}
            >
              •
            </span>
            <span className={isLight ? "text-slate-300" : "text-stone-500"}>
              Est. 1998
            </span>
          </div>
        </div>
      </div>

      <div onClick={(e) => e.stopPropagation()}>
        <Modal
          open={previewOpen}
          onClose={() => setPreviewOpen(false)}
          title="S.N. Public School, Mirzapur"
          subtitle="Official Emblem • Duty • Devotion • Discipline"
          maxWidth="max-w-md"
        >
          <div className="flex flex-col items-center py-4 text-center">
            <div className="flex h-72 w-72 items-center justify-center rounded-3xl border border-stone-200 bg-white p-4 shadow-inner sm:h-80 sm:w-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt="S.N. Public School official high-resolution logo"
                className="h-full w-full object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.16)]"
              />
            </div>
            <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[#7f1d1d] uppercase">
              Duty • Devotion • Discipline
            </p>
            <p className="mt-1 text-xs text-stone-500">
              Established June 1998 • CBSE 10+2 • Mirzapur, U.P.
            </p>
          </div>
        </Modal>
      </div>
    </>
  );
}
