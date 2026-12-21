"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  Bell,
  Download,
  Eye,
  EyeOff,
  Images,
  LayoutDashboard,
  Lock,
  LogOut,
  Pin,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { useSiteStore } from "@/lib/store";
import type {
  Department,
  GalleryCategory,
  LeadStatus,
  NoticeCategory,
} from "@/lib/types";
import { BrandLogo } from "@/components/ui/BrandLogo";

type AdminTab = "leads" | "notices" | "gallery" | "faculty";

const STATUS_BADGE: Record<LeadStatus, string> = {
  New: "bg-amber-50 text-[#7f1d1d] ring-amber-200",
  Contacted: "bg-amber-50 text-amber-800 ring-amber-200",
  Admitted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Closed: "bg-slate-100 text-slate-600 ring-slate-200",
};

export default function AdminDashboardPage() {
  const {
    notices,
    gallery,
    leads,
    faculty,
    addNotice,
    updateNotice,
    deleteNotice,
    addGalleryItem,
    deleteGalleryItem,
    updateLeadStatus,
    deleteLead,
    addFaculty,
    updateFaculty,
    deleteFaculty,
    resetDemoData,
  } = useSiteStore();

  // Demo auth gate (replaced with real Supabase Auth in backend phase)
  const [unlocked, setUnlocked] = useState(false);
  const [emailInput, setEmailInput] = useState("admin@snpschool.com");
  const [passwordInput, setPasswordInput] = useState("demo1234");
  const [tab, setTab] = useState<AdminTab>("leads");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Leads filter
  const [leadQuery, setLeadQuery] = useState("");
  const filteredLeads = useMemo(() => {
    const q = leadQuery.trim().toLowerCase();
    return leads.filter(
      (l) =>
        !q ||
        l.studentName.toLowerCase().includes(q) ||
        l.parentName.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.targetClass.toLowerCase().includes(q) ||
        l.referenceId.toLowerCase().includes(q)
    );
  }, [leads, leadQuery]);

  const exportLeadsCsv = () => {
    const header = [
      "Reference ID",
      "Student Name",
      "DOB",
      "Class",
      "Campus",
      "Parent Name",
      "Phone",
      "Email",
      "Status",
      "Submitted At",
      "Message",
    ];
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) =>
      [
        l.referenceId,
        l.studentName,
        l.dob,
        l.targetClass,
        l.campusPreference,
        l.parentName,
        l.phone,
        l.email,
        l.status,
        l.submittedAt,
        l.message,
      ]
        .map((x) => escape(String(x ?? "")))
        .join(",")
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `snps-admission-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Exported ${filteredLeads.length} leads to CSV.`);
  };

  // Notice creator state
  const [nTitle, setNTitle] = useState("");
  const [nCat, setNCat] = useState<NoticeCategory>("Circulars");
  const [nSummary, setNSummary] = useState("");
  const [nPdfName, setNPdfName] = useState("");
  const [nPinned, setNPinned] = useState(false);
  const [nUrgent, setNUrgent] = useState(false);
  const [nExpires, setNExpires] = useState("");

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nTitle.trim() || !nSummary.trim()) return;
    addNotice({
      title: nTitle.trim(),
      category: nCat,
      date: new Date().toISOString().slice(0, 10),
      summary: nSummary.trim(),
      content: nSummary.trim(),
      isPinned: nPinned,
      isPublished: true,
      isUrgent: nUrgent,
      expiresAt: nExpires || undefined,
      pdfLabel: nPdfName || undefined,
    });
    setNTitle("");
    setNSummary("");
    setNPdfName("");
    setNPinned(false);
    setNUrgent(false);
    setNExpires("");
    notify("Notice published live on /notices & Home ticker.");
  };

  // Gallery creator state
  const [gTitle, setGTitle] = useState("");
  const [gAlbum, setGAlbum] = useState<GalleryCategory>("Annual Day");
  const [gCaption, setGCaption] = useState("");
  const [gTone, setGTone] = useState<"navy" | "crimson" | "gold" | "teal" | "indigo">("navy");
  const [gPreviewUrl, setGPreviewUrl] = useState<string | undefined>(undefined);

  const handleGalleryFile = (file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      notify("Image exceeds 5 MB limit.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setGPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitle.trim()) return;
    addGalleryItem({
      title: gTitle.trim(),
      album: gAlbum,
      date: new Date().toISOString().slice(0, 10),
      caption: gCaption.trim() || "Added from Staff Admin Dashboard",
      location: "Mirzapur Campus",
      tone: gTone,
      aspect: "square",
      iconName: gAlbum === "Sports" ? "trophy" : gAlbum === "Labs" ? "microscope" : "building",
      imageUrl: gPreviewUrl,
    });
    setGTitle("");
    setGCaption("");
    setGPreviewUrl(undefined);
    notify("Gallery item added live on /gallery.");
  };

  // Faculty creator state
  const [fName, setFName] = useState("");
  const [fDesignation, setFDesignation] = useState("");
  const [fDept, setFDept] = useState<Department>("Science & Math");
  const [fSubject, setFSubject] = useState("");
  const [fQual, setFQual] = useState("");
  const [fExp, setFExp] = useState("5");

  const handleAddFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName.trim() || !fDesignation.trim()) return;
    addFaculty({
      name: fName.trim(),
      designation: fDesignation.trim(),
      department: fDept,
      subject: fSubject.trim() || "General",
      qualification: fQual.trim() || "B.Ed.",
      experienceYears: Number(fExp) || 1,
      email: "contact@snpschool.com",
      bio: "Added via Staff Admin Panel preview. Replace with official biography.",
      highlights: ["Dedicated educator", "Student mentorship"],
      tone: "navy",
      isActive: true,
    });
    setFName("");
    setFDesignation("");
    setFSubject("");
    setFQual("");
    notify("Faculty profile added live on /faculty.");
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-navy-950 p-4 text-white">
        <div className="pointer-events-none fixed inset-0 bg-heritage-texture" />
        <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white/8 p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <BrandLogo variant="light" size="sm" />
            <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-300 uppercase">
              UI Preview
            </span>
          </div>

          <h1 className="mt-7 font-display text-2xl font-bold text-white">
            Staff Admin Portal
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Interactive frontend preview of the protected CMS dashboard. All
            edits sync live with the public pages via local browser storage.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setUnlocked(true);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Staff Email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Password
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-crimson-500"
            >
              <Lock className="h-4 w-4" />
              Enter Admin Dashboard Preview
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Supabase Auth Ready
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Toast */}
      {toast && (
        <div className="fixed right-4 bottom-4 z-50 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-xl ring-1 ring-white/15">
          {toast}
        </div>
      )}

      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 bg-navy-950 text-slate-200 lg:w-64">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <Link href="/">
              <BrandLogo variant="light" size="sm" />
            </Link>
          </div>

          <div className="p-3">
            <div className="mb-2 px-3 pt-2 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              Management
            </div>
            <nav className="grid grid-cols-2 gap-1 lg:grid-cols-1">
              {[
                { id: "leads" as const, label: "Admission Leads", icon: Users, count: leads.length },
                { id: "notices" as const, label: "Notice Manager", icon: Bell, count: notices.length },
                { id: "gallery" as const, label: "Gallery Manager", icon: Images, count: gallery.length },
                { id: "faculty" as const, label: "Faculty Manager", icon: UserPlus, count: faculty.length },
              ].map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-crimson-600 text-white"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-white/10 text-slate-400"
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 space-y-1 border-t border-white/10 pt-4">
              <Link
                href="/"
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                View Live Website
              </Link>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  notify("Demo data reset to defaults.");
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Demo Data
              </button>
              <button
                type="button"
                onClick={() => setUnlocked(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-red-300 transition hover:bg-amber-500/15"
              >
                <LogOut className="h-4 w-4" />
                Lock Preview
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-8">
          {/* Header Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson-600 uppercase">
                <LayoutDashboard className="h-3.5 w-3.5" />
                Staff Dashboard • Local Preview Mode
              </div>
              <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {tab === "leads" && "Admission Leads Viewer"}
                {tab === "notices" && "Notice & Circular Manager"}
                {tab === "gallery" && "Gallery Album Manager"}
                {tab === "faculty" && "Faculty Directory Manager"}
              </h1>
            </div>
            <span className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
              Changes persist in your browser until backend is connected
            </span>
          </div>

          {/* KPI Strip */}
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Total Enquiries", value: leads.length, tone: "text-[#7f1d1d]" },
              { label: "New Leads", value: leads.filter((l) => l.status === "New").length, tone: "text-crimson-600" },
              { label: "Active Notices", value: notices.filter((n) => n.isPublished).length, tone: "text-emerald-700" },
              { label: "Active Faculty", value: faculty.filter((f) => f.isActive).length, tone: "text-navy-900" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <p className={`mt-1 font-display text-2xl font-bold ${kpi.tone}`}>
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          {/* TAB: LEADS */}
          {tab === "leads" && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={leadQuery}
                    onChange={(e) => setLeadQuery(e.target.value)}
                    placeholder="Search student, parent, phone..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none focus:border-crimson-600 focus:bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={exportLeadsCsv}
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      <th className="px-4 py-3">Ref / Student</th>
                      <th className="px-4 py-3">Class / Campus</th>
                      <th className="px-4 py-3">Parent &amp; Contact</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3.5">
                          <div className="font-semibold text-slate-900">
                            {lead.studentName}
                          </div>
                          <div className="text-xs text-slate-500">
                            {lead.referenceId}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-medium text-slate-800">
                            {lead.targetClass}
                          </div>
                          <div className="text-xs text-slate-500">
                            {lead.campusPreference}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="text-slate-800">{lead.parentName}</div>
                          <div className="text-xs text-slate-500">
                            {lead.phone}
                            {lead.email ? ` • ${lead.email}` : ""}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <select
                            value={lead.status}
                            onChange={(e) => {
                              updateLeadStatus(
                                lead.id,
                                e.target.value as LeadStatus
                              );
                              notify(`Status updated to ${e.target.value}`);
                            }}
                            aria-label={`Status for ${lead.studentName}`}
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 outline-none ${
                              STATUS_BADGE[lead.status]
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Admitted">Admitted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              deleteLead(lead.id);
                              notify("Lead removed.");
                            }}
                            aria-label={`Delete ${lead.studentName}`}
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: NOTICES */}
          {tab === "notices" && (
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
              <form
                onSubmit={handleCreateNotice}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-5"
              >
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Plus className="h-5 w-5 text-crimson-600" />
                  Publish New Notice
                </h2>
                <input
                  type="text"
                  required
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  placeholder="Notice headline"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={nCat}
                    onChange={(e) => setNCat(e.target.value as NoticeCategory)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="Circulars">Circulars</option>
                    <option value="Exams">Exams</option>
                    <option value="Holidays">Holidays</option>
                    <option value="Events">Events</option>
                  </select>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={nPinned}
                      onChange={(e) => setNPinned(e.target.checked)}
                      className="accent-crimson-600"
                    />
                    Mark Important
                  </label>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                    <input
                      type="checkbox"
                      checked={nUrgent}
                      onChange={(e) => setNUrgent(e.target.checked)}
                      className="accent-crimson-600"
                    />
                    Show as Urgent Popup
                  </label>
                  <input
                    type="date"
                    value={nExpires}
                    onChange={(e) => setNExpires(e.target.value)}
                    aria-label="Auto-expiry date (optional)"
                    title="Auto-expiry date (optional)"
                    className="rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-700 outline-none focus:border-crimson-600"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  value={nSummary}
                  onChange={(e) => setNSummary(e.target.value)}
                  placeholder="Brief notice details for parents..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600"
                />
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Optional Circular PDF (max 10 MB)
                  </label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setNPdfName(e.target.files?.[0]?.name ?? "")}
                    className="mt-1 block w-full text-xs text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-crimson-600 py-2.5 text-sm font-semibold text-white hover:bg-crimson-700"
                >
                  Publish Notice Live
                </button>
              </form>

              <div className="space-y-3 xl:col-span-7">
                {notices.map((n) => (
                  <div
                    key={n.id}
                    className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[#7f1d1d]">
                          {n.category}
                        </span>
                        <span className="text-slate-500">{n.date}</span>
                        {!n.isPublished && (
                          <span className="rounded-full bg-slate-200 px-2 py-0.5 text-slate-600">
                            Hidden
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-semibold text-slate-900">
                        {n.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">{n.summary}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateNotice(n.id, { isUrgent: !n.isUrgent })}
                        title="Toggle urgent popup"
                        className={`rounded-lg p-2 ${
                          n.isUrgent
                            ? "bg-amber-100 text-crimson-700"
                            : "text-slate-400 hover:bg-slate-100"
                        }`}
                      >
                        <AlertTriangle className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateNotice(n.id, { isPinned: !n.isPinned })}
                        title="Toggle important"
                        className={`rounded-lg p-2 ${
                          n.isPinned
                            ? "bg-amber-100 text-amber-800"
                            : "text-slate-400 hover:bg-slate-100"
                        }`}
                      >
                        <Pin className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateNotice(n.id, { isPublished: !n.isPublished })
                        }
                        title="Toggle visibility"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        {n.isPublished ? (
                          <Eye className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteNotice(n.id);
                          notify("Notice deleted.");
                        }}
                        title="Delete notice"
                        className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: GALLERY */}
          {tab === "gallery" && (
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
              <form
                onSubmit={handleAddGallery}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-4"
              >
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Plus className="h-5 w-5 text-crimson-600" />
                  Add Gallery Photo
                </h2>
                <input
                  type="text"
                  required
                  value={gTitle}
                  onChange={(e) => setGTitle(e.target.value)}
                  placeholder="Photo title"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={gAlbum}
                    onChange={(e) => setGAlbum(e.target.value as GalleryCategory)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="Annual Day">Annual Day</option>
                    <option value="Sports">Sports</option>
                    <option value="Labs">Labs</option>
                    <option value="Campus">Campus</option>
                    <option value="Hostel">Hostel</option>
                  </select>
                  <select
                    value={gTone}
                    onChange={(e) =>
                      setGTone(
                        e.target.value as "navy" | "crimson" | "gold" | "teal" | "indigo"
                      )
                    }
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="navy">Navy</option>
                    <option value="crimson">Crimson</option>
                    <option value="gold">Gold</option>
                    <option value="teal">Teal</option>
                    <option value="indigo">Indigo</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={gCaption}
                  onChange={(e) => setGCaption(e.target.value)}
                  placeholder="Caption"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600"
                />
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Upload Image (optional preview, max 5 MB)
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => handleGalleryFile(e.target.files?.[0])}
                    className="mt-1 block w-full text-xs text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-crimson-600 py-2.5 text-sm font-semibold text-white hover:bg-crimson-700"
                >
                  Add to Gallery
                </button>
              </form>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:col-span-8">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <div className="min-w-0">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                        {item.album}
                      </span>
                      <p className="mt-1 truncate text-sm font-bold text-slate-900">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {item.caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteGalleryItem(item.id);
                        notify("Removed from gallery.");
                      }}
                      className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-red-600"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: FACULTY */}
          {tab === "faculty" && (
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
              <form
                onSubmit={handleAddFaculty}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-4"
              >
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <UserPlus className="h-5 w-5 text-crimson-600" />
                  Add Faculty Member
                </h2>
                <input
                  type="text"
                  required
                  value={fName}
                  onChange={(e) => setFName(e.target.value)}
                  placeholder="Full name (e.g., Mrs. Neha Gupta)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none"
                />
                <input
                  type="text"
                  required
                  value={fDesignation}
                  onChange={(e) => setFDesignation(e.target.value)}
                  placeholder="Designation (e.g., TGT Mathematics)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none"
                />
                <select
                  value={fDept}
                  onChange={(e) => setFDept(e.target.value as Department)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                >
                  <option value="Leadership">Leadership</option>
                  <option value="Science & Math">Science &amp; Math</option>
                  <option value="Languages & Humanities">Languages &amp; Humanities</option>
                  <option value="Computer & Digital">Computer &amp; Digital</option>
                  <option value="Primary Wing">Primary Wing</option>
                  <option value="Sports & Arts">Sports &amp; Arts</option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={fSubject}
                    onChange={(e) => setFSubject(e.target.value)}
                    placeholder="Subject"
                    className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none"
                  />
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={fExp}
                    onChange={(e) => setFExp(e.target.value)}
                    placeholder="Yrs exp"
                    className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={fQual}
                  onChange={(e) => setFQual(e.target.value)}
                  placeholder="Qualification (e.g., M.Sc., B.Ed.)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-crimson-600 py-2.5 text-sm font-semibold text-white hover:bg-crimson-700"
                >
                  Add Faculty Profile
                </button>
              </form>

              <div className="space-y-3 xl:col-span-8">
                {faculty.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-slate-900">
                          {member.name}
                        </p>
                        {!member.isActive && (
                          <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                            Archived
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">
                        {member.designation} • {member.department} •{" "}
                        {member.qualification}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateFaculty(member.id, { isActive: !member.isActive })
                        }
                        title="Archive / restore"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <Archive className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteFaculty(member.id);
                          notify("Faculty profile deleted.");
                        }}
                        title="Delete profile"
                        className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
