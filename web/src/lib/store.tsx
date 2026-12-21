"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_FACULTY,
  INITIAL_GALLERY,
  INITIAL_LEADS,
  INITIAL_NOTICES,
} from "@/data/school";
import type {
  AdmissionLead,
  ContactSubmission,
  FacultyMember,
  GalleryItem,
  JobApplication,
  LeadStatus,
  NoticeItem,
} from "@/lib/types";

const STORAGE_KEY = "snps_frontend_state_v1";

interface PersistedState {
  notices: NoticeItem[];
  gallery: GalleryItem[];
  leads: AdmissionLead[];
  faculty: FacultyMember[];
  jobApplications: JobApplication[];
  contacts: ContactSubmission[];
}

interface SiteContextValue extends PersistedState {
  hydrated: boolean;
  addNotice: (notice: Omit<NoticeItem, "id">) => void;
  updateNotice: (id: string, patch: Partial<NoticeItem>) => void;
  deleteNotice: (id: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, "id">) => void;
  deleteGalleryItem: (id: string) => void;
  addLead: (
    lead: Omit<AdmissionLead, "id" | "referenceId" | "status" | "submittedAt">
  ) => AdmissionLead;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  deleteLead: (id: string) => void;
  addFaculty: (member: Omit<FacultyMember, "id">) => void;
  updateFaculty: (id: string, patch: Partial<FacultyMember>) => void;
  deleteFaculty: (id: string) => void;
  addJobApplication: (app: Omit<JobApplication, "id" | "submittedAt">) => void;
  addContact: (submission: Omit<ContactSubmission, "id" | "submittedAt">) => void;
  resetDemoData: () => void;
}

const DEFAULT_STATE: PersistedState = {
  notices: INITIAL_NOTICES,
  gallery: INITIAL_GALLERY,
  leads: INITIAL_LEADS,
  faculty: INITIAL_FACULTY,
  jobApplications: [],
  contacts: [],
};

const SiteContext = createContext<SiteContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          setState({
            notices: Array.isArray(parsed.notices) ? parsed.notices : DEFAULT_STATE.notices,
            gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_STATE.gallery,
            leads: Array.isArray(parsed.leads) ? parsed.leads : DEFAULT_STATE.leads,
            faculty: Array.isArray(parsed.faculty) ? parsed.faculty : DEFAULT_STATE.faculty,
            jobApplications: Array.isArray(parsed.jobApplications)
              ? parsed.jobApplications
              : [],
            contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
          });
        }
      } catch {
        // Ignore corrupt localStorage entries
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const addNotice = (notice: Omit<NoticeItem, "id">) => {
    setState((prev) => ({
      ...prev,
      notices: [{ ...notice, id: makeId("n") }, ...prev.notices],
    }));
  };

  const updateNotice = (id: string, patch: Partial<NoticeItem>) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    }));
  };

  const deleteNotice = (id: string) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }));
  };

  const addGalleryItem = (item: Omit<GalleryItem, "id">) => {
    setState((prev) => ({
      ...prev,
      gallery: [{ ...item, id: makeId("g") }, ...prev.gallery],
    }));
  };

  const deleteGalleryItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  const addLead: SiteContextValue["addLead"] = (lead) => {
    const seq = 1042 + Math.floor(Math.random() * 890);
    const created: AdmissionLead = {
      ...lead,
      id: makeId("lead"),
      referenceId: `SNPS-2026-${seq}`,
      status: "New",
      submittedAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, leads: [created, ...prev.leads] }));
    return created;
  };

  const updateLeadStatus = (id: string, status: LeadStatus) => {
    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === id ? { ...l, status } : l)),
    }));
  };

  const deleteLead = (id: string) => {
    setState((prev) => ({
      ...prev,
      leads: prev.leads.filter((l) => l.id !== id),
    }));
  };

  const addFaculty = (member: Omit<FacultyMember, "id">) => {
    setState((prev) => ({
      ...prev,
      faculty: [...prev.faculty, { ...member, id: makeId("f") }],
    }));
  };

  const updateFaculty = (id: string, patch: Partial<FacultyMember>) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));
  };

  const deleteFaculty = (id: string) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.filter((f) => f.id !== id),
    }));
  };

  const addJobApplication = (app: Omit<JobApplication, "id" | "submittedAt">) => {
    setState((prev) => ({
      ...prev,
      jobApplications: [
        { ...app, id: makeId("job"), submittedAt: new Date().toISOString() },
        ...prev.jobApplications,
      ],
    }));
  };

  const addContact = (submission: Omit<ContactSubmission, "id" | "submittedAt">) => {
    setState((prev) => ({
      ...prev,
      contacts: [
        { ...submission, id: makeId("cnt"), submittedAt: new Date().toISOString() },
        ...prev.contacts,
      ],
    }));
  };

  const resetDemoData = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <SiteContext.Provider
      value={{
        ...state,
        hydrated,
        addNotice,
        updateNotice,
        deleteNotice,
        addGalleryItem,
        deleteGalleryItem,
        addLead,
        updateLeadStatus,
        deleteLead,
        addFaculty,
        updateFaculty,
        deleteFaculty,
        addJobApplication,
        addContact,
        resetDemoData,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteStore() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteStore must be used inside SiteProvider");
  }
  return ctx;
}
