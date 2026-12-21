import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/lib/store";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileQuickPill } from "@/components/layout/MobileQuickPill";
import { FloatingSupport } from "@/components/ui/FloatingSupport";
import { UrgentAlertModal } from "@/components/ui/UrgentAlertModal";
import { PageLoader } from "@/components/ui/PageLoader";
import { SCHOOL } from "@/data/school";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SCHOOL.siteUrl),
  icons: {
    icon: "/images/snps-logo.png",
    apple: "/images/snps-logo.png",
  },
  title: {
    default: "S.N. Public School, Mirzapur | CBSE 10+2 • Est. 1998",
    template: "%s | S.N. Public School, Mirzapur",
  },
  description:
    "S.N. Public School, Mirzapur (Musaffarganj & Lohandi) — Modern CBSE 10+2 education with smart classes, library, computer education, medical care, skill development, and safe residential hostel since June 1998.",
  openGraph: {
    title: "S.N. Public School, Mirzapur",
    description:
      "Disciplined Learning. Character First. Future Ready. Admissions open for 2026–27 across Musaffarganj & Lohandi campuses.",
    type: "website",
    locale: "en_IN",
    siteName: SCHOOL.fullName,
  },
  keywords: [
    "S.N. Public School Mirzapur",
    "snpschool.com",
    "CBSE School Mirzapur",
    "Musaffarganj school",
    "Lohandi school hostel",
    "Mirzapur admissions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-surface font-sans text-slate-900 antialiased">
        <SiteProvider>
          <PageLoader />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileQuickPill />
          <FloatingSupport />
          <UrgentAlertModal />
        </SiteProvider>
      </body>
    </html>
  );
}
