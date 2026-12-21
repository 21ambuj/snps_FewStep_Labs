# 03 — Technical Architecture & Stack

---

## 1. Recommended Tech Stack

| Layer | Recommended Choice | Why |
| :--- | :--- | :--- |
| **Frontend & SSR** | **Next.js (React) + TypeScript** | Fast page loads, great SEO for Google ranking, and clean component reuse. |
| **Styling & UI** | **Tailwind CSS** | Rapid, responsive mobile-first design with consistent branding. |
| **Database** | **PostgreSQL (Neon / Supabase)** | Reliable relational database for notices, enquiries, and future ERP modules. |
| **ORM** | **Prisma or Drizzle ORM** | Type-safe database queries and easy schema migrations. |
| **Authentication** | **NextAuth / Better Auth** | Secure login for Admin CMS (and later Parent/Student/Teacher portals). |
| **File & Media Storage** | **Cloudinary or S3-compatible Storage** | Automatic image optimization for gallery photos and fast PDF hosting. |
| **Hosting & CDN** | **Vercel or Cloudflare Pages** | Zero-downtime deployments, global CDN, and free automatic SSL (HTTPS). |
| **Email / Alerts** | **Resend / SMTP + WhatsApp API (optional)** | Instant alerts for admission enquiries and contact form submissions. |

---

## 2. Core Database Schema (Phase 1 & 2)

```text
users
  - id, name, email, password_hash, role (ADMIN, STAFF, TEACHER, PARENT)

notices
  - id, title, category, content, attachment_url, is_pinned, published_at, created_at

events
  - id, title, description, event_date, location, cover_image_url

gallery_albums
  - id, title, event_date, cover_image_url
gallery_images
  - id, album_id, image_url, caption

admission_enquiries
  - id, student_name, target_class, parent_name, phone, email, message, status, created_at

faculty
  - id, name, designation, department, qualification, photo_url, display_order
```

---

## 3. Non-Functional Requirements

- **Mobile-First Performance:** Target Lighthouse score > 90 on mobile (most parents browse on smartphones).
- **SEO:** Dynamic `sitemap.xml`, `robots.txt`, OpenGraph tags (for clean WhatsApp link previews), and Google Search Console setup.
- **Security:**
  - HTTPS enforced everywhere.
  - Rate limiting and spam protection (honeypot / Turnstile) on Admission Enquiry and Contact forms.
  - Role-based access control on all `/admin` routes.
- **Backups:** Automated daily database backups.
