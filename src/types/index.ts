/** Shared types used by the UI, the API routes and the data layer. */

export const CATEGORIES = ["lifestyle", "photodiary", "music", "travel"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface CategoryInfo {
  id: Category;
  label: string;
  blurb: string;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

/** A piece of an article body. Articles are lists of blocks, never raw HTML. */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; src: string; alt: string; caption: string };

export interface CoverImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  cover: CoverImage;
  authorId: string;
  /** ISO date string. */
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  featured: boolean;
  body: PostBlock[];
}

export type Role = "reader" | "admin";

/** A user without secrets: safe to send to the browser. */
export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface CommentItem {
  id: string;
  slug: string;
  userId: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface ReactionState {
  likes: number;
  liked: boolean;
  bookmarked: boolean;
}

export interface PhotoEntry {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  place: string;
  caption: string;
}

export interface ReaderLetter {
  id: string;
  quote: string;
  name: string;
  place: string;
}

/** Standard JSON error envelope of the API. */
export interface ApiError {
  ok: false;
  error: string;
  details?: Record<string, string>;
}

export interface NavLink {
  label: string;
  href: string;
  id: string;
}
