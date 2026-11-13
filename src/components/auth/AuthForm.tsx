"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { PublicUser } from "../../types";
import { useAuth } from "./AuthProvider";

type Mode = "login" | "register";

interface AuthFormProps {
  mode: Mode;
  /** Where to go after a successful sign-in (already checked on the server). */
  next: string;
}

interface AuthResponse {
  user?: PublicUser;
  error?: string;
  details?: Record<string, string>;
}

const copy: Record<Mode, { title: string; button: string; endpoint: string; switchText: string; switchLink: string; switchHref: string }> = {
  login: {
    title: "Welcome back",
    button: "Sign in",
    endpoint: "/api/auth/login",
    switchText: "New to Minimo?",
    switchLink: "Create a free account",
    switchHref: "/register",
  },
  register: {
    title: "Join the readers",
    button: "Create account",
    endpoint: "/api/auth/register",
    switchText: "Already have an account?",
    switchLink: "Sign in",
    switchHref: "/login",
  },
};

const fieldClass =
  "mt-2 w-full border-b border-ink bg-transparent px-1 py-3 font-serif text-xl placeholder:text-muted/60 focus:border-accent focus:outline-none aria-[invalid=true]:border-accent";

/** Sign-in and sign-up form. On success the server sets an httpOnly cookie and we go on to `next`. */
export default function AuthForm({ mode, next }: AuthFormProps) {
  const router = useRouter();
  const { setUser } = useAuth();
  const text = copy[mode];
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setErrors({});
    setMessage("");

    const payload = mode === "register" ? values : { email: values.email, password: values.password };
    try {
      const response = await fetch(text.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as AuthResponse;

      if (response.ok && result.user) {
        setUser(result.user);
        router.push(next);
        router.refresh();
        return;
      }
      setErrors(result.details ?? {});
      setMessage(result.error ?? "Something went wrong. Please try again.");
    } catch {
      setMessage("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <p className="label text-accent">{mode === "login" ? "Sign in" : "Sign up"}</p>
      <h1 className="mt-3 text-5xl font-medium sm:text-6xl">{text.title}</h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        {mode === "login"
          ? "Sign in to like stories, keep a reading list and join the conversation."
          : "A free account lets you like and save stories and write comments. No newsletter unless you ask."}
      </p>

      <form onSubmit={submit} noValidate className="mt-10 space-y-7">
        {mode === "register" && (
          <div>
            <label htmlFor="auth-name" className="label">
              Your name
            </label>
            <input
              id="auth-name"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              autoComplete="name"
              placeholder="Lamia Kajal"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "auth-name-error" : undefined}
              className={fieldClass}
            />
            {errors.name && (
              <p id="auth-name-error" className="mt-2 font-serif italic text-accent">
                {errors.name}
              </p>
            )}
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="label">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "auth-email-error" : undefined}
            className={fieldClass}
          />
          {errors.email && (
            <p id="auth-email-error" className="mt-2 font-serif italic text-accent">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="auth-password" className="label">
              Password
            </label>
            <button type="button" onClick={() => setShowPassword((value) => !value)} className="label cursor-pointer text-muted transition-colors hover:text-accent">
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <input
            id="auth-password"
            type={showPassword ? "text" : "password"}
            value={values.password}
            onChange={(event) => update("password", event.target.value)}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            placeholder={mode === "register" ? "At least 8 characters, with a number" : "Your password"}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "auth-password-error" : undefined}
            className={fieldClass}
          />
          {errors.password && (
            <p id="auth-password-error" className="mt-2 font-serif italic text-accent">
              {errors.password}
            </p>
          )}
        </div>

        <p role="status" aria-live="polite" className="min-h-6 font-serif text-lg italic text-accent">
          {message}
        </p>

        <button
          type="submit"
          disabled={sending}
          className="label group flex w-full cursor-pointer items-center justify-center gap-3 bg-ink px-8 py-4 text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {sending ? "One moment" : text.button}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </button>
      </form>

      <p className="mt-10 border-t border-rule pt-6 font-serif text-lg text-muted">
        {text.switchText}{" "}
        <Link href={`${text.switchHref}?next=${encodeURIComponent(next)}`} className="link-sweep text-ink">
          {text.switchLink}
        </Link>
      </p>
    </div>
  );
}
