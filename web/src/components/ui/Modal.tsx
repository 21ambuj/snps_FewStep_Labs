"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-2xl",
  dark = false,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
  dark?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  const content = (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title || "Dialog"}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-2xl shadow-2xl ${maxWidth} ${
              dark
                ? "bg-slate-950 text-white ring-1 ring-white/15"
                : "bg-white text-slate-900 ring-1 ring-slate-200"
            }`}
          >
            {(title || subtitle) && (
              <div
                className={`sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-6 py-4 backdrop-blur-md ${
                  dark
                    ? "border-white/10 bg-slate-950/90"
                    : "border-slate-100 bg-white/95"
                }`}
              >
                <div>
                  {title && (
                    <h3 className="font-display text-lg font-bold leading-snug sm:text-xl">
                      {title}
                    </h3>
                  )}
                  {subtitle && (
                    <p
                      className={`mt-0.5 text-sm ${
                        dark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className={`rounded-lg p-2 transition-colors ${
                    dark
                      ? "text-slate-300 hover:bg-white/10 hover:text-white"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
            {!title && !subtitle && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-20 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/75"
              >
                <X className="h-5 w-5" />
              </button>
            )}
            <div className="p-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return null;
  return createPortal(content, document.body);
}
