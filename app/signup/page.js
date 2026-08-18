"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign up failed");
      router.push("/onboarding");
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
          <h1 className="font-display text-2xl">Create your account</h1>
          <p className="text-sm text-ink-600 dark:text-ivory-100/60">Your AI stylist starts learning today</p>
        </div>

        <form onSubmit={handleSubmit} className="surface flex flex-col gap-4 p-6">
          <input
            required
            placeholder="Full name"
            className="input-field"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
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
            placeholder="Password (min. 6 characters)"
            className="input-field"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary mt-2">
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-600 dark:text-ivory-100/60">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-brass-600 dark:text-brass-300 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
