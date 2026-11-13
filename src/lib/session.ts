import { cookies } from "next/headers";
import { SESSION_COOKIE } from "./config";
import { userFromToken } from "./auth";
import type { PublicUser } from "../types";

/** The signed-in user inside a Server Component, or null. */
export async function getCurrentUser(): Promise<PublicUser | null> {
  try {
    const store = await cookies();
    return await userFromToken(store.get(SESSION_COOKIE)?.value ?? null);
  } catch {
    return null; // a database hiccup must not break page rendering
  }
}
