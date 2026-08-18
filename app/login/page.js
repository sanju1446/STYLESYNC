"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      router.push(data.onboardingComplete ? "/home" : "/onboarding");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ivory-50 dark:bg-charcoal-950 px-4">
      <div className="w-full max-w-sm animate-fadeUp">
        <div className="mb-8 flex flex-col items-center gap-2">
          <Sparkles size={24} className="text-brass-500 dark:text-brass-400" />
          <h1 className="font-display text-2xl">Welcome back</h1>
          <p className="text-sm text-ink-600 dark:text-ivory-100/60">Sign in to your AI Wardrobe</p>
        </div>

        <form onSubmit={handleSubmit} className="surface flex flex-col gap-4 p-6">
          <input
            type="email"
            required
            placeholder="Email"
            className="input-field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            required
            placeholder="Password"
            className="input-field"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary mt-2">
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <Link href="/forgot-password" className="text-center text-xs text-ink-600 dark:text-ivory-100/60 hover:text-brass-500">
            Forgot password?
          </Link>
        </form>

        <p className="mt-6 text-center text-sm text-ink-600 dark:text-ivory-100/60">
          New here?{" "}
          <Link href="/signup" className="font-medium text-brass-600 dark:text-brass-300 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
