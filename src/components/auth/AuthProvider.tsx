"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { PublicUser } from "../../types";

type Status = "loading" | "ready";

interface AuthContextValue {
  user: PublicUser | null;
  /** "loading" until the first answer of /api/auth/me arrived. */
  status: Status;
  setUser: (user: PublicUser | null) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface MeResponse {
  user?: PublicUser | null;
}

/**
 * Keeps track of who is signed in. The page itself stays static and fast: the browser asks
 * /api/auth/me once and every component can read the answer with useAuth().
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((response) => response.json() as Promise<MeResponse>)
      .then((body) => {
        if (active) setUser(body.user ?? null);
      })
      .catch(() => undefined) // offline or demo hiccup: treat as signed out
      .finally(() => {
        if (active) setStatus("ready");
      });
    return () => {
      active = false;
    };
  }, []);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, status, setUser, logout }), [user, status, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
