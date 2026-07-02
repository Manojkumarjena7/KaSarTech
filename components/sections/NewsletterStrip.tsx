"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

export function NewsletterStrip() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "newsletter-strip" }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data.message ?? "You're subscribed!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center justify-center gap-3 py-8">
        <CheckCircle className="h-5 w-5 text-[var(--color-brand-teal)]" aria-hidden="true" />
        <p className="text-[var(--color-text-primary)] font-medium">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Newsletter signup">
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto sm:max-w-none sm:w-auto">
        <div className="relative flex-1 sm:flex-none sm:w-64">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            aria-label="Email address for newsletter"
            className="w-full h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all"
          />
        </div>
        <Button type="submit" isLoading={status === "loading"} size="md">
          Subscribe
        </Button>
      </div>
      {status === "error" && (
        <p role="alert" className="text-xs text-red-600 mt-2 text-center sm:text-left">
          {message}
        </p>
      )}
    </form>
  );
}
