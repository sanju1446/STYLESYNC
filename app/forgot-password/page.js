"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [devLink, setDevLink] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      setDevLink(data.devResetLink || "");
      setStatus("sent");
    } catch {
      setStatus("idle");
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ivory-50 dark:bg-charcoal-950 px-4">
      <div className="w-full max-w-sm animate-fadeUp">
        <div className="mb-8 flex flex-col items-center gap-2">
          <Sparkles size={24} className="text-brass-500 dark:text-brass-400" />
          <h1 className="font-display text-2xl">Reset your password</h1>
          <p className="text-center text-sm text-ink-600 dark:text-ivory-100/60">
            Enter your email and we'll send a reset link.
          </p>
        </div>

        {status === "sent" ? (
          <div className="surface flex flex-col items-center gap-3 p-6 text-center">
            <Mail size={22} className="text-brass-500 dark:text-brass-400" />
            <p className="text-sm">If an account exists for {email}, a reset link is on its way.</p>
            {devLink && (
              <p className="rounded-lg bg-brass-400/10 p-3 text-xs text-ink-600 dark:text-ivory-100/60 break-all">
                Dev mode (no email provider configured): <br />
                <a href={devLink} className="text-brass-600 dark:text-brass-300 underline">{devLink}</a>
              </p>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="surface flex flex-col gap-4 p-6">
            <input
              type="email"
              required
              placeholder="Email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" disabled={status === "loading"} className="btn-primary">
              {status === "loading" ? "Sending..." : "Send reset link"}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-ink-600 dark:text-ivory-100/60">
          <Link href="/login" className="font-medium text-brass-600 dark:text-brass-300 hover:underline">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
