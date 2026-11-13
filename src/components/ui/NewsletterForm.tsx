"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

interface NewsletterResponse {
  message?: string;
  error?: string;
  details?: Record<string, string>;
}

/** Email signup for the Sunday Letter. Posts to /api/newsletter. */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const result = (await response.json().catch(() => ({}))) as NewsletterResponse;

      if (response.ok) {
        setStatus("success");
        setMessage(result.message ?? "Thank you! See you on Sunday.");
        setEmail("");
        return;
      }
      setStatus("error");
      setMessage(result.details?.email ?? result.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-lg">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          className="min-w-0 flex-1 border-b border-ink bg-transparent px-1 py-3 font-serif text-lg text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
        />

        {/* Honeypot field: invisible to people and screen readers */}
        <input
          type="text"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        <button
          type="submit"
          disabled={status === "sending"}
          className="label group inline-flex cursor-pointer items-center justify-center gap-3 bg-ink px-7 py-3.5 text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending" : "Subscribe"}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-6 font-serif text-base italic ${status === "success" ? "text-accent" : "text-muted"}`}
      >
        {message}
      </p>
    </form>
  );
}
