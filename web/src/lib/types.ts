export type NoticeCategory = "Circulars" | "Exams" | "Holidays" | "Events";

export interface NoticeItem {
  id: string;
  title: string;
  category: NoticeCategory;
  date: string; // YYYY-MM-DD
  summary: string;
  content: string;
  isPinned: boolean;
  isPublished: boolean;
  isUrgent?: boolean;
  expiresAt?: string; // Optional YYYY-MM-DD auto-expiry for urgent banner/popup
  pdfLabel?: string;
  pdfUrl?: string; // Optional real PDF path later (e.g., /docs/notice.pdf)
}

export type GalleryCategory = "Annual Day" | "Sports" | "Labs" | "Campus" | "Hostel";

export interface GalleryItem {
  id: string;
  title: string;
  album: GalleryCategory;
  date: string;
  caption: string;
  location: string;
  tone: "navy" | "crimson" | "gold" | "teal" | "slate" | "indigo";
  aspect: "wide" | "tall" | "square";
  iconName:
    | "building"
    | "trophy"
    | "microscope"
    | "music"
    | "book"
    | "monitor"
    | "bed"
    | "heart"
    | "users"
    | "compass";
  imageUrl?: string; // Optional real image URL later
}

export type LeadStatus = "New" | "Contacted" | "Admitted" | "Closed";

export interface AdmissionLead {
  id: string;
  referenceId: string;
  studentName: string;
  dob: string;
  targetClass: string;
  previousSchool: string;
  campusPreference: string;
  parentName: string;
  phone: string;
  email: string;
  message: string;
  consentGiven: boolean;
  status: LeadStatus;
  submittedAt: string;
}

export type Department =
  | "Leadership"
  | "Science & Math"
  | "Languages & Humanities"
  | "Computer & Digital"
  | "Sports & Arts"
  | "Primary Wing";

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: Department;
  subject: string;
  qualification: string;
  experienceYears: number;
  email: string;
  bio: string;
  highlights: string[];
  tone: "navy" | "crimson" | "gold" | "teal" | "indigo";
  isActive: boolean;
  photoUrl?: string; // Optional real portrait path later
}

export interface JobApplication {
  id: string;
  fullName: string;
  roleApplied: string;
  phone: string;
  email: string;
  qualification: string;
  experience: string;
  coverNote: string;
  submittedAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  campus: string;
  subject: string;
  message: string;
  submittedAt: string;
}
