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

const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("p"), text: z.string().min(1).max(4000) }),
  z.object({ type: z.literal("h2"), text: z.string().min(1).max(200) }),
  z.object({ type: z.literal("quote"), text: z.string().min(1).max(600), cite: z.string().max(100).optional() }),
  z.object({
    type: z.literal("image"),
    src: z.string().min(1).max(300),
    alt: z.string().min(1).max(200),
    caption: z.string().max(300),
  }),
]);

export const postSchema = z.object({
  slug: z
    .string()
    .min(3)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single dashes"),
  title: z.string().trim().min(3).max(140),
  excerpt: z.string().trim().min(10).max(300),
  category: z.enum(CATEGORIES),
  cover: z.object({
    src: z.string().min(1).max(300),
    alt: z.string().min(1).max(200),
    width: z.number().int().positive().max(8000),
    height: z.number().int().positive().max(8000),
  }),
  authorId: z.string().min(1).max(40),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2}))?$/, "Use an ISO date such as 2026-11-08"),
  tags: z.array(z.string().trim().min(1).max(30)).max(8).default([]),
  featured: z.boolean().default(false),
  body: z.array(blockSchema).min(1).max(100),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type PostInput = z.infer<typeof postSchema>;

export type ParseResult<T> = { ok: true; data: T } | { ok: false; errors: Record<string, string> };

/** Validate `input` and turn Zod's issues into a simple { field: message } map. */
export function parseWith<S extends z.ZodTypeAny>(schema: S, input: unknown): ParseResult<z.infer<S>> {
  const result = schema.safeParse(input);
  if (result.success) return { ok: true, data: result.data as z.infer<S> };

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "body";
    if (!(key in errors)) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

/** Parse ?page=&limit= query values into safe integers. */
export function parsePaging(searchParams: URLSearchParams, defaults = { limit: 6, maxLimit: 24 }) {
  const page = Number.parseInt(searchParams.get("page") ?? "", 10);
  const limit = Number.parseInt(searchParams.get("limit") ?? "", 10);
  return {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    limit: Number.isFinite(limit) && limit > 0 ? Math.min(limit, defaults.maxLimit) : defaults.limit,
  };
}
