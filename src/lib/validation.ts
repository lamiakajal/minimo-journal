import { z } from "zod";
import { CATEGORIES } from "../types";

/**
 * Zod schemas for every payload the API accepts.
 * Schemas both validate and clean (trim, lowercase) the input.
 */

const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(254);

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(60, "Name must be at most 60 characters"),
  email,
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .max(72, "Password must be at most 72 characters")
    .refine((value) => /[A-Za-z]/.test(value) && /\d/.test(value), "Use letters and at least one number"),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password").max(72, "Password must be at most 72 characters"),
});

export const commentSchema = z.object({
  body: z.string().trim().min(2, "Write at least a few words").max(1000, "Comments can be up to 1000 characters"),
});

export const newsletterSchema = z.object({
  email,
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(200).optional(),
});

