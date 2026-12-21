import { z } from "zod";

export const admissionStep1Schema = z.object({
  studentName: z.string().trim().min(2, "Please enter the student's full name."),
  dob: z.string().min(1, "Please select date of birth."),
  targetClass: z.string().min(1, "Please select a class applying for."),
  campusPreference: z.string().min(1, "Please choose a preferred campus."),
  previousSchool: z.string().trim().max(120).optional(),
});

export const admissionStep2Schema = z.object({
  parentName: z.string().trim().min(2, "Please enter parent/guardian name."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal("")),
  message: z.string().trim().max(500).optional(),
  consentGiven: z.literal(true, {
    message: "Please confirm permission for the school office to contact you.",
  }),
  website: z.string().max(0).optional(), // honeypot
});

export const careerApplicationSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  roleApplied: z.string().min(1, "Please select a position."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number."),
  email: z.string().trim().email("Enter a valid email address."),
  qualification: z.string().trim().min(2, "Please enter highest qualification."),
  experience: z.string().trim().min(1, "Please mention years of experience."),
  coverNote: z.string().trim().max(800).optional(),
});

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .or(z.literal("")),
  campus: z.string().min(1, "Please select a campus."),
  subject: z.string().trim().min(3, "Please enter a brief subject."),
  message: z.string().trim().min(10, "Please share at least 10 characters."),
});
