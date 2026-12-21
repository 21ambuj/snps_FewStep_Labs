"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SCHOOL } from "@/data/school";
import { contactFormSchema } from "@/lib/validation";
import { useSiteStore } from "@/lib/store";
import { PageHeroBanner } from "@/components/ui/MotionPrimitives";

export default function ContactPage() {
  const { addContact } = useSiteStore();
  const [selectedCampus, setSelectedCampus] = useState<string>(SCHOOL.campuses[0].id);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [campus, setCampus] = useState<string>(SCHOOL.campuses[0].name);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const activeCampus =
    SCHOOL.campuses.find((c) => c.id === selectedCampus) ?? SCHOOL.campuses[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse({
      name,
      phone,
      email,
      campus,
      subject,
      message,
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        next[String(issue.path[0] ?? "form")] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    addContact({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      campus,
      subject: subject.trim(),
      message: message.trim(),
    });
    setSent(true);
  };

  const waUrl = `https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent(
    "Hello S.N. Public School, I have a query regarding the school."
  )}`;

  return (
    <div>
      <PageHeroBanner
        eyebrow="Contact & Campuses"
        title="We'd Love to Welcome You"
        description="Reach our Musaffarganj or Lohandi office directly by phone, WhatsApp, email, or send us a quick message online."
        badge="Mon – Sat: 8:00 AM – 2:30 PM"
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Campus Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SCHOOL.campuses.map((c) => {
              const isActive = c.id === selectedCampus;
              return (
                <div
                  key={c.id}
                  className={`rounded-3xl border bg-white p-6 shadow-sm transition sm:p-8 ${
                    isActive
                      ? "border-crimson-400 ring-2 ring-red-100"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        {c.label}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
                        {c.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCampus(c.id)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? "bg-navy-900 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {isActive ? "Showing Map" : "View on Map"}
                    </button>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-slate-600">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson-600" />
                      <span>{c.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-crimson-600" />
                      <a
                        href={`tel:+91${c.phone}`}
                        className="font-semibold text-slate-900 hover:text-crimson-600"
                      >
                        +91 {c.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-crimson-600" />
                      <a
                        href={`mailto:${SCHOOL.email}`}
                        className="hover:text-crimson-600"
                      >
                        {SCHOOL.email}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-crimson-600" />
                      <span>{c.timings} • {c.grades}</span>
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <a
                      href={`tel:+91${c.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call Office
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        c.mapsQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Open Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map + Contact Form */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Map Embed */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-6">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <MapPin className="h-4 w-4 text-crimson-600" />
                  {activeCampus.name}
                </div>
                <span className="text-xs text-slate-500">
                  Exact pin can be updated later
                </span>
              </div>
              <div className="relative aspect-[4/3] w-full bg-slate-100 lg:aspect-auto lg:h-[430px]">
                <iframe
                  title={`Map for ${activeCampus.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    activeCampus.mapsQuery
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Message Form */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                    Message Sent!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-600">
                    Thank you, <strong>{name}</strong>. Our{" "}
                    <strong>{campus}</strong> team will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setSubject("");
                      setMessage("");
                    }}
                    className="mt-6 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-crimson-600 uppercase">
                      Quick Message
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Send an Enquiry
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="10-digit number"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Select Campus *
                      </label>
                      <select
                        value={campus}
                        onChange={(e) => setCampus(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                      >
                        {SCHOOL.campuses.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g., Campus tour, Hostel info, Transport"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our office assist you?"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-crimson-600 focus:ring-2 focus:ring-red-100"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-700"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
