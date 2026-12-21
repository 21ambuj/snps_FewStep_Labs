"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Branded circular page loader showing the official S.N. Public School logo
 * inside a spinning ring on first visit and briefly on route transitions.
 */
export function PageLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const completedPathRef = useRef<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isInitial = completedPathRef.current === null;
    const hideDelay = isInitial
      ? prefersReduced
        ? 120
        : 650
      : prefersReduced
        ? 120
        : 450;

    // Show loader immediately on route change; always schedule hide so React Strict Mode can never strand it
    const showTimer =
      !isInitial && completedPathRef.current !== pathname
        ? window.setTimeout(() => setVisible(true), 0)
        : null;

    const hideTimer = window.setTimeout(() => {
      completedPathRef.current = pathname;
      setVisible(false);
    }, hideDelay);

    return () => {
      if (showTimer !== null) window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="snps-page-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          aria-live="polite"
          aria-label="Loading page"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#fafaf9]"
        >
          <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-[3.5px] border-stone-200"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-spin rounded-full border-[3.5px] border-transparent border-t-[#7f1d1d] border-r-[#d97706]"
              style={{ animationDuration: "0.9s" }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/snps-logo.png"
              alt="S.N. Public School"
              className="relative z-10 h-16 w-16 object-contain drop-shadow-sm sm:h-18 sm:w-18"
            />
          </div>

          <p className="mt-4 font-display text-sm font-bold tracking-wide text-[#450a0a]">
            S.N. Public School
          </p>
          <p className="mt-0.5 text-[11px] font-medium tracking-[0.14em] text-[#b45309] uppercase">
            Duty • Devotion • Discipline
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
