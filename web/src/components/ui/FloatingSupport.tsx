"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  FileBarChart2,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import {
  ACADEMIC_WINGS,
  ADMISSION_DOCUMENTS,
  CORE_FACILITIES,
  SCHOOL,
} from "@/data/school";
import { useSiteStore } from "@/lib/store";

interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatReport {
  title: string;
  rows: Array<{ label: string; value: string }>;
  footerNote: string;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  actions?: ChatAction[];
  report?: ChatReport;
}

// Custom geometric emblem blending a speech mark, compass diamond, and knowledge quill
function SnpsAiMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 4C10.8 4 5 9.4 5 16.1C5 19.6 6.6 22.8 9.2 25L8 31.2L14.1 28.4C15.3 28.7 16.6 28.8 18 28.8C25.2 28.8 31 23.4 31 16.1C31 9.4 25.2 4 18 4Z"
        fill="rgba(255,255,255,0.12)"
        stroke="#FCD34D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 9.5L20.4 14.3L25.2 16.6L20.4 18.9L18 23.7L15.6 18.9L10.8 16.6L15.6 14.3L18 9.5Z"
        fill="#FFFFFF"
      />
      <circle cx="18" cy="16.6" r="2.1" fill="#B91C1C" />
    </svg>
  );
}

const QUICK_PROMPTS = [
  "Generate AI School Report",
  "How to apply for admission?",
  "Hostel facilities & routine?",
  "Where are the two campuses?",
  "Latest notices & exams?",
  "Fee structure details?",
  "CBSE board & classes?",
  "Apply for a teacher job?",
];

const WELCOME_MSG: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: `Namaste! Welcome to ${SCHOOL.fullName}. Ask me anything about admissions, hostel life, fees, campuses, or tap below for an instant AI School Summary Report.`,
  actions: [
    { label: "Admission Enquiry", href: "/admissions#enquiry" },
    { label: "Notice Board", href: "/notices" },
  ],
};

function buildReport(
  noticeCount: number,
  facultyCount: number,
  latestNotice: string
): ChatReport {
  return {
    title: `${SCHOOL.name} — Quick Overview Report`,
    rows: [
      { label: "Established", value: `${SCHOOL.foundedLabel} by Mr. J.N. Singh` },
      { label: "Board & Level", value: "CBSE All India Scheme (10+2)" },
      { label: "Campuses", value: "Musaffarganj & Lohandi, Mirzapur" },
      { label: "Session", value: `${SCHOOL.academicSession} (Admissions Open)` },
      { label: "Active Notices", value: `${noticeCount} published circulars` },
      { label: "Faculty Profiles", value: `${facultyCount} active mentors listed` },
      { label: "Key Highlights", value: `${CORE_FACILITIES.length} facilities incl. Hostel & Smart Class` },
      { label: "Latest Update", value: latestNotice || "Check Notice Board" },
      { label: "Helpline", value: `${SCHOOL.phones[0]} / ${SCHOOL.phones[1]}` },
    ],
    footerNote: "Generated live from current website data. Connect an AI API anytime for custom parent Q&A.",
  };
}

function buildReply(
  question: string,
  activeNoticeTitles: string[],
  facultyCount: number
): { text: string; actions?: ChatAction[]; report?: ChatReport } {
  const q = question.toLowerCase();

  if (q.includes("report") || q.includes("summary") || q.includes("overview") || q.includes("brief")) {
    return {
      text: "Here is a crisp AI snapshot report pulled from the latest school records on this site:",
      report: buildReport(
        activeNoticeTitles.length,
        facultyCount,
        activeNoticeTitles[0] ?? ""
      ),
      actions: [
        { label: "Open Admissions", href: "/admissions#enquiry" },
        { label: "Explore Campus", href: "/campus" },
      ],
    };
  }

  if (q.includes("admi") || q.includes("apply") || q.includes("enroll") || q.includes("form") || q.includes("document")) {
    const docsList = ADMISSION_DOCUMENTS.slice(0, 4)
      .map((d) => d.label.split("(")[0].trim())
      .join(", ");
    return {
      text: `Admissions for ${SCHOOL.academicSession} are open! Complete the 2-step online enquiry form, then visit Musaffarganj or Lohandi campus for counseling. Key documents: ${docsList}, plus previous report card & TC (for Class II+).`,
      actions: [
        { label: "Open Enquiry Form", href: "/admissions#enquiry" },
        { label: `Call ${SCHOOL.phones[0]}`, href: `tel:+91${SCHOOL.phones[0]}` },
      ],
    };
  }

  if (q.includes("fee") || q.includes("cost") || q.includes("tuition") || q.includes("price")) {
    return {
      text: `The class-wise fee table for ${SCHOOL.academicSession} is posted on the Admissions page (waiting for final office numbers). For exact tuition, transport, or hostel charges, please contact ${SCHOOL.phones[0]} / ${SCHOOL.phones[1]}.`,
      actions: [
        { label: "View Fee Table", href: "/admissions" },
        { label: "WhatsApp Office", href: `https://wa.me/${SCHOOL.whatsappNumber}`, external: true },
      ],
    };
  }

  if (q.includes("hostel") || q.includes("boarding") || q.includes("stay") || q.includes("residential")) {
    return {
      text: "Yes, S.N. Public School runs a supervised Residential Hostel with a structured daily timetable covering morning drill, classes, sports, evening prep study, and medical care.",
      actions: [
        { label: "Explore Hostel Wing", href: "/campus#hostel" },
        { label: "Enquire About Seats", href: "/admissions#enquiry" },
      ],
    };
  }

  if (q.includes("notice") || q.includes("exam") || q.includes("holiday") || q.includes("circular") || q.includes("pre-board")) {
    const top = activeNoticeTitles.slice(0, 3);
    const list = top.length
      ? top.map((t, i) => `${i + 1}. ${t}`).join("\n")
      : "Check the Notice Board for the latest circulars.";
    return {
      text: `Latest live updates from our Notice Board:\n${list}`,
      actions: [{ label: "Open Notice Board", href: "/notices" }],
    };
  }

  if (q.includes("campus") || q.includes("address") || q.includes("where") || q.includes("location") || q.includes("lohandi") || q.includes("musaffarganj") || q.includes("map")) {
    return {
      text: `Two campuses in Mirzapur, Uttar Pradesh:\n• Musaffarganj (${SCHOOL.campuses[0].label}) — +91 ${SCHOOL.campuses[0].phone}\n• Lohandi (${SCHOOL.campuses[1].label}) — +91 ${SCHOOL.campuses[1].phone}\nHours: ${SCHOOL.officeHours}.`,
      actions: [{ label: "Maps & Directions", href: "/contact" }],
    };
  }

  if (q.includes("cbse") || q.includes("class") || q.includes("board") || q.includes("stream") || q.includes("academ")) {
    const wings = ACADEMIC_WINGS.map((w) => `${w.label} (${w.classes})`).join(", ");
    return {
      text: `We follow the ${SCHOOL.board} ${SCHOOL.curriculumScheme}. Wings: ${wings}.`,
      actions: [
        { label: "View Academics", href: "/academics" },
        { label: "CBSE Disclosure", href: "/about#disclosure" },
      ],
    };
  }

  if (q.includes("facilit") || q.includes("smart") || q.includes("library") || q.includes("computer") || q.includes("medical") || q.includes("lab")) {
    const list = CORE_FACILITIES.slice(0, 5)
      .map((f) => f.title)
      .join(", ");
    return {
      text: `Core facilities include ${list}, along with Residential Hostel, Science Labs, and coordinated campus safety.`,
      actions: [{ label: "See All Facilities", href: "/campus" }],
    };
  }

  if (q.includes("job") || q.includes("career") || q.includes("hiring") || q.includes("vacancy") || q.includes("teacher")) {
    return {
      text: "We accept online applications for PGT, TGT, PRT, Computer Instructors, and Hostel Wardens. Submit your resume straight from the Careers page.",
      actions: [{ label: "Apply for Job", href: "/careers" }],
    };
  }

  if (q.includes("contact") || q.includes("phone") || q.includes("call") || q.includes("email") || q.includes("timing") || q.includes("whatsapp")) {
    return {
      text: `Office hours: ${SCHOOL.officeHours}\n• Phone: +91 ${SCHOOL.phones[0]} / +91 ${SCHOOL.phones[1]}\n• Email: ${SCHOOL.email}`,
      actions: [
        { label: `Call ${SCHOOL.phones[0]}`, href: `tel:+91${SCHOOL.phones[0]}` },
        { label: "WhatsApp Office", href: `https://wa.me/${SCHOOL.whatsappNumber}`, external: true },
      ],
    };
  }

  return {
    text: `I can share details on admissions, fees, hostel life, campuses, CBSE classes, live notices, or generate an instant AI School Report. Pick a prompt below or call +91 ${SCHOOL.phones[0]}.`,
    actions: [
      { label: "Contact Office", href: "/contact" },
      { label: "Admission Enquiry", href: "/admissions#enquiry" },
    ],
  };
}

function downloadReportTxt(report: ChatReport) {
  const lines = [
    report.title,
    "=".repeat(report.title.length),
    "",
    ...report.rows.map((r) => `${r.label}: ${r.value}`),
    "",
    `Contact: ${SCHOOL.email} | ${SCHOOL.siteUrl}`,
    report.footerNote,
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "SN-Public-School-Overview-Report.txt";
  a.click();
  URL.revokeObjectURL(url);
}

export function FloatingSupport() {
  const pathname = usePathname();
  const { notices, faculty } = useSiteStore();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);
  const endRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  if (pathname?.startsWith("/admin")) return null;

  const ask = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || typing) return;

    const nextId = () => {
      msgCounterRef.current += 1;
      return msgCounterRef.current;
    };

    setMessages((prev) => [
      ...prev,
      { id: `u-${nextId()}`, role: "user", text: trimmed },
    ]);
    setInput("");
    setTyping(true);

    const activeTitles = notices
      .filter((n) => n.isPublished)
      .sort((a, b) => Number(b.isPinned) - Number(a.isPinned))
      .map((n) => n.title);
    const activeFacultyCount = faculty.filter((f) => f.isActive).length;

    window.setTimeout(() => {
      const reply = buildReply(trimmed, activeTitles, activeFacultyCount);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${nextId()}`,
          role: "assistant",
          text: reply.text,
          actions: reply.actions,
          report: reply.report,
        },
      ]);
      setTyping(false);
    }, 380);
  };

  return (
    <>
      {/* single attractive AI floating button */}
      <div className="fixed right-4 bottom-20 z-50 lg:right-6 lg:bottom-6">
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 animate-pulse rounded-full bg-gradient-to-r from-amber-400/35 via-crimson-500/30 to-navy-800/30 blur-md"
          />
        )}
        <motion.button
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close SNPS AI Help" : "Open SNPS AI Help and Report"}
          className="relative flex items-center gap-2.5 rounded-full border border-amber-300/50 bg-gradient-to-r from-[#0a182d] via-[#132946] to-[#8a1c1c] p-2 pr-4 text-white shadow-2xl shadow-navy-950/45 transition sm:p-2 sm:pr-5"
        >
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-amber-300/40">
            {open ? (
              <X className="h-5 w-5 text-white" />
            ) : (
              <>
                <SnpsAiMark className="h-7 w-7" />
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-navy-950" />
              </>
            )}
          </span>
          <span className="flex flex-col text-left leading-tight">
            <span className="font-display text-xs font-bold tracking-wide text-white sm:text-[13px]">
              {open ? "Close Desk" : "SNPS AI Help"}
            </span>
            {!open && (
              <span className="text-[10px] font-medium text-amber-200/90">
                Q&amp;A &amp; Quick Report
              </span>
            )}
          </span>
        </motion.button>
      </div>

      {/* chat drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="SNPS AI Help and Report"
            className="fixed right-3 bottom-36 z-50 flex h-[min(545px,calc(100dvh-168px))] w-[calc(100vw-24px)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/25 lg:right-6 lg:bottom-24 lg:h-[min(545px,73vh)]"
          >
            {/* header */}
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#0a182d] via-[#132946] to-[#8a1c1c] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-amber-300/40">
                  <SnpsAiMark className="h-7 w-7" />
                </div>
                <div className="leading-tight">
                  <div className="font-display text-sm font-bold">
                    SNPS AI Assistant
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online • Instant Report Ready
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => ask("Generate AI School Report")}
                  title="Generate AI School Report"
                  aria-label="Generate AI School Report"
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-400/20 px-2 py-1.5 text-[10px] font-bold text-amber-200 ring-1 ring-amber-300/30 transition hover:bg-amber-400/30"
                >
                  <FileBarChart2 className="h-3.5 w-3.5" />
                  Report
                </button>
                <button
                  type="button"
                  onClick={() => setMessages([WELCOME_MSG])}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className="rounded-lg p-1.5 text-slate-200 transition hover:bg-white/15 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-lg p-1.5 text-slate-200 transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/80 p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                      m.role === "user"
                        ? "rounded-br-sm bg-navy-900 text-white"
                        : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {m.text}
                  </div>

                  {/* AI overview report card */}
                  {m.report && (
                    <div className="mt-2 w-full rounded-2xl border border-amber-200/90 bg-white p-3.5 shadow-sm">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                          <FileBarChart2 className="h-4 w-4 text-crimson-600" />
                          {m.report.title}
                        </div>
                        <button
                          type="button"
                          onClick={() => downloadReportTxt(m.report!)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-navy-900 px-2 py-1 text-[10px] font-semibold text-white transition hover:bg-crimson-600"
                        >
                          <Download className="h-3 w-3" />
                          Save
                        </button>
                      </div>
                      <dl className="mt-2.5 space-y-1.5 text-[11.5px]">
                        {m.report.rows.map((row) => (
                          <div key={row.label} className="flex justify-between gap-3">
                            <dt className="shrink-0 font-semibold text-slate-500">
                              {row.label}
                            </dt>
                            <dd className="text-right font-medium text-slate-900">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-2.5 border-t border-slate-100 pt-2 text-[10px] text-slate-400">
                        {m.report.footerNote}
                      </p>
                    </div>
                  )}

                  {m.actions && m.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.actions.map((act) =>
                        act.external || act.href.startsWith("tel:") ? (
                          <a
                            key={act.label}
                            href={act.href}
                            target={act.external ? "_blank" : undefined}
                            rel={act.external ? "noopener noreferrer" : undefined}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-crimson-700 transition hover:bg-crimson-600 hover:text-white"
                          >
                            {act.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link
                            key={act.label}
                            href={act.href}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-crimson-700 transition hover:bg-crimson-600 hover:text-white"
                          >
                            {act.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:240ms]" />
                </div>
              )}

              {messages.length <= 2 && !typing && (
                <div className="pt-1">
                  <p className="mb-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Suggested Prompts
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => ask(p)}
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                          p.includes("Report")
                            ? "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                            : "border-slate-200 bg-white text-slate-700 hover:border-crimson-300 hover:bg-red-50 hover:text-crimson-700"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* input bar */}
            <div className="border-t border-slate-200 bg-white p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything or type 'report'..."
                  aria-label="Ask SNPS AI"
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 outline-none transition focus:border-crimson-600 focus:bg-white focus:ring-2 focus:ring-red-100"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={!input.trim() || typing}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-crimson-600 text-white transition hover:bg-crimson-700 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                <span>AI API ready (Gemini / OpenAI)</span>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:+91${SCHOOL.phones[0]}`}
                    className="inline-flex items-center gap-0.5 text-slate-500 hover:text-crimson-600"
                  >
                    <Phone className="h-3 w-3" /> Call
                  </a>
                  <a
                    href={`https://wa.me/${SCHOOL.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-emerald-600 hover:text-emerald-700"
                  >
                    <MessageCircle className="h-3 w-3" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
