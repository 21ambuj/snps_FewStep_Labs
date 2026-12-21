"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Branded full-screen page loader with dual counter-spinning rings,
 * official S.N. Public School crest, and animated progress bar.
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
        ? 140
        : 900
      : prefersReduced
        ? 140
        : 550;

    // Show immediately on route change; always schedule hide so Strict Mode never strands it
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
          key={`snps-loader-${pathname}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          aria-label="Loading page"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#fafaf9]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 42%, rgba(217,119,6,0.09), transparent 52%), radial-gradient(circle at 50% 70%, rgba(127,29,29,0.06), transparent 48%)",
          }}
        >
          {/* Animated dual-ring crest medallion */}
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-36 w-36 items-center justify-center rounded-full bg-white shadow-[0_14px_40px_rgba(69,10,10,0.14)] sm:h-40 sm:w-40"
          >
            {/* Outer track */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-4 border-stone-200/80"
            />
            {/* Outer maroon & gold spinning arc */}
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#7f1d1d] border-r-[#d97706]"
              style={{ animationDuration: "0.95s" }}
            />
            {/* Inner subtle gold counter-spinning ring */}
            <span
              aria-hidden="true"
              className="absolute inset-2.5 animate-spin rounded-full border-2 border-transparent border-b-[#f59e0b]/80 border-l-[#7f1d1d]/30"
              style={{ animationDuration: "1.6s", animationDirection: "reverse" }}
            />
            {/* Official logo with gentle breathing scale */}
            <motion.img
              src="/images/snps-logo.png"
              alt="S.N. Public School"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 h-24 w-24 object-contain sm:h-28 sm:w-28"
            />
          </motion.div>

          {/* Animated school title & motto */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="mt-5 font-display text-lg font-bold tracking-tight text-[#450a0a] sm:text-xl"
          >
            S.N. Public School
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.3 }}
            className="mt-0.5 text-[11px] font-semibold tracking-[0.18em] text-[#b45309] uppercase"
          >
            Duty • Devotion • Discipline
          </motion.p>

          {/* Animated sweeping progress bar */}
          <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-stone-200/90">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#7f1d1d] via-[#d97706] to-[#f59e0b]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
