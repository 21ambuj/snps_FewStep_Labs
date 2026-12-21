import type {
  AdmissionLead,
  FacultyMember,
  GalleryItem,
  NoticeItem,
} from "@/lib/types";

// School profile, verified from snpschool.com.
// Entries tagged [REPLACE] or [Confirm] still need final input from the office.
export const SCHOOL = {
  name: "S.N. Public School",
  fullName: "S.N. Public School, Mirzapur",
  shortName: "SNPS",
  tagline: "Disciplined Learning. Character First. Future Ready.",
  subTagline:
    "Co-educational English-medium CBSE 10+2 institution nurturing young minds across Mirzapur since June 1998.",
  foundedYear: 1998,
  foundedLabel: "June 1998",
  founder: "Mr. J.N. Singh (Rtd. Military Officer)",
  board: "Central Board of Secondary Education (CBSE), New Delhi",
  curriculumScheme: "All India Scheme (10+2)",
  affiliationNo: "213XXXX [REPLACE]",
  schoolCode: "7XXXX [REPLACE]",
  udiseCode: "0969XXXXXX [REPLACE]",
  ageGroup: "3–18 Years (Pre-Primary to Class XII)",
  academicSession: "2026–27",
  email: "contact@snpschool.com",
  phones: ["9305346981", "9307980460"],
  whatsappNumber: "919305346981",
  officeHours: "Mon – Sat: 8:00 AM – 2:30 PM (Closed on 2nd Saturdays & Public Holidays)",
  campuses: [
    {
      id: "musaffarganj",
      name: "Musaffarganj Campus",
      label: "City Branch",
      address: "Musaffarganj, Mirzapur, Uttar Pradesh [Add PIN]",
      phone: "9305346981",
      timings: "8:00 AM – 2:30 PM",
      grades: "Pre-Primary to Middle Wing [Confirm]",
      mapsQuery: "Musaffarganj Mirzapur Uttar Pradesh",
    },
    {
      id: "lohandi",
      name: "Lohandi Campus",
      label: "Main Residential Campus",
      address: "Lohandi, Mirzapur, Uttar Pradesh [Add PIN]",
      phone: "9307980460",
      timings: "8:00 AM – 2:30 PM",
      grades: "Primary to Senior Secondary (10+2) & Hostel [Confirm]",
      mapsQuery: "Lohandi Mirzapur Uttar Pradesh",
    },
  ],
  socials: {
    youtube: "https://www.youtube.com/", // [REPLACE with official channel URL]
    facebook: "#", // [REPLACE]
    instagram: "#", // [REPLACE]
  },
  siteUrl: "https://snpschool.com",
} as const;

// Edit your developer details here — shown in the Footer "Developer" modal.
export const DEVELOPER = {
  company: "FewStep Labs",
  byline: "FewStep Labs by Ambuj Maurya",
  name: "Ambuj Maurya",
  role: "Full-Stack Web & Modern App Development",
  website: "https://fewsteplabs.in",
  websiteLabel: "fewsteplabs.in",
  email: "ambuj20maurya@gmail.com",
  linkedin: "https://www.linkedin.com/in/21ambuj",
  linkedinLabel: "linkedin.com/in/21ambuj",
  tagline:
    "Builds all types of modern websites, full-stack web apps, admin dashboards, and digital platforms designed for speed, security, and mobile users.",
} as const;

export const HERO_SLIDES = [
  {
    id: "heritage",
    eyebrow: "Established June 1998 • Mirzapur, U.P.",
    headline: "Shaping Confident Scholars & Responsible Citizens",
    description:
      "Rooted in military discipline and Indian values, S.N. Public School blends CBSE 10+2 academic rigor with smart classrooms, holistic skills, and residential care.",
    primaryCta: { label: "Admissions Open 2026–27", href: "/admissions" },
    secondaryCta: { label: "Explore Campus", href: "/campus" },
    badge: "CBSE All India Scheme • 10+2",
    tone: "navy" as const,
    visualTitle: "Main Campus Exterior",
    visualSubtitle: "Drop official hero banner in /public/images/hero-1.jpg",
  },
  {
    id: "academics",
    eyebrow: "Modern Pedagogy • Smart Learning",
    headline: "Every Child Discovers Their True Potential",
    description:
      "Interactive smart classes, dedicated computer education, guided library hours, and structured assessment prepare learners for board excellence and life beyond exams.",
    primaryCta: { label: "View Academics", href: "/academics" },
    secondaryCta: { label: "Latest Notices", href: "/notices" },
    badge: "Nursery to Senior Secondary",
    tone: "crimson" as const,
    visualTitle: "Smart Classroom & Digital Lab",
    visualSubtitle: "Drop official photo in /public/images/hero-2.jpg",
  },
  {
    id: "hostel",
    eyebrow: "Two Campuses • Safe Hostel Living",
    headline: "A Disciplined Home Away From Home",
    description:
      "Serving families across Musaffarganj, Lohandi, and neighboring districts with supervised hostel living, medical care, balanced routines, and character mentorship.",
    primaryCta: { label: "Hostel & Facilities", href: "/campus#hostel" },
    secondaryCta: { label: "Book a Campus Visit", href: "/contact" },
    badge: "Musaffarganj & Lohandi, Mirzapur",
    tone: "gold" as const,
    visualTitle: "Campus Life & Residential Hostel",
    visualSubtitle: "Drop official photo in /public/images/hero-3.jpg",
  },
];

export const STATS = [
  {
    value: 28,
    suffix: "+",
    label: "Years of Excellence",
    detail: "Serving Mirzapur since 1998",
  },
  {
    value: 1800,
    suffix: "+",
    label: "Students Enrolled",
    detail: "Placeholder — update with live count",
  },
  {
    value: 85,
    suffix: "+",
    label: "Dedicated Educators",
    detail: "Placeholder — update with staff count",
  },
  {
    value: 98,
    suffix: "%",
    label: "Board Pass Rate",
    detail: "Placeholder — CBSE Class X & XII",
  },
];

export const MESSAGES = {
  director: {
    role: "Director's Message",
    name: "Mr. J.N. Singh [Verify Current Role]",
    title: "Founder & Director • Rtd. Military Officer",
    quote:
      "Nothing in this world can take the place of persistence, commitment, and determination. At S.N. Public School, we shape disciplined minds ready to serve society.",
    paragraphs: [
      "Founded in June 1998 with a vision to bring quality modern education rooted in Indian culture to the children of Mirzapur and beyond, S.N. Public School welcomes learners from all walks of life irrespective of caste, creed, religion, or background.",
      "Persistence, focused effort, and unwavering character form the backbone of everything we teach inside our classrooms, laboratories, playgrounds, and hostel. Our commitment is to nurture self-belief so every student discovers their highest potential.",
    ],
  },
  vision:
    "To unlock every student's innate potential through disciplined, value-rich, modern education—empowering them to excel academically and contribute meaningfully to society and the nation.",
  mission:
    "To provide accessible, high-quality CBSE 10+2 schooling enriched with Indian cultural values, smart classroom instruction, skill development, healthcare awareness, and strong teacher–parent partnership.",
};

export const CORE_FACILITIES = [
  {
    id: "smart-classes",
    title: "Smart Classes",
    category: "Academics",
    tag: "Verified on snpschool.com",
    summary:
      "Audio-visual interactive classrooms that transform complex science, mathematics, and language concepts into engaging visual lessons.",
    highlights: [
      "Digital curriculum modules aligned with CBSE",
      "Concept visualization for stronger retention",
      "Interactive quizzes and revision sessions",
    ],
    iconName: "monitor" as const,
    tone: "navy" as const,
  },
  {
    id: "library",
    title: "Central Library",
    category: "Academics",
    tag: "Verified on snpschool.com",
    summary:
      "A quiet, well-catalogued reading space encouraging daily reading habits with textbooks, reference encyclopedias, periodicals, and literature.",
    highlights: [
      "Age-appropriate fiction and non-fiction shelves",
      "CBSE reference guides & competitive exam prep",
      "Dedicated weekly reading periods",
    ],
    iconName: "book" as const,
    tone: "gold" as const,
  },
  {
    id: "computer-education",
    title: "Computer Education",
    category: "Technology",
    tag: "Verified on snpschool.com",
    summary:
      "Structured IT literacy starting from foundational computing to programming logic, digital safety, and productivity tools.",
    highlights: [
      "Hands-on workstation lab for practical classes",
      "Foundation in MS Office, coding & internet ethics",
      "Guided faculty supervision during lab hours",
    ],
    iconName: "cpu" as const,
    tone: "indigo" as const,
  },
  {
    id: "medical-care",
    title: "Medical Care & Wellness",
    category: "Care & Safety",
    tag: "Verified on snpschool.com",
    summary:
      "On-campus first-aid readiness, routine student health awareness, and prompt coordination with parents and nearby medical facilities.",
    highlights: [
      "Equipped first-aid & rest room on campus",
      "Regular hygiene & wellness check-ups [Confirm]",
      "Emergency parent communication protocol",
    ],
    iconName: "heart" as const,
    tone: "crimson" as const,
  },
  {
    id: "skills-development",
    title: "Skills Development",
    category: "Co-Curricular",
    tag: "Verified on snpschool.com",
    summary:
      "Practical communication, leadership, debate, cultural arts, and discipline-building activities that prepare students for real-world challenges.",
    highlights: [
      "Public speaking, quiz & house competitions",
      "Values education & team leadership drills",
      "Creative arts, music & cultural celebrations",
    ],
    iconName: "sparkles" as const,
    tone: "teal" as const,
  },
  {
    id: "hostel",
    title: "Residential Hostel",
    category: "Residential",
    tag: "Verified nav item on snpschool.com",
    summary:
      "Safe, structured residential facilities fostering self-reliance, regular study routines, nutritious meals, and round-the-clock supervision.",
    highlights: [
      "Disciplined daily timetable (study, sports, rest)",
      "Dedicated warden supervision & parent contact hours",
      "Hygienic dining and evening prep support [Confirm]",
    ],
    iconName: "bed" as const,
    tone: "slate" as const,
  },
  {
    id: "science-labs",
    title: "Science & Math Labs",
    category: "Academics",
    tag: "Placeholder — confirm details",
    summary:
      "Practical discovery spaces for Physics, Chemistry, Biology, and Mathematics supporting experiential CBSE curriculum standards.",
    highlights: [
      "Supervised practical experiments for Classes IX–XII",
      "Safety-first lab guidelines and equipment",
      "Annual science exhibition & project mentoring",
    ],
    iconName: "microscope" as const,
    tone: "navy" as const,
  },
  {
    id: "transport-safety",
    title: "Transport & Campus Safety",
    category: "Care & Safety",
    tag: "Placeholder — confirm routes",
    summary:
      "Well-coordinated local conveyance coverage across Mirzapur and secure, monitored campus entry procedures.",
    highlights: [
      "Scheduled pick-up & drop routes [Confirm areas]",
      "Visitor gate register & supervised dispersal",
      "CCTV coverage across key campus zones [Confirm]",
    ],
    iconName: "shield" as const,
    tone: "gold" as const,
  },
];

export const ACADEMIC_WINGS = [
  {
    id: "pre-primary",
    label: "Pre-Primary",
    classes: "Playgroup – UKG",
    age: "Ages 3 – 5",
    focus: "Joyful Discovery & Foundational Habits",
    summary:
      "Activity-based learning building curiosity, early numeracy, phonics, motor skills, social warmth, and Indian cultural manners in a nurturing setting.",
    subjects: [
      "Phonics & Early English",
      "Number Concepts & Shapes",
      "Hindi Varnamala & Rhymes",
      "Art, Craft & Clay Play",
      "Music, Rhythm & Games",
      "Good Habits & Storytelling",
    ],
    pedagogy: "Play-way, visual storytelling, guided outdoor activity, and gentle parent updates.",
  },
  {
    id: "primary",
    label: "Primary Wing",
    classes: "Classes I – V",
    age: "Ages 6 – 10",
    focus: "Strong Fundamentals & Curiosity",
    summary:
      "Building confident readers, articulate writers, and logical thinkers through smart classrooms, hands-on projects, computer basics, and daily reading.",
    subjects: [
      "English Language & Literature",
      "Hindi",
      "Mathematics",
      "Environmental Studies (EVS)",
      "Computer Education",
      "General Knowledge, Art & PE",
    ],
    pedagogy: "Concept-first instruction supported by digital smart boards and continuous formative checks.",
  },
  {
    id: "middle",
    label: "Middle Wing",
    classes: "Classes VI – VIII",
    age: "Ages 11 – 13",
    focus: "Analytical Thinking & Skill Building",
    summary:
      "Transitioning learners toward subject specialization, structured note-making, scientific inquiry, debating, and disciplined exam readiness.",
    subjects: [
      "English & Hindi",
      "Third Language (Sanskrit) [Confirm]",
      "Mathematics",
      "Science (Physics, Chem, Bio)",
      "Social Science",
      "Computer Science & Life Skills",
    ],
    pedagogy: "Lab demonstrations, project-based assignments, quiz leagues, and mentored revision.",
  },
  {
    id: "senior",
    label: "Secondary & 10+2",
    classes: "Classes IX – XII",
    age: "Ages 14 – 18",
    focus: "CBSE Board Excellence & Career Readiness",
    summary:
      "Rigorous preparation under the CBSE All India Scheme (10+2) with regular mock exams, practical lab mastery, doubt-clearing clinics, and career guidance.",
    subjects: [
      "Science Stream: PCM / PCB [Confirm]",
      "Commerce Stream [Confirm]",
      "Humanities / Optional Subjects [Confirm]",
      "English Core",
      "Computer Science / IP / PE [Confirm]",
      "Board Mock Tests & Career Counseling",
    ],
    pedagogy: "Structured test series, individualized feedback, practical mastery, and exam temperament coaching.",
  },
];

export const EXAM_SYSTEM_STEPS = [
  {
    phase: "Continuous Checks",
    title: "Periodic & Unit Assessments",
    description:
      "Regular class quizzes, oral checks, and unit tests keep students consistent throughout the term rather than cramming before finals.",
  },
  {
    phase: "Term 1",
    title: "Half-Yearly Examination",
    description:
      "Comprehensive syllabus evaluation paired with notebooks, lab practicals, and speaking/activity enrichment marks.",
  },
  {
    phase: "Feedback Loop",
    title: "Parent–Teacher Meets (PTM)",
    description:
      "Detailed report cards and one-on-one discussions help parents and teachers co-plan academic strengths and support areas.",
  },
  {
    phase: "Term 2",
    title: "Annual & Pre-Board Exams",
    description:
      "Full-syllabus annual assessments for Classes I–IX/XI and CBSE-pattern pre-board series for Classes X & XII.",
  },
];

export const ACADEMIC_CALENDAR = [
  { month: "April", event: "New Academic Session Begins & Orientation", type: "Academic" },
  { month: "May", event: "Unit Test I & Summer Activity Workshops", type: "Exam" },
  { month: "June", event: "Summer Vacation (Dates as per circular)", type: "Holiday" },
  { month: "July", event: "School Reopens • Inter-House Competitions", type: "Event" },
  { month: "August", event: "Independence Day Celebration & Science Quiz", type: "Event" },
  { month: "September", event: "Half-Yearly Examinations (Term 1)", type: "Exam" },
  { month: "October", event: "Term 1 PTM & Autumn Break", type: "Holiday" },
  { month: "November", event: "Annual Sports Meet & Cultural Fest", type: "Event" },
  { month: "December", event: "Pre-Board Exam I (X & XII) • Winter Break", type: "Exam" },
  { month: "January", event: "Republic Day • Practical Exams (XI–XII)", type: "Event" },
  { month: "February", event: "Annual Examinations & Board Exam Prep", type: "Exam" },
  { month: "March", event: "Annual Results • New Admission Counseling", type: "Academic" },
];

export const MANDATORY_DISCLOSURES = [
  { label: "Affiliation / Extension Letter (CBSE)", ref: "Pending PDF upload", size: "PDF" },
  { label: "Trust / Society Registration Certificate", ref: "Pending PDF upload", size: "PDF" },
  { label: "No Objection Certificate (NOC)", ref: "Pending PDF upload", size: "PDF" },
  { label: "Recognition Certificate (RTE Act)", ref: "Pending PDF upload", size: "PDF" },
  { label: "Building Safety Certificate", ref: "Pending PDF upload", size: "PDF" },
  { label: "Fire Safety Certificate", ref: "Pending PDF upload", size: "PDF" },
  { label: "Water, Health & Sanitation Certificate", ref: "Pending PDF upload", size: "PDF" },
  { label: "Annual Fee Structure & Academic Calendar", ref: "Pending PDF upload", size: "PDF" },
  { label: "SMC & PTA Committee List", ref: "Pending PDF upload", size: "PDF" },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Online Enquiry",
    description: "Submit the 2-step enquiry form below or call the admission desk directly.",
  },
  {
    step: "02",
    title: "Campus Visit & Counseling",
    description: "Tour Musaffarganj or Lohandi campus and meet our admission counselor.",
  },
  {
    step: "03",
    title: "Interaction / Readiness Check",
    description: "Age-appropriate student interaction and basic academic readiness review.",
  },
  {
    step: "04",
    title: "Document Verification & Fee",
    description: "Submit required certificates, complete admission form, and confirm seat.",
  },
];

export const ADMISSION_DOCUMENTS = [
  { id: "birth", label: "Birth Certificate (Municipal / Hospital record)", note: "Copy + original for verification" },
  { id: "aadhaar", label: "Student & Parent Aadhaar Card", note: "Self-attested photocopy" },
  { id: "photos", label: "Passport-size Photographs", note: "4 copies of student, 2 of parents" },
  { id: "tc", label: "Transfer Certificate (TC)", note: "Mandatory for Class II and above" },
  { id: "report", label: "Previous Year Report Card / Mark Sheet", note: "Applicable for Classes I–XII" },
  { id: "caste", label: "Caste / Category Certificate (if applicable)", note: "Optional, as per norms" },
  { id: "hostel-med", label: "Medical Fitness Certificate", note: "Required for Hostel applicants" },
];

export const FEE_STRUCTURE_PLACEHOLDER = [
  { group: "Pre-Primary (Playgroup – UKG)", admissionFee: "₹ [Update]", quarterlyTuition: "₹ [Update]", labComputer: "Included" },
  { group: "Primary (Classes I – V)", admissionFee: "₹ [Update]", quarterlyTuition: "₹ [Update]", labComputer: "₹ [Update]" },
  { group: "Middle (Classes VI – VIII)", admissionFee: "₹ [Update]", quarterlyTuition: "₹ [Update]", labComputer: "₹ [Update]" },
  { group: "Secondary (Classes IX – X)", admissionFee: "₹ [Update]", quarterlyTuition: "₹ [Update]", labComputer: "₹ [Update]" },
  { group: "Senior Secondary (Classes XI – XII)", admissionFee: "₹ [Update]", quarterlyTuition: "₹ [Update]", labComputer: "₹ [Update]" },
  { group: "Residential Hostel (Optional)", admissionFee: "₹ [Update]", quarterlyTuition: "₹ [Update] / Term", labComputer: "Meals + Lodging" },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "The discipline and personal care our daughter receives at S.N. Public School have transformed her confidence. Teachers are approachable and genuinely invested in every child.",
    author: "Parent of Class VIII Student [Sample]",
    relation: "Mirzapur • Verify real quote",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Smart classes and regular unit tests helped my son build strong fundamentals before board exams. We value the calm, respectful culture the school has maintained for decades.",
    author: "Parent of Class X Student [Sample]",
    relation: "Lohandi Campus • Verify real quote",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Starting from the morning assembly to evening hostel study hours, SNPS taught me time management, teamwork, and integrity that still guide me in college.",
    author: "Alumnus, Batch of 2022 [Sample]",
    relation: "Engineering Undergraduate • Verify real quote",
    rating: 5,
  },
];

export const OPEN_POSITIONS = [
  {
    id: "pgt-math",
    title: "PGT – Mathematics",
    department: "Senior Secondary (XI–XII)",
    campus: "Lohandi Campus",
    type: "Full-Time",
    qualification: "M.Sc. (Maths) + B.Ed.",
  },
  {
    id: "tgt-english",
    title: "TGT – English & Communication",
    department: "Middle & Secondary Wing",
    campus: "Musaffarganj / Lohandi",
    type: "Full-Time",
    qualification: "B.A./M.A. (English) + B.Ed.",
  },
  {
    id: "computer-teacher",
    title: "Computer Education Instructor",
    department: "IT & Digital Labs",
    campus: "Both Campuses",
    type: "Full-Time",
    qualification: "BCA / MCA / B.Tech (CS)",
  },
  {
    id: "prt-all",
    title: "PRT – Primary Teacher (All Subjects)",
    department: "Primary Wing (I–V)",
    campus: "Musaffarganj Campus",
    type: "Full-Time",
    qualification: "Graduate + D.El.Ed. / B.Ed.",
  },
  {
    id: "hostel-warden",
    title: "Residential Hostel Warden",
    department: "Hostel Administration",
    campus: "Lohandi Campus",
    type: "Residential",
    qualification: "Graduate with prior school/hostel experience",
  },
];

export const PRESS_EVENTS = [
  {
    id: "pe1",
    date: "August 2026",
    title: "Independence Day Cultural Parade & Patriotic Showcase",
    category: "Campus Event",
    summary:
      "Students from both campuses presented march-past drills, songs, and skits celebrating India's heritage and values.",
  },
  {
    id: "pe2",
    date: "November 2025",
    title: "Annual Sports & Athletics Meet",
    category: "Sports",
    summary:
      "Inter-house track races, relay competitions, and teamwork showcases fostering sportsmanship and physical fitness.",
  },
  {
    id: "pe3",
    date: "January 2026",
    title: "Science & Skill Development Exhibition",
    category: "Academics",
    summary:
      "Working science models, computer projects, and creative exhibits designed and demonstrated by students.",
  },
];

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: "n-urgent-1",
    title: "Revised Winter Morning Timing — Nursery to Class VIII",
    category: "Holidays",
    date: "2026-12-21",
    summary:
      "Due to morning fog and cold wave conditions, classes for Nursery to VIII will start at 9:30 AM until further notice.",
    content:
      "In the interest of student safety during cold wave mornings, school timings for Classes Nursery to VIII are temporarily revised to 9:30 AM – 2:30 PM. Classes IX to XII will follow their regular exam preparation schedule. Parents are requested to ensure students wear full winter uniform including blazer/sweater and cap.",
    isPinned: true,
    isPublished: true,
    isUrgent: true,
    expiresAt: "2027-01-31",
    pdfLabel: "Winter_Timing_Order.pdf (Placeholder)",
  },
  {
    id: "n-1",
    title: "Admissions Open for Academic Session 2026–27 (All Classes)",
    category: "Circulars",
    date: "2026-12-18",
    summary:
      "Registration and online enquiry forms are now open for Pre-Primary to Class XII across Musaffarganj and Lohandi campuses.",
    content:
      "Parents seeking admission for the upcoming academic session 2026–27 may submit the online enquiry form on our website or visit the school office between 8:00 AM and 2:30 PM (Monday to Saturday). Limited residential hostel seats are also available at the Lohandi campus. Please carry Birth Certificate, Aadhaar copy, and previous report card for counseling.",
    isPinned: true,
    isPublished: true,
    pdfLabel: "Admission_Brochure_2026_27.pdf (Placeholder)",
  },
  {
    id: "n-2",
    title: "Pre-Board Examination Schedule — Classes X & XII",
    category: "Exams",
    date: "2026-12-14",
    summary:
      "Pre-Board I commences next week. Students must report 20 minutes prior to the bell in complete winter uniform.",
    content:
      "Detailed date-sheets have been distributed through class teachers. Reporting time is 8:10 AM sharp. Electronic gadgets and smartwatches are strictly prohibited inside the examination hall. Parents are requested to ensure consistent revision schedules and adequate rest at home.",
    isPinned: true,
    isPublished: true,
    pdfLabel: "Pre_Board_Datesheet_2026.pdf (Placeholder)",
  },
  {
    id: "n-3",
    title: "Winter Vacation & School Reopening Notice",
    category: "Holidays",
    date: "2026-12-10",
    summary:
      "Updated winter break timings and holiday homework submission guidelines for Classes Nursery to IX.",
    content:
      "The school will observe winter vacation as notified by district authorities. Final dates and any timing adjustments will be posted here immediately. Students should complete their concise holiday practice sheets and maintain daily reading habits.",
    isPinned: false,
    isPublished: true,
    pdfLabel: "Winter_Circular_2026.pdf (Placeholder)",
  },
  {
    id: "n-4",
    title: "Annual Sports & Skill Exhibition — Parent Invitation",
    category: "Events",
    date: "2026-11-28",
    summary:
      "Parents and guardians are cordially invited to witness our Annual Sports Meet and Skill Showcase at Lohandi Campus.",
    content:
      "Events include inter-house march past, athletics finals, smart science models, and cultural performances. Gate entry starts at 8:30 AM. Parking assistance will be available at the main Lohandi gate.",
    isPinned: false,
    isPublished: true,
  },
  {
    id: "n-5",
    title: "Parent–Teacher Meeting (PTM) for Term 1 Progress Review",
    category: "Circulars",
    date: "2026-11-12",
    summary:
      "Individual academic feedback slots for Pre-Primary to Class XII between 9:00 AM and 1:00 PM.",
    content:
      "Attendance of at least one parent is strongly encouraged to discuss Term 1 performance, attendance consistency, and personalized improvement plans ahead of annual exams.",
    isPinned: false,
    isPublished: true,
  },
  {
    id: "n-6",
    title: "CBSE Practical Exam Guidelines for Class XII Students",
    category: "Exams",
    date: "2026-11-02",
    summary:
      "Checklist for lab manuals, project files, and internal assessment submission deadlines.",
    content:
      "All Class XII students must get their Physics, Chemistry, Biology, and Computer practical files signed by respective subject teachers before the external examiner schedule is finalized.",
    isPinned: false,
    isPublished: true,
    pdfLabel: "Class_XII_Practical_Checklist.pdf (Placeholder)",
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: "g-1",
    title: "Main Campus Building",
    album: "Campus",
    date: "2026-08-15",
    caption: "Architectural view of S.N. Public School — drop your official wide campus photo here.",
    location: "Lohandi Campus, Mirzapur",
    tone: "navy",
    aspect: "wide",
    iconName: "building",
  },
  {
    id: "g-2",
    title: "Annual Sports Track Finals",
    album: "Sports",
    date: "2025-11-22",
    caption: "Inter-house relay and sprint races building sportsmanship and discipline.",
    location: "School Playground",
    tone: "crimson",
    aspect: "square",
    iconName: "trophy",
  },
  {
    id: "g-3",
    title: "Smart Classroom Session",
    album: "Labs",
    date: "2026-09-05",
    caption: "Interactive digital board learning bringing science and mathematics to life.",
    location: "Academic Block",
    tone: "indigo",
    aspect: "square",
    iconName: "monitor",
  },
  {
    id: "g-4",
    title: "Annual Cultural Celebration",
    album: "Annual Day",
    date: "2026-01-26",
    caption: "Students performing patriotic choreography and classical music on stage.",
    location: "School Auditorium",
    tone: "gold",
    aspect: "wide",
    iconName: "music",
  },
  {
    id: "g-5",
    title: "Science Practical Laboratory",
    album: "Labs",
    date: "2026-02-10",
    caption: "Senior wing students conducting supervised experiments.",
    location: "Science Wing",
    tone: "teal",
    aspect: "square",
    iconName: "microscope",
  },
  {
    id: "g-6",
    title: "Central Library & Reading Room",
    album: "Campus",
    date: "2026-04-18",
    caption: "Calm reading environment stocked with reference books and periodicals.",
    location: "Musaffarganj Campus",
    tone: "slate",
    aspect: "square",
    iconName: "book",
  },
  {
    id: "g-7",
    title: "Residential Hostel Wing",
    album: "Hostel",
    date: "2026-07-08",
    caption: "Clean, supervised living quarters with dedicated evening study hours.",
    location: "Lohandi Residential Block",
    tone: "navy",
    aspect: "wide",
    iconName: "bed",
  },
  {
    id: "g-8",
    title: "Student Leadership & Assembly",
    album: "Annual Day",
    date: "2026-08-15",
    caption: "Morning assembly nurturing discipline, confidence, and community pride.",
    location: "Assembly Courtyard",
    tone: "crimson",
    aspect: "square",
    iconName: "users",
  },
  {
    id: "g-9",
    title: "Wellness & Medical Care Room",
    album: "Campus",
    date: "2026-05-03",
    caption: "First-aid preparedness and student health awareness sessions.",
    location: "Admin Block",
    tone: "teal",
    aspect: "square",
    iconName: "heart",
  },
];

export const INITIAL_FACULTY: FacultyMember[] = [
  {
    id: "f-1",
    name: "Mr. J.N. Singh",
    designation: "Founder & Director",
    department: "Leadership",
    subject: "Administration & Mentorship",
    qualification: "Rtd. Military Officer",
    experienceYears: 28,
    email: "contact@snpschool.com",
    bio: "Founded S.N. Public School in June 1998 with a mission to deliver disciplined, modern CBSE education rooted in Indian values for families in Mirzapur and surrounding districts.",
    highlights: ["Established SNPS in June 1998", "Champion of military-grade discipline", "Community education pioneer"],
    tone: "navy",
    isActive: true,
  },
  {
    id: "f-2",
    name: "Dr. R.K. Sharma [Sample]",
    designation: "Principal",
    department: "Leadership",
    subject: "Academic Leadership",
    qualification: "Ph.D., M.Ed.",
    experienceYears: 20,
    email: "principal@snpschool.com",
    bio: "Replace with official Principal profile. Guides curriculum standards, CBSE compliance, faculty mentoring, and parent communication across both campuses.",
    highlights: ["CBSE curriculum leadership", "Holistic student assessment", "Faculty development workshops"],
    tone: "crimson",
    isActive: true,
  },
  {
    id: "f-3",
    name: "Mrs. Sunita Verma [Sample]",
    designation: "PGT • Head of Science",
    department: "Science & Math",
    subject: "Physics",
    qualification: "M.Sc. (Physics), B.Ed.",
    experienceYears: 14,
    email: "contact@snpschool.com",
    bio: "Replace with official teacher bio. Specializes in visual, lab-driven Physics instruction and board examination readiness for Classes XI and XII.",
    highlights: ["Smart-board concept labs", "Board topper mentor", "Science exhibition coordinator"],
    tone: "indigo",
    isActive: true,
  },
  {
    id: "f-4",
    name: "Mr. Rajesh Tiwari [Sample]",
    designation: "PGT • Mathematics",
    department: "Science & Math",
    subject: "Mathematics",
    qualification: "M.Sc. (Maths), B.Ed.",
    experienceYears: 12,
    email: "contact@snpschool.com",
    bio: "Replace with official teacher bio. Focuses on structured problem solving, Olympiad curiosity, and anxiety-free exam strategies.",
    highlights: ["Step-by-step concept clarity", "Remedial math clinics", "Olympiad preparation"],
    tone: "navy",
    isActive: true,
  },
  {
    id: "f-5",
    name: "Ms. Anjali Mishra [Sample]",
    designation: "TGT • English",
    department: "Languages & Humanities",
    subject: "English Literature & Grammar",
    qualification: "M.A. (English), B.Ed.",
    experienceYears: 9,
    email: "contact@snpschool.com",
    bio: "Replace with official teacher bio. Leads spoken English clubs, inter-house debates, and creative writing workshops.",
    highlights: ["Debate & elocution lead", "Reading club coordinator", "Communication skills mentor"],
    tone: "gold",
    isActive: true,
  },
  {
    id: "f-6",
    name: "Mr. Vivek Srivastava [Sample]",
    designation: "IT & Computer Coordinator",
    department: "Computer & Digital",
    subject: "Computer Science",
    qualification: "MCA, B.Ed.",
    experienceYears: 8,
    email: "contact@snpschool.com",
    bio: "Replace with official teacher bio. Manages smart-class integration, hands-on computer lab sessions, and digital citizenship workshops.",
    highlights: ["Smart-class operations", "Coding foundations", "Cyber safety awareness"],
    tone: "teal",
    isActive: true,
  },
  {
    id: "f-7",
    name: "Mrs. Kavita Singh [Sample]",
    designation: "Primary Wing Coordinator",
    department: "Primary Wing",
    subject: "Foundational Literacy & EVS",
    qualification: "B.A., D.El.Ed.",
    experienceYears: 11,
    email: "contact@snpschool.com",
    bio: "Replace with official teacher bio. Designs joyful, activity-led learning plans that help young learners build strong habits and curiosity.",
    highlights: ["Play-way methodology", "Parent communication liaison", "Annual cultural programs"],
    tone: "crimson",
    isActive: true,
  },
  {
    id: "f-8",
    name: "Mr. Amit Yadav [Sample]",
    designation: "Sports & Physical Education",
    department: "Sports & Arts",
    subject: "Physical Education & Yoga",
    qualification: "M.P.Ed.",
    experienceYears: 10,
    email: "contact@snpschool.com",
    bio: "Replace with official teacher bio. Trains student athletes in track events, team sports, morning drills, and yoga wellness.",
    highlights: ["Inter-house athletics lead", "Yoga & fitness sessions", "Discipline & drill coach"],
    tone: "gold",
    isActive: true,
  },
];

export const INITIAL_LEADS: AdmissionLead[] = [
  {
    id: "lead-1",
    referenceId: "SNPS-2026-1041",
    studentName: "Aarav Gupta [Demo]",
    dob: "2018-04-12",
    targetClass: "Class III",
    previousSchool: "Little Flower Convent",
    campusPreference: "Musaffarganj Campus",
    parentName: "Ramesh Gupta",
    phone: "9876543210",
    email: "ramesh.demo@example.com",
    message: "Interested in campus tour and transport routes.",
    consentGiven: true,
    status: "New",
    submittedAt: "2026-12-20T09:15:00.000Z",
  },
  {
    id: "lead-2",
    referenceId: "SNPS-2026-1040",
    studentName: "Ananya Verma [Demo]",
    dob: "2012-09-25",
    targetClass: "Class IX",
    previousSchool: "City Public School",
    campusPreference: "Lohandi Campus",
    parentName: "Sushma Verma",
    phone: "9812345678",
    email: "sushma.demo@example.com",
    message: "Would like details on Science stream and hostel availability.",
    consentGiven: true,
    status: "Contacted",
    submittedAt: "2026-12-18T14:40:00.000Z",
  },
  {
    id: "lead-3",
    referenceId: "SNPS-2026-1039",
    studentName: "Pranav Mishra [Demo]",
    dob: "2021-01-19",
    targetClass: "LKG",
    previousSchool: "None",
    campusPreference: "Musaffarganj Campus",
    parentName: "Deepak Mishra",
    phone: "9798765432",
    email: "",
    message: "Requesting fee structure and admission kit details.",
    consentGiven: true,
    status: "Admitted",
    submittedAt: "2026-12-15T11:05:00.000Z",
  },
];

export const CLASS_OPTIONS = [
  "Playgroup",
  "Nursery",
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Class XI (Science)",
  "Class XI (Commerce)",
  "Class XII",
];
