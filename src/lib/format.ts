import { authorById } from "../content/authors";
import { categories } from "../content/categories";
import type { Category } from "../types";

/** "8 November 2026". Fixed locale and UTC, so server and browser always print the same text. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** "8 Nov 2026". */
export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export function categoryLabel(id: Category): string {
  return categories.find((category) => category.id === id)?.label ?? id;
}

export function authorName(authorId: string): string {
  return authorById(authorId).name;
}

/** Two digits: 3 becomes "03". */
export const pad = (value: number): string => String(value).padStart(2, "0");

/** Break a title into short lines for the animated headline: "The perfect weekend getaway" -> ["The perfect", "weekend getaway"]. */
export function splitIntoLines(text: string, wordsPerLine = 2): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  for (let index = 0; index < words.length; index += wordsPerLine) {
    lines.push(words.slice(index, index + wordsPerLine).join(" "));
  }
  return lines;
}
